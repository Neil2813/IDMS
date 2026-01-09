import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/ui/StatCard';
import { RecoveryChart } from '@/components/dashboard/RecoveryChart';
import { CaseStatusChart } from '@/components/dashboard/CaseStatusChart';
import { TopDCAsChart } from '@/components/dashboard/TopDCAsChart';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { dashboardApi } from '@/services/api';
import {
  FileStack,
  Building2,
  DollarSign,
  CheckCircle,
  AlertTriangle,
  Clock,
  Loader2
} from 'lucide-react';

const Dashboard = () => {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const metrics = await dashboardApi.getMetrics();
        setData(metrics);
      } catch (error) {
        console.error("Failed to fetch dashboard metrics:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex h-[80vh] items-center justify-center">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      </DashboardLayout>
    )
  }

  if (!data) return null;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="animate-slide-up">
          <h1 className="font-display text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-foreground-secondary font-body mt-1">
            Real-time overview of your DCA operations
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 stagger-children">
          <StatCard
            title="Total Cases"
            value={data.stats.total_cases}
            trend={{ value: '+12% from last month', isPositive: true }}
            icon={FileStack}
            iconColor="primary"
          />
          <StatCard
            title="Active DCAs"
            value={data.stats.active_dcas}
            trend={{ value: '3 offline', isPositive: false }}
            icon={Building2}
            iconColor="secondary"
          />
          <StatCard
            title="Recovery (MTD)"
            value={data.stats.recovery_mtd}
            trend={{ value: '+8.3% from last month', isPositive: true }}
            icon={DollarSign}
            iconColor="success"
          />
          <StatCard
            title="SLA Compliance"
            value={data.stats.sla_compliance}
            trend={{ value: '+2.1% improvement', isPositive: true }}
            icon={CheckCircle}
            iconColor="success"
          />
          <StatCard
            title="Overdue Cases"
            value={data.stats.overdue_cases}
            trend={{ value: '+23 this week', isPositive: false }}
            icon={AlertTriangle}
            iconColor="warning"
          />
          <StatCard
            title="Avg Recovery Time"
            value={data.stats.avg_recovery_time}
            trend={{ value: '-2.1 days faster', isPositive: true }}
            icon={Clock}
            iconColor="secondary"
          />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 animate-slide-up" style={{ animationDelay: '100ms' }}>
            <RecoveryChart data={data.recovery_chart} />
          </div>
          <div className="animate-slide-up" style={{ animationDelay: '150ms' }}>
            <CaseStatusChart data={data.case_status_chart} />
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
            <TopDCAsChart data={data.top_dcas_chart} />
          </div>
          <div className="animate-slide-up" style={{ animationDelay: '250ms' }}>
            <RecentActivity data={data.recent_activity} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
