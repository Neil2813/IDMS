import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Upload, CheckCircle } from 'lucide-react';

export const GeneralSettings = () => {
  return (
    <div className="space-y-6">
      {/* System Information */}
      <div className="glass-card p-6">
        <h3 className="font-semibold mb-4">System Information</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-lg bg-background-secondary">
            <p className="text-xs text-muted-foreground">Platform Version</p>
            <p className="text-lg font-semibold">v2.4.1</p>
          </div>
          <div className="p-4 rounded-lg bg-background-secondary">
            <p className="text-xs text-muted-foreground">Last Updated</p>
            <p className="text-lg font-semibold">Jan 5, 2026</p>
          </div>
          <div className="p-4 rounded-lg bg-background-secondary">
            <p className="text-xs text-muted-foreground">System Status</p>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-success" />
              <span className="font-semibold text-success">Operational</span>
            </div>
          </div>
          <div className="p-4 rounded-lg bg-background-secondary">
            <p className="text-xs text-muted-foreground">Uptime</p>
            <p className="text-lg font-semibold">99.98%</p>
          </div>
        </div>
      </div>

      {/* Company Branding */}
      <div className="glass-card p-6 space-y-6">
        <h3 className="font-semibold">Company Branding</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Company Logo</Label>
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-lg bg-background-secondary flex items-center justify-center border-2 border-dashed border-border">
                  <span className="text-2xl font-bold text-primary">DCA</span>
                </div>
                <Button variant="outline">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Logo
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Company Name</Label>
              <Input defaultValue="DCA Management System" className="bg-background-secondary" />
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Primary Color</Label>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary" />
                <Input defaultValue="#8B5CF6" className="bg-background-secondary flex-1" />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Support Email</Label>
              <Input defaultValue="support@dcamanager.com" className="bg-background-secondary" />
            </div>

            <div className="space-y-2">
              <Label>Support Phone</Label>
              <Input defaultValue="+1 (800) 123-4567" className="bg-background-secondary" />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-border">
          <Button variant="outline">Reset</Button>
          <Button className="btn-primary">Save Changes</Button>
        </div>
      </div>

      {/* License Information */}
      <div className="glass-card p-6">
        <h3 className="font-semibold mb-4">License Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-background-secondary">
            <p className="text-xs text-muted-foreground">License Type</p>
            <div className="flex items-center gap-2 mt-1">
              <p className="font-semibold">Enterprise</p>
              <Badge className="bg-success/20 text-success">Active</Badge>
            </div>
          </div>
          <div className="p-4 rounded-lg bg-background-secondary">
            <p className="text-xs text-muted-foreground">Expires On</p>
            <p className="font-semibold">Dec 31, 2026</p>
          </div>
          <div className="p-4 rounded-lg bg-background-secondary">
            <p className="text-xs text-muted-foreground">Max Users</p>
            <p className="font-semibold">Unlimited</p>
          </div>
        </div>
      </div>
    </div>
  );
};
