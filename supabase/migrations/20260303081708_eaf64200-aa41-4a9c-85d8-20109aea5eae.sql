
-- Create role enum
CREATE TYPE public.app_role AS ENUM ('buyer', 'supplier');

-- Create user_roles table
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  UNIQUE (user_id, role)
);
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Security definer function to check roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

-- Profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  company_name TEXT NOT NULL DEFAULT '',
  registration_number TEXT,
  address TEXT,
  city TEXT,
  state TEXT,
  postal_code TEXT,
  phone TEXT,
  description TEXT,
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Categories table
CREATE TABLE public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

-- Tenders table
CREATE TABLE public.tenders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT,
  category_id UUID REFERENCES public.categories(id),
  created_by UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  budget_min NUMERIC,
  budget_max NUMERIC,
  deadline TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'open', 'closed', 'awarded')),
  required_documents TEXT[],
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.tenders ENABLE ROW LEVEL SECURITY;

-- Bids table
CREATE TABLE public.bids (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tender_id UUID REFERENCES public.tenders(id) ON DELETE CASCADE NOT NULL,
  supplier_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  amount NUMERIC NOT NULL,
  technical_details TEXT,
  status TEXT NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted', 'under_review', 'accepted', 'rejected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.bids ENABLE ROW LEVEL SECURITY;

-- Documents table
CREATE TABLE public.documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_size BIGINT,
  object_type TEXT NOT NULL CHECK (object_type IN ('tender', 'bid', 'profile')),
  object_id UUID NOT NULL,
  uploaded_by UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;

-- Updated_at trigger function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_tenders_updated_at BEFORE UPDATE ON public.tenders FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_bids_updated_at BEFORE UPDATE ON public.bids FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Auto-create profile and role on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, company_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'company_name', ''));
  
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, (COALESCE(NEW.raw_user_meta_data->>'role', 'supplier'))::app_role);
  
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- RLS Policies

-- user_roles: users can read their own role
CREATE POLICY "Users can read own role" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id);

-- profiles: users can CRUD own, everyone can read
CREATE POLICY "Anyone can read profiles" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = user_id);

-- categories: anyone can read, buyers can manage
CREATE POLICY "Anyone can read categories" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Buyers can manage categories" ON public.categories FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'buyer'));

-- tenders: public can read open, buyers CRUD own
CREATE POLICY "Anyone can read open tenders" ON public.tenders FOR SELECT USING (status = 'open' OR created_by = auth.uid());
CREATE POLICY "Buyers can create tenders" ON public.tenders FOR INSERT TO authenticated WITH CHECK (auth.uid() = created_by AND public.has_role(auth.uid(), 'buyer'));
CREATE POLICY "Buyers can update own tenders" ON public.tenders FOR UPDATE TO authenticated USING (auth.uid() = created_by AND public.has_role(auth.uid(), 'buyer'));
CREATE POLICY "Buyers can delete own tenders" ON public.tenders FOR DELETE TO authenticated USING (auth.uid() = created_by AND public.has_role(auth.uid(), 'buyer'));

-- bids: suppliers CRUD own, buyers can read bids on their tenders
CREATE POLICY "Users can read relevant bids" ON public.bids FOR SELECT TO authenticated 
  USING (supplier_id = auth.uid() OR tender_id IN (SELECT id FROM public.tenders WHERE created_by = auth.uid()));
CREATE POLICY "Suppliers can submit bids" ON public.bids FOR INSERT TO authenticated 
  WITH CHECK (auth.uid() = supplier_id AND public.has_role(auth.uid(), 'supplier'));
CREATE POLICY "Suppliers can update own bids" ON public.bids FOR UPDATE TO authenticated USING (auth.uid() = supplier_id);
CREATE POLICY "Suppliers can delete own bids" ON public.bids FOR DELETE TO authenticated USING (auth.uid() = supplier_id);

-- documents: owner can manage, related users can read
CREATE POLICY "Users can read own documents" ON public.documents FOR SELECT TO authenticated USING (uploaded_by = auth.uid());
CREATE POLICY "Users can upload documents" ON public.documents FOR INSERT TO authenticated WITH CHECK (auth.uid() = uploaded_by);
CREATE POLICY "Users can delete own documents" ON public.documents FOR DELETE TO authenticated USING (auth.uid() = uploaded_by);

-- Seed categories
INSERT INTO public.categories (name) VALUES
  ('Supplies'), ('Technology'), ('Services'), ('Consulting'), ('Construction'), ('Transport');

-- Storage buckets
INSERT INTO storage.buckets (id, name, public) VALUES ('tender-documents', 'tender-documents', false);
INSERT INTO storage.buckets (id, name, public) VALUES ('bid-attachments', 'bid-attachments', false);

-- Storage policies
CREATE POLICY "Authenticated users can upload tender docs" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'tender-documents');
CREATE POLICY "Authenticated users can read tender docs" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'tender-documents');
CREATE POLICY "Authenticated users can upload bid attachments" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'bid-attachments');
CREATE POLICY "Authenticated users can read bid attachments" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'bid-attachments');

-- Generate tender reference sequence
CREATE SEQUENCE IF NOT EXISTS tender_ref_seq START 1;
CREATE OR REPLACE FUNCTION public.generate_tender_reference()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.reference := 'T-' || EXTRACT(YEAR FROM now())::TEXT || '-' || LPAD(nextval('tender_ref_seq')::TEXT, 3, '0');
  RETURN NEW;
END;
$$;

CREATE TRIGGER set_tender_reference BEFORE INSERT ON public.tenders FOR EACH ROW EXECUTE FUNCTION public.generate_tender_reference();
