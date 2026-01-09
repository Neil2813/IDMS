import { Case } from '@/pages/Cases';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  DollarSign,
  Calendar,
  User,
  Building2,
  FileText,
  MessageSquare,
  Clock,
  AlertTriangle,
  Send,
  Paperclip
} from 'lucide-react';

interface CaseDetailsSidebarProps {
  caseData: Case;
  onClose: () => void;
}

const priorityColors = {
  critical: 'bg-destructive/20 text-destructive border-destructive/30',
  high: 'bg-warning/20 text-warning border-warning/30',
  medium: 'bg-secondary/20 text-secondary border-secondary/30',
  low: 'bg-muted text-muted-foreground border-border',
};

const statusColors = {
  new: 'bg-primary/20 text-primary border-primary/30',
  assigned: 'bg-secondary/20 text-secondary border-secondary/30',
  in_progress: 'bg-warning/20 text-warning border-warning/30',
  payment_pending: 'bg-success/20 text-success border-success/30',
  resolved: 'bg-success/20 text-success border-success/30',
  escalated: 'bg-destructive/20 text-destructive border-destructive/30',
  closed: 'bg-muted text-muted-foreground border-border',
};

const activityTimeline = [
  { id: 1, type: 'created', user: 'System', action: 'Case created', time: '24 days ago', icon: FileText },
  { id: 2, type: 'assigned', user: 'Admin User', action: 'Assigned to Alpha Collections', time: '23 days ago', icon: Building2 },
  { id: 3, type: 'contacted', user: 'Alpha Collections', action: 'Customer contacted via phone', time: '20 days ago', icon: Phone },
  { id: 4, type: 'note', user: 'Alpha Collections', action: 'Left voicemail, customer not available', time: '20 days ago', icon: MessageSquare },
  { id: 5, type: 'contacted', user: 'Alpha Collections', action: 'Email reminder sent', time: '15 days ago', icon: Mail },
  { id: 6, type: 'payment', user: 'System', action: 'Partial payment of $2,500 received', time: '10 days ago', icon: DollarSign },
  { id: 7, type: 'escalated', user: 'Manager', action: 'Case escalated due to SLA breach', time: '2 hours ago', icon: AlertTriangle },
];

export const CaseDetailsSidebar = ({ caseData, onClose }: CaseDetailsSidebarProps) => {
  return (
    <div className="fixed inset-y-0 right-0 w-[500px] bg-background border-l border-border shadow-2xl z-50 animate-slide-in-right overflow-hidden flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between bg-background-secondary">
        <div>
          <h2 className="font-display text-lg font-semibold">{caseData.id}</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className={`px-2 py-0.5 text-xs font-medium rounded-full border ${statusColors[caseData.status]}`}>
              {caseData.status.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}
            </span>
            <span className={`px-2 py-0.5 text-xs font-medium rounded-full border ${priorityColors[caseData.priority]}`}>
              {caseData.priority.charAt(0).toUpperCase() + caseData.priority.slice(1)}
            </span>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="w-full justify-start px-4 pt-4 bg-transparent">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="notes">Notes</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="p-4 space-y-6">
            {/* Customer Info */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Customer Information</h3>
              <div className="glass-card p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{caseData.customerName}</p>
                    <p className="text-sm text-muted-foreground">Individual Customer</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span>+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span>john@email.com</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm col-span-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span>123 Main St, New York, NY 10001</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Financial Details */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Financial Details</h3>
              <div className="glass-card p-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Original Amount</p>
                    <p className="text-lg font-semibold">${(caseData.amount + 2500).toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Outstanding</p>
                    <p className="text-lg font-semibold text-destructive">${caseData.amount.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Paid Amount</p>
                    <p className="text-lg font-semibold text-success">$2,500.00</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Interest/Penalties</p>
                    <p className="text-lg font-semibold">$420.50</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Case Details */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Case Details</h3>
              <div className="glass-card p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Account Number</span>
                  <span className="font-mono text-sm">{caseData.accountNumber}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Created Date</span>
                  <span className="text-sm">{caseData.createdDate}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Case Age</span>
                  <span className="text-sm">{caseData.age} days</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Assigned DCA</span>
                  <span className="text-sm">{caseData.dcaAssigned || 'Unassigned'}</span>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="activity" className="p-4">
            <div className="space-y-4">
              {activityTimeline.map((activity, index) => (
                <div key={activity.id} className="flex gap-3">
                  <div className="relative flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      activity.type === 'escalated' ? 'bg-destructive/20' :
                      activity.type === 'payment' ? 'bg-success/20' :
                      'bg-primary/20'
                    }`}>
                      <activity.icon className={`w-4 h-4 ${
                        activity.type === 'escalated' ? 'text-destructive' :
                        activity.type === 'payment' ? 'text-success' :
                        'text-primary'
                      }`} />
                    </div>
                    {index < activityTimeline.length - 1 && (
                      <div className="w-px h-full bg-border absolute top-8" />
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">
                      {activity.user} • {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="notes" className="p-4 space-y-4">
            {/* Add Note */}
            <div className="space-y-2">
              <Textarea 
                placeholder="Add a note about this case..."
                className="min-h-[100px] bg-background-secondary border-border"
              />
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="sm">
                  <Paperclip className="w-4 h-4 mr-2" />
                  Attach File
                </Button>
                <Button size="sm">
                  <Send className="w-4 h-4 mr-2" />
                  Add Note
                </Button>
              </div>
            </div>

            {/* Existing Notes */}
            <div className="space-y-3">
              <div className="glass-card p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Alpha Collections</span>
                  <span className="text-xs text-muted-foreground">20 days ago</span>
                </div>
                <p className="text-sm text-foreground-secondary">
                  Left voicemail for customer. Will attempt contact again tomorrow during business hours.
                </p>
              </div>
              <div className="glass-card p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Admin User</span>
                  <span className="text-xs text-muted-foreground">23 days ago</span>
                </div>
                <p className="text-sm text-foreground-secondary">
                  Case assigned to Alpha Collections for recovery. High priority due to amount.
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="documents" className="p-4">
            <div className="space-y-3">
              <div className="glass-card p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Original Invoice.pdf</p>
                    <p className="text-xs text-muted-foreground">245 KB • Uploaded 24 days ago</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">View</Button>
              </div>
              <div className="glass-card p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Payment Receipt.pdf</p>
                    <p className="text-xs text-muted-foreground">128 KB • Uploaded 10 days ago</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">View</Button>
              </div>
              <Button variant="outline" className="w-full">
                <Paperclip className="w-4 h-4 mr-2" />
                Upload Document
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Actions Footer */}
      <div className="p-4 border-t border-border bg-background-secondary space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" className="w-full">
            <Building2 className="w-4 h-4 mr-2" />
            Reassign DCA
          </Button>
          <Button variant="outline" className="w-full">
            <DollarSign className="w-4 h-4 mr-2" />
            Log Payment
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="destructive" className="w-full">
            <AlertTriangle className="w-4 h-4 mr-2" />
            Escalate
          </Button>
          <Button className="btn-primary w-full">
            <Clock className="w-4 h-4 mr-2" />
            Close Case
          </Button>
        </div>
      </div>
    </div>
  );
};
