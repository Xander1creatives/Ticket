import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Gavel, Users, Clock, TrendingUp, CheckCircle } from 'lucide-react';

const Dashboard = () => {
  const { userRole, user } = useAuth();

  const buyerStats = [
    { label: 'Active Tenders', value: '12', icon: FileText, color: 'text-primary' },
    { label: 'Total Bids Received', value: '48', icon: Gavel, color: 'text-info' },
    { label: 'Pending Evaluations', value: '5', icon: Clock, color: 'text-warning' },
    { label: 'Awarded', value: '7', icon: CheckCircle, color: 'text-success' },
  ];

  const supplierStats = [
    { label: 'Open Tenders', value: '34', icon: FileText, color: 'text-primary' },
    { label: 'Submitted Bids', value: '8', icon: Gavel, color: 'text-info' },
    { label: 'Under Review', value: '3', icon: Clock, color: 'text-warning' },
    { label: 'Won', value: '2', icon: TrendingUp, color: 'text-success' },
  ];

  const stats = userRole === 'buyer' ? buyerStats : supplierStats;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          {userRole === 'buyer' ? 'Buyer Dashboard' : 'Supplier Dashboard'}
        </h1>
        <p className="text-muted-foreground">
          Welcome back, {user?.user_metadata?.company_name || user?.email}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {userRole === 'buyer' ? (
              <>
                <ActivityItem title="New bid received" desc="Tender #1024 - Office Supplies" time="2 hours ago" />
                <ActivityItem title="Tender published" desc="IT Equipment Procurement 2025" time="1 day ago" />
                <ActivityItem title="Bid evaluated" desc="Tender #1018 - Construction Materials" time="3 days ago" />
              </>
            ) : (
              <>
                <ActivityItem title="Bid status updated" desc="Your bid for Tender #1024 is Under Review" time="2 hours ago" />
                <ActivityItem title="New tender posted" desc="IT Equipment Procurement 2025" time="1 day ago" />
                <ActivityItem title="Bid submitted" desc="Tender #1020 - Consulting Services" time="5 days ago" />
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const ActivityItem = ({ title, desc, time }: { title: string; desc: string; time: string }) => (
  <div className="flex items-start gap-3 py-2 border-b border-border last:border-0">
    <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
    <div className="flex-1 min-w-0">
      <p className="text-sm font-medium text-foreground">{title}</p>
      <p className="text-sm text-muted-foreground truncate">{desc}</p>
    </div>
    <span className="text-xs text-muted-foreground whitespace-nowrap">{time}</span>
  </div>
);

export default Dashboard;
