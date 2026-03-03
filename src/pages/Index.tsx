import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, FileText, Users, Gavel, ArrowRight, CheckCircle } from 'lucide-react';

const Index = () => {
  const { user } = useAuth();

  if (user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Redirecting to dashboard...</p>
          <Link to="/dashboard">
            <Button>Go to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto flex items-center justify-between py-4 px-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
              <Shield className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-foreground">E-GP Portal</h1>
              <p className="text-xs text-muted-foreground">Electronic Government Procurement</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="outline">Sign In</Button>
            </Link>
            <Link to="/register">
              <Button>Register</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4">Transparent & Efficient Public Procurement</h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto mb-8">
            A secure platform connecting government agencies with qualified suppliers for fair, competitive, and transparent procurement processes.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/register">
              <Button size="lg" variant="secondary">
                Get Started <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <h3 className="text-2xl font-bold text-center text-foreground mb-10">Platform Features</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <FileText className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Tender Management</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Create, publish, and manage procurement tenders with full lifecycle support from draft to award.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Gavel className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Online Bidding</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Submit bids electronically with document attachments, track status, and receive real-time notifications.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Users className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Vendor Registry</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Comprehensive supplier directory with verification, company profiles, and performance history.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <h3 className="text-2xl font-bold text-center text-foreground mb-10">Why E-GP?</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {[
              'Transparent and fair procurement processes',
              'Reduced paperwork and processing time',
              'Secure document management and storage',
              'Real-time bid tracking and notifications',
              'Comprehensive audit trail',
              'Easy supplier verification and management',
            ].map((benefit) => (
              <div key={benefit} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-success shrink-0" />
                <span className="text-foreground">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card py-8">
        <div className="container mx-auto px-6 text-center text-sm text-muted-foreground">
          <p>© 2025 Electronic Government Procurement Portal. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
