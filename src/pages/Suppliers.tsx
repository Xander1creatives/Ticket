import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Eye } from 'lucide-react';
import { useState } from 'react';

const mockSuppliers = [
  { id: 1, company: 'TechSupply Corp', category: 'Technology', reg: 'REG-2024-001', status: 'verified', tenders: 12 },
  { id: 2, company: 'BuildRight Ltd', category: 'Construction', reg: 'REG-2024-002', status: 'verified', tenders: 8 },
  { id: 3, company: 'ConsultPro Services', category: 'Consulting', reg: 'REG-2024-003', status: 'pending', tenders: 3 },
  { id: 4, company: 'GreenOffice Supplies', category: 'Supplies', reg: 'REG-2024-004', status: 'verified', tenders: 15 },
  { id: 5, company: 'TransportNow Inc', category: 'Transport', reg: 'REG-2024-005', status: 'pending', tenders: 1 },
];

const Suppliers = () => {
  const [search, setSearch] = useState('');
  const filtered = mockSuppliers.filter((s) =>
    s.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Supplier Directory</h1>
        <p className="text-muted-foreground">Browse registered vendors and suppliers</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search suppliers..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Registered Suppliers ({filtered.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Registration #</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Bids</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-medium">{s.company}</TableCell>
                  <TableCell>{s.category}</TableCell>
                  <TableCell className="font-mono text-sm">{s.reg}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={s.status === 'verified' ? 'bg-success/10 text-success border-success/20' : 'bg-warning/10 text-warning border-warning/20'}>
                      {s.status === 'verified' ? 'Verified' : 'Pending'}
                    </Badge>
                  </TableCell>
                  <TableCell>{s.tenders}</TableCell>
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

export default Suppliers;
