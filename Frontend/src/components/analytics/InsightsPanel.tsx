import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  Lightbulb,
  Target,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const insights = [
  {
    type: 'alert',
    icon: AlertTriangle,
    title: 'DCA Performance Drop',
    description: 'Delta Collections showing 15% decline in recovery rate this month',
    severity: 'warning'
  },
  {
    type: 'trend',
    icon: TrendingUp,
    title: 'Positive Trend',
    description: 'Overall recovery rate increasing for 3 consecutive months (+8.3%)',
    severity: 'success'
  },
  {
    type: 'anomaly',
    icon: Zap,
    title: 'Spike Detected',
    description: 'Unusual increase in escalations on Jan 5th - 3x normal volume',
    severity: 'warning'
  },
  {
    type: 'recommendation',
    icon: Lightbulb,
    title: 'Optimization Opportunity',
    description: 'Reassigning 50 cases from Delta to Alpha could improve recovery by 12%',
    severity: 'info'
  },
  {
    type: 'prediction',
    icon: Target,
    title: 'Forecast',
    description: 'Expected recovery this month: $1.28M (±8%)',
    severity: 'info'
  },
  {
    type: 'alert',
    icon: AlertTriangle,
    title: 'SLA Risk',
    description: '23 cases likely to breach SLA in next 7 days without action',
    severity: 'danger'
  },
];

const severityColors = {
  success: 'text-success bg-success/10 border-success/20',
  warning: 'text-warning bg-warning/10 border-warning/20',
  danger: 'text-destructive bg-destructive/10 border-destructive/20',
  info: 'text-secondary bg-secondary/10 border-secondary/20',
};

const iconColors = {
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-destructive',
  info: 'text-secondary',
};

export const InsightsPanel = () => {
  return (
    <div className="glass-card p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-warning" />
          AI Insights
        </h3>
        <span className="text-xs text-muted-foreground">Updated 5 min ago</span>
      </div>

      <div className="space-y-3">
        {insights.map((insight, index) => (
          <div 
            key={index}
            className={`p-3 rounded-lg border ${severityColors[insight.severity]}`}
          >
            <div className="flex items-start gap-3">
              <insight.icon className={`w-5 h-5 mt-0.5 ${iconColors[insight.severity]}`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{insight.title}</p>
                <p className="text-xs mt-1 opacity-80">{insight.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="pt-4 border-t border-border">
        <h4 className="text-sm font-medium mb-3">Recommended Actions</h4>
        <div className="space-y-2">
          <Button variant="outline" size="sm" className="w-full justify-start">
            <Target className="w-4 h-4 mr-2" />
            View At-Risk Cases
          </Button>
          <Button variant="outline" size="sm" className="w-full justify-start">
            <TrendingDown className="w-4 h-4 mr-2" />
            Review Delta Performance
          </Button>
          <Button variant="outline" size="sm" className="w-full justify-start">
            <Zap className="w-4 h-4 mr-2" />
            Investigate Escalation Spike
          </Button>
        </div>
      </div>

      {/* Predictive Summary */}
      <div className="pt-4 border-t border-border">
        <h4 className="text-sm font-medium mb-3">This Month's Forecast</h4>
        <div className="grid grid-cols-2 gap-3">
          <div className="text-center p-3 rounded-lg bg-background-secondary">
            <p className="text-xl font-bold text-success">$1.28M</p>
            <p className="text-xs text-muted-foreground">Expected Recovery</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-background-secondary">
            <p className="text-xl font-bold">92.5%</p>
            <p className="text-xs text-muted-foreground">Projected SLA</p>
          </div>
        </div>
      </div>
    </div>
  );
};
