import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Phone,
  Mail,
  MessageSquare,
  DollarSign,
  AlertTriangle,
  ChevronRight
} from 'lucide-react';

interface AssignedCase {
  id: string;
  customer: string;
  amount: number;
  priority: 'critical' | 'high' | 'medium' | 'low';
  daysAssigned: number;
  lastContact: string;
  nextAction: string;
}


const priorityColors = {
  critical: 'bg-destructive/20 text-destructive border-destructive/30',
  high: 'bg-warning/20 text-warning border-warning/30',
  medium: 'bg-secondary/20 text-secondary border-secondary/30',
  low: 'bg-muted text-muted-foreground border-border',
};

export const DCAAssignedCases = () => {
  const [updateDialogOpen, setUpdateDialogOpen] = useState(false);
  const [selectedCase, setSelectedCase] = useState<string | null>(null);
  const [assignedCases, setAssignedCases] = useState<AssignedCase[]>([]);

  return (
    <div className="space-y-4">
      {/* Quick Filters */}
      <div className="flex items-center gap-4">
        <Select defaultValue="all">
          <SelectTrigger className="w-[180px] bg-background-secondary">
            <SelectValue placeholder="Filter by priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Priorities</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="low">Low</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="all">
          <SelectTrigger className="w-[180px] bg-background-secondary">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending Action</SelectItem>
            <SelectItem value="contacted">Contacted</SelectItem>
            <SelectItem value="payment">Payment Plan</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Cases Grid */}
      <div className="grid gap-4">
        {assignedCases.map((caseItem) => (
          <div key={caseItem.id} className="glass-card-hover p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-primary">{caseItem.id}</span>
                    <span className={`px-2 py-0.5 text-xs font-medium rounded-full border ${priorityColors[caseItem.priority]}`}>
                      {caseItem.priority.charAt(0).toUpperCase() + caseItem.priority.slice(1)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{caseItem.customer}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-lg">${caseItem.amount.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Outstanding</p>
              </div>
            </div>

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
              <div className="flex items-center gap-6 text-sm">
                <div>
                  <span className="text-muted-foreground">Assigned:</span>
                  <span className="ml-1">{caseItem.daysAssigned} days ago</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Last Contact:</span>
                  <span className="ml-1">{caseItem.lastContact}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Next:</span>
                  <span className="ml-1 text-primary">{caseItem.nextAction}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" title="Log Call">
                  <Phone className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" title="Send Email">
                  <Mail className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" title="Add Note">
                  <MessageSquare className="w-4 h-4" />
                </Button>
                <Dialog open={updateDialogOpen && selectedCase === caseItem.id} onOpenChange={(open) => {
                  setUpdateDialogOpen(open);
                  if (!open) setSelectedCase(null);
                }}>
                  <DialogTrigger asChild>
                    <Button
                      size="sm"
                      className="btn-primary"
                      onClick={() => {
                        setSelectedCase(caseItem.id);
                        setUpdateDialogOpen(true);
                      }}
                    >
                      Update Status
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                      <DialogTitle>Update Case {caseItem.id}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label>Action Type</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select action type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="contact">Contact Attempt</SelectItem>
                            <SelectItem value="payment">Payment Received</SelectItem>
                            <SelectItem value="status">Status Update</SelectItem>
                            <SelectItem value="escalation">Escalation Request</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Contact Method</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select method" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="phone">Phone Call</SelectItem>
                            <SelectItem value="email">Email</SelectItem>
                            <SelectItem value="sms">SMS</SelectItem>
                            <SelectItem value="letter">Letter</SelectItem>
                            <SelectItem value="visit">In-person Visit</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Outcome</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select outcome" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="spoke">Spoke with customer</SelectItem>
                            <SelectItem value="voicemail">Left voicemail</SelectItem>
                            <SelectItem value="no_answer">No answer</SelectItem>
                            <SelectItem value="email_sent">Email sent</SelectItem>
                            <SelectItem value="payment">Payment committed</SelectItem>
                            <SelectItem value="refused">Refused to pay</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Notes (Required)</Label>
                        <Textarea
                          placeholder="Provide detailed notes about this interaction..."
                          className="min-h-[100px]"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Next Action Date</Label>
                        <Input type="date" />
                      </div>

                      <div className="flex justify-end gap-2 pt-4">
                        <Button variant="outline" onClick={() => setUpdateDialogOpen(false)}>
                          Cancel
                        </Button>
                        <Button className="btn-primary" onClick={() => setUpdateDialogOpen(false)}>
                          Submit Update
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
