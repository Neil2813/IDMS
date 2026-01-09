import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Clock, AlertTriangle, Save } from 'lucide-react';

const slaRules = [
  { id: 'first_response', name: 'First Response Time', value: 4, unit: 'hours', enabled: true },
  { id: 'customer_contact', name: 'Customer Contact Time', value: 24, unit: 'hours', enabled: true },
  { id: 'status_update', name: 'Status Update Frequency', value: 72, unit: 'hours', enabled: true },
  { id: 'payment_followup', name: 'Payment Follow-up', value: 48, unit: 'hours', enabled: true },
  { id: 'escalation_response', name: 'Escalation Response', value: 2, unit: 'hours', enabled: true },
  { id: 'case_resolution', name: 'Case Resolution (Default)', value: 30, unit: 'days', enabled: true },
];

const prioritySLA = [
  { priority: 'Critical', days: 15, color: 'text-destructive' },
  { priority: 'High', days: 30, color: 'text-warning' },
  { priority: 'Medium', days: 45, color: 'text-secondary' },
  { priority: 'Low', days: 60, color: 'text-muted-foreground' },
];

export const SLAConfiguration = () => {
  const [rules, setRules] = useState(slaRules);
  const [autoEscalation, setAutoEscalation] = useState(true);

  const updateRule = (id: string, value: number) => {
    setRules(rules.map(rule => 
      rule.id === id ? { ...rule, value } : rule
    ));
  };

  const toggleRule = (id: string) => {
    setRules(rules.map(rule => 
      rule.id === id ? { ...rule, enabled: !rule.enabled } : rule
    ));
  };

  return (
    <div className="space-y-6">
      {/* SLA Rules */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            SLA Rules Configuration
          </h3>
          <Button className="btn-primary">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>

        <div className="space-y-4">
          {rules.map((rule) => (
            <div 
              key={rule.id}
              className={`flex items-center justify-between p-4 rounded-lg transition-colors ${
                rule.enabled ? 'bg-background-secondary' : 'bg-background-secondary/50 opacity-60'
              }`}
            >
              <div className="flex items-center gap-4">
                <Switch 
                  checked={rule.enabled}
                  onCheckedChange={() => toggleRule(rule.id)}
                />
                <div>
                  <p className="font-medium">{rule.name}</p>
                  <p className="text-xs text-muted-foreground">
                    Deadline for {rule.name.toLowerCase()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Input 
                  type="number"
                  value={rule.value}
                  onChange={(e) => updateRule(rule.id, parseInt(e.target.value))}
                  className="w-20 bg-background text-center"
                  disabled={!rule.enabled}
                />
                <span className="text-sm text-muted-foreground w-12">{rule.unit}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Priority-Based SLA */}
      <div className="glass-card p-6">
        <h3 className="font-semibold mb-4">Resolution SLA by Priority</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {prioritySLA.map((item) => (
            <div key={item.priority} className="p-4 rounded-lg bg-background-secondary">
              <div className="flex items-center justify-between mb-2">
                <Badge variant="outline" className={item.color}>
                  {item.priority}
                </Badge>
              </div>
              <div className="flex items-center gap-2">
                <Input 
                  type="number"
                  defaultValue={item.days}
                  className="w-16 bg-background text-center"
                />
                <span className="text-sm text-muted-foreground">days</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Auto-Escalation Rules */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-warning" />
            <div>
              <h3 className="font-semibold">Auto-Escalation</h3>
              <p className="text-sm text-muted-foreground">
                Automatically escalate cases when SLA is breached
              </p>
            </div>
          </div>
          <Switch 
            checked={autoEscalation}
            onCheckedChange={setAutoEscalation}
          />
        </div>

        {autoEscalation && (
          <div className="space-y-4 pt-4 border-t border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Escalate To</Label>
                <Select defaultValue="manager">
                  <SelectTrigger className="bg-background-secondary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="manager">Assigned Manager</SelectItem>
                    <SelectItem value="admin">System Admin</SelectItem>
                    <SelectItem value="team_lead">Team Lead</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Notification Method</Label>
                <Select defaultValue="both">
                  <SelectTrigger className="bg-background-secondary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="email">Email Only</SelectItem>
                    <SelectItem value="sms">SMS Only</SelectItem>
                    <SelectItem value="both">Email + SMS</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-warning/10 border border-warning/20">
              <p className="text-sm">
                <span className="font-medium text-warning">Warning Threshold:</span>{' '}
                Cases will trigger a warning notification 6 hours before SLA breach.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* SLA Alert Settings */}
      <div className="glass-card p-6">
        <h3 className="font-semibold mb-4">Alert Thresholds</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-background-secondary">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-success" />
              <span className="text-sm font-medium">Safe Zone</span>
            </div>
            <p className="text-xs text-muted-foreground">&gt; 24 hours remaining</p>
          </div>
          <div className="p-4 rounded-lg bg-background-secondary">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-warning" />
              <span className="text-sm font-medium">Warning Zone</span>
            </div>
            <p className="text-xs text-muted-foreground">6-24 hours remaining</p>
          </div>
          <div className="p-4 rounded-lg bg-background-secondary">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-destructive animate-pulse" />
              <span className="text-sm font-medium">Critical Zone</span>
            </div>
            <p className="text-xs text-muted-foreground">&lt; 6 hours remaining</p>
          </div>
        </div>
      </div>
    </div>
  );
};
