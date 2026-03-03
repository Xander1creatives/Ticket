import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Eye } from 'lucide-react';

const mockBids = [
  { id: 'B-001', tender: 'Office Supplies Procurement', amount: '$42,500', submitted: '2025-03-01', status: 'under_review' },
  { id: 'B-002', tender: 'IT Infrastructure Upgrade', amount: '$215,000', submitted: '2025-02-28', status: 'submitted' },
  { id: 'B-003', tender: 'Consulting Services', amount: '$68,000', submitted: '2025-02-15', status: 'accepted' },
  { id: 'B-004', tender: 'Construction Materials', amount: '$95,000', submitted: '2025-02-10', status: 'rejected' },
];

const statusConfig: Record<string, { label: string; className: string }> = {
  submitted: { label: 'Submitted', className: 'bg-info/10 text-info border-info/20' },
  under_review: { label: 'Under Review', className: 'bg-warning/10 text-warning border-warning/20' },
  accepted: { label: 'Accepted', className: 'bg-success/10 text-success border-success/20' },
  rejected: { label: 'Rejected', className: 'bg-destructive/10 text-destructive border-destructive/20' },
};

const Bids = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Bids</h1>
        <p className="text-muted-foreground">Track your submitted bid proposals</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Total Bids</CardTitle></CardHeader>
          <CardContent><div className="text-3xl font-bold">4</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Under Review</CardTitle></CardHeader>
          <CardContent><div className="text-3xl font-bold text-warning">1</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Accepted</CardTitle></CardHeader>
          <CardContent><div className="text-3xl font-bold text-success">1</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Rejected</CardTitle></CardHeader>
          <CardContent><div className="text-3xl font-bold text-destructive">1</div></CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Bid History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Bid ID</TableHead>
                <TableHead>Tender</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Submitted</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockBids.map((bid) => (
                <TableRow key={bid.id}>
                  <TableCell className="font-mono text-sm">{bid.id}</TableCell>
                  <TableCell className="font-medium">{bid.tender}</TableCell>
                  <TableCell>{bid.amount}</TableCell>
                  <TableCell>{bid.submitted}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={statusConfig[bid.status].className}>
                      {statusConfig[bid.status].label}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4 mr-1" /> View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Bids;
