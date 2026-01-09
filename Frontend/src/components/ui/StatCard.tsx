import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  icon: LucideIcon;
  iconColor?: 'primary' | 'secondary' | 'success' | 'warning' | 'destructive';
}

const iconColorClasses = {
  primary: 'bg-primary/20 text-primary',
  secondary: 'bg-secondary/20 text-secondary',
  success: 'bg-success/20 text-success',
  warning: 'bg-warning/20 text-warning',
  destructive: 'bg-destructive/20 text-destructive',
};

export const StatCard = ({ title, value, trend, icon: Icon, iconColor = 'primary' }: StatCardProps) => {
  return (
    <div className="stat-card">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="stat-label font-body">{title}</p>
          <p className="stat-value mt-2">{value}</p>
          {trend && (
            <div className={`flex items-center gap-1 mt-2 ${trend.isPositive ? 'stat-trend-up' : 'stat-trend-down'}`}>
              {trend.isPositive ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span className="font-body">{trend.value}</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-xl ${iconColorClasses[iconColor]}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};
