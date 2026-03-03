import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Upload } from 'lucide-react';

const CreateTender = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Placeholder: will connect to Supabase
    setTimeout(() => {
      toast({ title: 'Tender created', description: 'Your tender has been saved as a draft' });
      setLoading(false);
      navigate('/tenders');
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Create Tender</h1>
          <p className="text-muted-foreground">Publish a new procurement tender</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Tender Details</CardTitle>
                <CardDescription>Basic information about the procurement</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Tender Title</Label>
                  <Input id="title" placeholder="e.g., Office Supplies Procurement 2025" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Detailed description of the procurement requirements..." rows={6} required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="supplies">Supplies</SelectItem>
                        <SelectItem value="technology">Technology</SelectItem>
                        <SelectItem value="services">Services</SelectItem>
                        <SelectItem value="consulting">Consulting</SelectItem>
                        <SelectItem value="construction">Construction</SelectItem>
                        <SelectItem value="transport">Transport</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deadline">Submission Deadline</Label>
                    <Input id="deadline" type="date" required />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="budgetMin">Budget Min ($)</Label>
                    <Input id="budgetMin" type="number" placeholder="10,000" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="budgetMax">Budget Max ($)</Label>
                    <Input id="budgetMax" type="number" placeholder="50,000" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Documents</CardTitle>
                <CardDescription>Upload tender specifications and supporting documents</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                  <p className="text-sm font-medium text-foreground">Drag & drop files here</p>
                  <p className="text-xs text-muted-foreground mt-1">PDF, DOC, XLSX up to 20MB each</p>
                  <Button variant="outline" className="mt-4" type="button">
                    Browse Files
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Publish</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? 'Saving...' : 'Publish Tender'}
                </Button>
                <Button type="button" variant="outline" className="w-full">
                  Save as Draft
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Required Documents</CardTitle>
                <CardDescription>Documents suppliers must submit</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="doc1" className="rounded" defaultChecked />
                  <Label htmlFor="doc1" className="text-sm">Technical Proposal</Label>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="doc2" className="rounded" defaultChecked />
                  <Label htmlFor="doc2" className="text-sm">Financial Proposal</Label>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="doc3" className="rounded" />
                  <Label htmlFor="doc3" className="text-sm">Company Profile</Label>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="doc4" className="rounded" />
                  <Label htmlFor="doc4" className="text-sm">Business License</Label>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreateTender;
