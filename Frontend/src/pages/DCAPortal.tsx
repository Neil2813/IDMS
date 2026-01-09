import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/ui/StatCard';
import { DCAAssignedCases } from '@/components/dca-portal/DCAAssignedCases';
import { DCACommunication } from '@/components/dca-portal/DCACommunication';
import { DCAPerformance } from '@/components/dca-portal/DCAPerformance';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FolderOpen, 
  Clock, 
  DollarSign, 
  CheckCircle,
  AlertTriangle,
  TrendingUp
} from 'lucide-react';

const DCAPortal = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="animate-slide-up">
          <h1 className="font-display text-2xl font-bold text-foreground">DCA Portal</h1>
          <p className="text-foreground-secondary font-body mt-1">
            Manage your assigned cases and track performance
          </p>
        </div>

        {/* DCA Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 stagger-children">
          <StatCard
            title="Assigned Cases"
            value="156"
            trend={{ value: '+12 this week', isPositive: true }}
            icon={FolderOpen}
            iconColor="primary"
          />
          <StatCard
            title="In Progress"
            value="89"
            trend={{ value: '57% of assigned', isPositive: true }}
            icon={Clock}
            iconColor="secondary"
          />
          <StatCard
            title="Recovered (MTD)"
            value="$284.5K"
            trend={{ value: '+15.2% vs last month', isPositive: true }}
            icon={DollarSign}
            iconColor="success"
          />
          <StatCard
            title="Resolution Rate"
            value="78.4%"
            trend={{ value: '+3.2% improvement', isPositive: true }}
            icon={CheckCircle}
            iconColor="success"
          />
          <StatCard
            title="Pending Actions"
            value="23"
            trend={{ value: '8 overdue', isPositive: false }}
            icon={AlertTriangle}
            iconColor="warning"
          />
          <StatCard
            title="SLA Compliance"
            value="92.1%"
            trend={{ value: 'Target: 95%', isPositive: false }}
            icon={TrendingUp}
            iconColor="secondary"
          />
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="cases" className="space-y-6">
          <TabsList className="bg-background-secondary">
            <TabsTrigger value="cases">Assigned Cases</TabsTrigger>
            <TabsTrigger value="communication">Communication</TabsTrigger>
            <TabsTrigger value="performance">My Performance</TabsTrigger>
          </TabsList>

          <TabsContent value="cases" className="animate-fade-in">
            <DCAAssignedCases />
          </TabsContent>

          <TabsContent value="communication" className="animate-fade-in">
            <DCACommunication />
          </TabsContent>

          <TabsContent value="performance" className="animate-fade-in">
            <DCAPerformance />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default DCAPortal;
