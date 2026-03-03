import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Plus, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const mockTenders = [
  { id: 'T-2025-001', title: 'Office Supplies Procurement', category: 'Supplies', budget: '$50,000', deadline: '2025-04-15', status: 'open', bids: 5 },
  { id: 'T-2025-002', title: 'IT Infrastructure Upgrade', category: 'Technology', budget: '$250,000', deadline: '2025-05-01', status: 'open', bids: 12 },
  { id: 'T-2025-003', title: 'Building Maintenance Services', category: 'Services', budget: '$120,000', deadline: '2025-03-20', status: 'closed', bids: 8 },
  { id: 'T-2025-004', title: 'Consulting Services - Strategic Planning', category: 'Consulting', budget: '$80,000', deadline: '2025-06-30', status: 'open', bids: 3 },
  { id: 'T-2025-005', title: 'Vehicle Fleet Procurement', category: 'Transport', budget: '$500,000', deadline: '2025-04-30', status: 'awarded', bids: 15 },
];

const statusColors: Record<string, string> = {
  open: 'bg-success/10 text-success border-success/20',
  closed: 'bg-muted text-muted-foreground border-muted',
  awarded: 'bg-primary/10 text-primary border-primary/20',
  draft: 'bg-warning/10 text-warning border-warning/20',
};

const Tenders = () => {
  const { userRole } = useAuth();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filtered = mockTenders.filter((t) => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.id.toLowerCase().includes(search.toLowerCase());
    const matchCategory = categoryFilter === 'all' || t.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {userRole === 'buyer' ? 'My Tenders' : 'Browse Tenders'}
          </h1>
          <p className="text-muted-foreground">
            {userRole === 'buyer' ? 'Manage your procurement tenders' : 'Find and bid on available tenders'}
          </p>
        </div>
        {userRole === 'buyer' && (
          <Link to="/tenders/create">
            <Button>
              <Plus className="w-4 h-4 mr-2" /> Create Tender
            </Button>
          </Link>
        )}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4 flex-wrap">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search tenders..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Supplies">Supplies</SelectItem>
                <SelectItem value="Technology">Technology</SelectItem>
                <SelectItem value="Services">Services</SelectItem>
                <SelectItem value="Consulting">Consulting</SelectItem>
                <SelectItem value="Transport">Transport</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Tenders Table */}
      <Card>
        <CardHeader>
          <CardTitle>Tenders ({filtered.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Reference</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Budget</TableHead>
                <TableHead>Deadline</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Bids</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((tender) => (
                <TableRow key={tender.id}>
                  <TableCell className="font-mono text-sm">{tender.id}</TableCell>
                  <TableCell className="font-medium">{tender.title}</TableCell>
                  <TableCell>{tender.category}</TableCell>
                  <TableCell>{tender.budget}</TableCell>
                  <TableCell>{tender.deadline}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={statusColors[tender.status]}>
                      {tender.status.charAt(0).toUpperCase() + tender.status.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell>{tender.bids}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4 mr-1" />
                      {userRole === 'supplier' && tender.status === 'open' ? 'Bid' : 'View'}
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

export default Tenders;
