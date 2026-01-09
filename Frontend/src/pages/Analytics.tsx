import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ReportBuilder } from '@/components/analytics/ReportBuilder';
import { AnalyticsCharts } from '@/components/analytics/AnalyticsCharts';
import { InsightsPanel } from '@/components/analytics/InsightsPanel';
import { Button } from '@/components/ui/button';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Download, Calendar, RefreshCw } from 'lucide-react';

const Analytics = () => {
  const [dateRange, setDateRange] = useState('30d');

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between animate-slide-up">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">Analytics & Reports</h1>
            <p className="text-foreground-secondary font-body mt-1">
              Comprehensive performance insights and data-driven analysis
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-[180px] bg-background-secondary">
                <Calendar className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
                <SelectItem value="12m">Last 12 months</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon">
              <RefreshCw className="w-4 h-4" />
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Report Builder - Left Sidebar */}
          <div className="animate-slide-up" style={{ animationDelay: '50ms' }}>
            <ReportBuilder />
          </div>

          {/* Charts Area - Center */}
          <div className="lg:col-span-2 animate-slide-up" style={{ animationDelay: '100ms' }}>
            <AnalyticsCharts />
          </div>

          {/* Insights Panel - Right Sidebar */}
          <div className="animate-slide-up" style={{ animationDelay: '150ms' }}>
            <InsightsPanel />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
