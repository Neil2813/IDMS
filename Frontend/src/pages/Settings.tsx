import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GeneralSettings } from '@/components/settings/GeneralSettings';
import { DCAManagement } from '@/components/settings/DCAManagement';
import { UserManagement } from '@/components/settings/UserManagement';
import { SLAConfiguration } from '@/components/settings/SLAConfiguration';
import { 
  Settings as SettingsIcon, 
  Building2, 
  Users, 
  Clock,
  Bell,
  Database
} from 'lucide-react';

const Settings = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="animate-slide-up">
          <h1 className="font-display text-2xl font-bold text-foreground">Settings & Configuration</h1>
          <p className="text-foreground-secondary font-body mt-1">
            System-wide configuration and administration
          </p>
        </div>

        {/* Settings Tabs */}
        <Tabs defaultValue="general" className="animate-slide-up" style={{ animationDelay: '50ms' }}>
          <TabsList className="bg-background-secondary w-full justify-start flex-wrap h-auto gap-1 p-1">
            <TabsTrigger value="general" className="flex items-center gap-2">
              <SettingsIcon className="w-4 h-4" />
              General
            </TabsTrigger>
            <TabsTrigger value="dca" className="flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              DCA Management
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Users
            </TabsTrigger>
            <TabsTrigger value="sla" className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              SLA Configuration
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="w-4 h-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="audit" className="flex items-center gap-2">
              <Database className="w-4 h-4" />
              Audit Logs
            </TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="mt-6">
            <GeneralSettings />
          </TabsContent>

          <TabsContent value="dca" className="mt-6">
            <DCAManagement />
          </TabsContent>

          <TabsContent value="users" className="mt-6">
            <UserManagement />
          </TabsContent>

          <TabsContent value="sla" className="mt-6">
            <SLAConfiguration />
          </TabsContent>

          <TabsContent value="notifications" className="mt-6">
            <div className="glass-card p-6">
              <h3 className="font-semibold mb-4">Notification Settings</h3>
              <p className="text-muted-foreground">Configure email templates and notification rules.</p>
            </div>
          </TabsContent>

          <TabsContent value="audit" className="mt-6">
            <div className="glass-card p-6">
              <h3 className="font-semibold mb-4">Audit Logs</h3>
              <p className="text-muted-foreground">View system audit trail and compliance logs.</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
