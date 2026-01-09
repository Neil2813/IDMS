import {
  UserPlus,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  FileText,
  Clock,
  LucideIcon
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  'recovery': DollarSign,
  'escalation': AlertTriangle,
  'assignment': UserPlus,
  'sla': Clock,
  // Add default
  'default': FileText
}

export const RecentActivity = ({ data }: { data: any[] }) => {
  // const [activities, setActivities] = useState<Activity[]>([]);

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-display text-lg font-semibold text-foreground">Recent Activity</h3>
          <p className="text-sm text-foreground-muted font-body">Live updates from the system</p>
        </div>
        <button className="text-sm text-primary hover:text-primary-glow transition-colors font-body">
          View all
        </button>
      </div>

      <div className="space-y-4">
        {data?.map((activity, index) => {
          const Icon = iconMap[activity.type] || iconMap['default'];
          return (
            <div
              key={activity.id}
              className="flex items-start gap-4 p-3 rounded-lg hover:bg-accent/50 transition-colors cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className={`p-2.5 rounded-lg ${activity.iconBg} flex-shrink-0`}>
                <Icon className={`w-4 h-4 ${activity.iconColor}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground font-body leading-relaxed">{activity.title}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <Clock className="w-3 h-3 text-foreground-muted" />
                  <span className="text-xs text-foreground-muted font-body">{activity.time}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
