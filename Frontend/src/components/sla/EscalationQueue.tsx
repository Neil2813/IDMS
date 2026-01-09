import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  AlertTriangle,
  User,
  Clock,
  CheckCircle,
  ChevronRight
} from 'lucide-react';

interface Escalation {
  id: number;
  caseId: string;
  customer: string;
  reason: string;
  raisedBy: string;
  raisedOn: string;
  severity: 'critical' | 'high' | 'medium';
  status: 'new' | 'under_review' | 'assigned' | 'in_progress';
}


const severityColors = {
  critical: 'bg-destructive/20 text-destructive',
  high: 'bg-warning/20 text-warning',
  medium: 'bg-secondary/20 text-secondary',
};

const statusLabels = {
  new: 'New',
  under_review: 'Under Review',
  assigned: 'Assigned',
  in_progress: 'In Progress',
};

export const EscalationQueue = () => {
  const [escalations, setEscalations] = useState<Escalation[]>([]);
  const newCount = escalations.filter(e => e.status === 'new').length;

  return (
    <div className="glass-card h-fit">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-warning" />
            Escalation Queue
          </h3>
          {newCount > 0 && (
            <Badge variant="destructive">{newCount} new</Badge>
          )}
        </div>
      </div>

      <div className="divide-y divide-border">
        {escalations.map((escalation) => (
          <div
            key={escalation.id}
            className={`p-4 transition-colors hover:bg-accent/30 cursor-pointer ${escalation.status === 'new' ? 'bg-destructive/5' : ''
              }`}
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-primary">{escalation.caseId}</span>
                  <Badge
                    variant="outline"
                    className={severityColors[escalation.severity]}
                  >
                    {escalation.severity}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {escalation.customer}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </div>

            <div className="space-y-1 text-sm">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-3 h-3 text-muted-foreground" />
                <span>{escalation.reason}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-3 h-3 text-muted-foreground" />
                <span className="text-muted-foreground">By: {escalation.raisedBy}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3 h-3 text-muted-foreground" />
                <span className="text-muted-foreground">{escalation.raisedOn}</span>
              </div>
            </div>

            <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
              <Badge variant="outline">{statusLabels[escalation.status]}</Badge>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm">
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Acknowledge
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-border">
        <Button variant="outline" className="w-full">
          View All Escalations
        </Button>
      </div>
    </div>
  );
};
