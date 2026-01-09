import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/ui/StatCard';
import { SLATracker } from '@/components/sla/SLATracker';
import { EscalationQueue } from '@/components/sla/EscalationQueue';
import { SLAAnalytics } from '@/components/sla/SLAAnalytics';
import { 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  Clock,
  TrendingUp,
  Zap
} from 'lucide-react';

const SLAMonitoring = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="animate-slide-up">
          <h1 className="font-display text-2xl font-bold text-foreground">SLA Monitoring</h1>
          <p className="text-foreground-secondary font-body mt-1">
            Real-time tracking of Service Level Agreement compliance
          </p>
        </div>

        {/* SLA Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 stagger-children">
          <StatCard
            title="Overall SLA"
            value="94.2%"
            trend={{ value: '+2.1% this week', isPositive: true }}
            icon={CheckCircle}
            iconColor="success"
          />
          <StatCard
            title="Within SLA"
            value="2,116"
            trend={{ value: '86% of total', isPositive: true }}
            icon={TrendingUp}
            iconColor="success"
          />
          <StatCard
            title="At Risk"
            value="187"
            trend={{ value: '24-48 hrs to breach', isPositive: false }}
            icon={AlertTriangle}
            iconColor="warning"
          />
          <StatCard
            title="Breached"
            value="155"
            trend={{ value: '+12 this week', isPositive: false }}
            icon={XCircle}
            iconColor="destructive"
          />
          <StatCard
            title="Avg Response"
            value="3.2 hrs"
            trend={{ value: 'Target: 4 hrs', isPositive: true }}
            icon={Clock}
            iconColor="secondary"
          />
          <StatCard
            title="Escalations"
            value="23"
            trend={{ value: '8 unaddressed', isPositive: false }}
            icon={Zap}
            iconColor="warning"
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* SLA Tracker - Main */}
          <div className="lg:col-span-2 animate-slide-up" style={{ animationDelay: '100ms' }}>
            <SLATracker />
          </div>

          {/* Escalation Queue - Sidebar */}
          <div className="animate-slide-up" style={{ animationDelay: '150ms' }}>
            <EscalationQueue />
          </div>
        </div>

        {/* SLA Analytics */}
        <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
          <SLAAnalytics />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SLAMonitoring;
