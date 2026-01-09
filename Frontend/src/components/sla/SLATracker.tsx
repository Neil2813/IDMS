import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Eye, AlertTriangle, Clock } from 'lucide-react';

interface SLACase {
  id: string;
  customer: string;
  amount: number;
  priority: string;
  slaType: string;
  deadline: string;
  hoursRemaining: number;
  status: 'within' | 'at_risk' | 'breached';
  dcaAssigned: string;
}



const statusColors = {
  within: 'text-success',
  at_risk: 'text-warning',
  breached: 'text-destructive',
};

const priorityColors = {
  critical: 'bg-destructive/20 text-destructive border-destructive/30',
  high: 'bg-warning/20 text-warning border-warning/30',
  medium: 'bg-secondary/20 text-secondary border-secondary/30',
  low: 'bg-muted text-muted-foreground border-border',
};

const CountdownTimer = ({ hours }: { hours: number }) => {
  const [timeLeft, setTimeLeft] = useState(hours);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - (1 / 3600)); // Decrement by 1 second in hours
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (h: number) => {
    if (h < 0) {
      const absH = Math.abs(h);
      const hrs = Math.floor(absH);
      const mins = Math.floor((absH - hrs) * 60);
      return `-${hrs}h ${mins}m`;
    }
    const hrs = Math.floor(h);
    const mins = Math.floor((h - hrs) * 60);
    const secs = Math.floor(((h - hrs) * 60 - mins) * 60);
    if (h < 1) {
      return `${mins}m ${secs}s`;
    }
    return `${hrs}h ${mins}m`;
  };

  const getColor = () => {
    if (timeLeft < 0) return 'text-destructive';
    if (timeLeft < 1) return 'text-destructive animate-pulse';
    if (timeLeft < 6) return 'text-warning';
    return 'text-success';
  };

  return (
    <span className={`font-mono font-semibold ${getColor()}`}>
      {formatTime(timeLeft)}
    </span>
  );
};

export const SLATracker = () => {
  const [filter, setFilter] = useState('all');
  const [slaCases, setSlaCases] = useState<SLACase[]>([]);

  const filteredCases = slaCases.filter(c =>
    filter === 'all' ? true : c.status === filter
  ).sort((a, b) => a.hoursRemaining - b.hoursRemaining);

  return (
    <div className="glass-card">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <h3 className="font-semibold flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" />
          Active SLA Tracker
        </h3>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-[150px] bg-background-secondary">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="breached">Breached</SelectItem>
            <SelectItem value="at_risk">At Risk</SelectItem>
            <SelectItem value="within">Within SLA</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="divide-y divide-border">
        {filteredCases.map((slaCase) => (
          <div
            key={slaCase.id}
            className={`p-4 transition-colors hover:bg-accent/30 ${slaCase.status === 'breached' ? 'bg-destructive/5' :
              slaCase.status === 'at_risk' && slaCase.hoursRemaining < 1 ? 'bg-destructive/5 animate-pulse' :
                slaCase.status === 'at_risk' ? 'bg-warning/5' : ''
              }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <span className="font-medium text-primary">{slaCase.id}</span>
                <span className={`px-2 py-0.5 text-xs font-medium rounded-full border ${priorityColors[slaCase.priority]}`}>
                  {slaCase.priority}
                </span>
                <span className="text-sm text-muted-foreground">{slaCase.customer}</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Time Remaining</p>
                  <CountdownTimer hours={slaCase.hoursRemaining} />
                </div>
                <Button variant="ghost" size="icon">
                  <Eye className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm">
              <div>
                <span className="text-muted-foreground">SLA Type:</span>
                <span className="ml-1">{slaCase.slaType}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Amount:</span>
                <span className="ml-1 font-medium">${slaCase.amount.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-muted-foreground">DCA:</span>
                <span className="ml-1">{slaCase.dcaAssigned}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Deadline:</span>
                <span className="ml-1">{slaCase.deadline}</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-3">
              <Progress
                value={Math.max(0, Math.min(100, ((24 - slaCase.hoursRemaining) / 24) * 100))}
                className={`h-2 ${slaCase.status === 'breached' ? '[&>div]:bg-destructive' :
                  slaCase.status === 'at_risk' ? '[&>div]:bg-warning' : '[&>div]:bg-success'
                  }`}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-border text-center">
        <Button variant="ghost">View All SLA Cases</Button>
      </div>
    </div>
  );
};
