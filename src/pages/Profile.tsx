import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Upload, Building2 } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      toast({ title: 'Profile updated', description: 'Your company profile has been saved' });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Company Profile</h1>
        <p className="text-muted-foreground">Manage your organization details</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Organization Details</CardTitle>
              <CardDescription>This information will be visible to procurement agencies</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Company Name</Label>
                  <Input defaultValue={user?.user_metadata?.company_name || ''} />
                </div>
                <div className="space-y-2">
                  <Label>Registration Number</Label>
                  <Input placeholder="REG-XXXX-XXX" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Business Address</Label>
                <Input placeholder="Street address" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>City</Label>
                  <Input placeholder="City" />
                </div>
                <div className="space-y-2">
                  <Label>State/Province</Label>
                  <Input placeholder="State" />
                </div>
                <div className="space-y-2">
                  <Label>Postal Code</Label>
                  <Input placeholder="ZIP" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Business Description</Label>
                <Textarea placeholder="Describe your company's expertise and services..." rows={4} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Contact Email</Label>
                  <Input type="email" defaultValue={user?.email || ''} />
                </div>
                <div className="space-y-2">
                  <Label>Phone Number</Label>
                  <Input type="tel" placeholder="+1 (555) 000-0000" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Documents</CardTitle>
              <CardDescription>Upload required business documents</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <DocumentUpload label="Business License" />
              <DocumentUpload label="Tax Registration Certificate" />
              <DocumentUpload label="Company Profile / Portfolio" />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="w-5 h-5" /> Verification Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">
                Pending Verification
              </Badge>
              <p className="text-sm text-muted-foreground mt-3">
                Upload all required documents to complete your verification.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <Button className="w-full" onClick={handleSave} disabled={loading}>
                {loading ? 'Saving...' : 'Save Profile'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

const DocumentUpload = ({ label }: { label: string }) => (
  <div className="flex items-center justify-between p-3 border border-border rounded-md">
    <div>
      <p className="text-sm font-medium">{label}</p>
      <p className="text-xs text-muted-foreground">No file uploaded</p>
    </div>
    <Button variant="outline" size="sm">
      <Upload className="w-4 h-4 mr-1" /> Upload
    </Button>
  </div>
);

export default Profile;
