import { useState } from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell
} from 'recharts';

interface RecoveryTrendData {
  month: string;
  recovered: number;
  target: number;
}

interface ContactEffectivenessData {
  method: string;
  success: number;
  total: number;
}

interface ResolutionData {
  name: string;
  value: number;
  color: string;
}

export const DCAPerformance = () => {
  const [recoveryTrend, setRecoveryTrend] = useState<RecoveryTrendData[]>([]);
  const [contactEffectiveness, setContactEffectiveness] = useState<ContactEffectivenessData[]>([]);
  const [resolutionData, setResolutionData] = useState<ResolutionData[]>([]);

  return (
    <div className="space-y-6">
      {/* Performance Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-card p-4 text-center">
          <p className="text-3xl font-bold text-success">78.4%</p>
          <p className="text-sm text-muted-foreground">Resolution Rate</p>
          <p className="text-xs text-success mt-1">↑ 3.2% vs last month</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-3xl font-bold">18.5</p>
          <p className="text-sm text-muted-foreground">Avg Days to Resolve</p>
          <p className="text-xs text-success mt-1">↓ 2.3 days faster</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-3xl font-bold text-secondary">42.3%</p>
          <p className="text-sm text-muted-foreground">First Contact Success</p>
          <p className="text-xs text-success mt-1">↑ 5.1% vs last month</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-3xl font-bold">$1,825</p>
          <p className="text-sm text-muted-foreground">Avg Recovery/Case</p>
          <p className="text-xs text-success mt-1">↑ $145 increase</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recovery Trend */}
        <div className="glass-card p-6">
          <h3 className="font-semibold mb-4">Recovery Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={recoveryTrend}>
              <defs>
                <linearGradient id="colorRecovered" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(142, 76%, 36%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(142, 76%, 36%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 26%, 20%)" />
              <XAxis
                dataKey="month"
                stroke="hsl(0, 0%, 50%)"
                tick={{ fill: 'hsl(0, 0%, 70%)' }}
              />
              <YAxis
                stroke="hsl(0, 0%, 50%)"
                tick={{ fill: 'hsl(0, 0%, 70%)' }}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(220, 26%, 12%)',
                  border: '1px solid hsl(220, 26%, 20%)',
                  borderRadius: '8px'
                }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="recovered"
                stroke="hsl(142, 76%, 36%)"
                fill="url(#colorRecovered)"
                name="Recovered"
              />
              <Area
                type="monotone"
                dataKey="target"
                stroke="hsl(0, 0%, 50%)"
                fill="transparent"
                strokeDasharray="5 5"
                name="Target"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Resolution Breakdown */}
        <div className="glass-card p-6">
          <h3 className="font-semibold mb-4">Case Resolution Status</h3>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={resolutionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {resolutionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(220, 26%, 12%)',
                    border: '1px solid hsl(220, 26%, 20%)',
                    borderRadius: '8px'
                  }}
                  formatter={(value: number) => [`${value}%`, '']}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Contact Effectiveness */}
      <div className="glass-card p-6">
        <h3 className="font-semibold mb-4">Contact Effectiveness by Method</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={contactEffectiveness} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 26%, 20%)" />
            <XAxis
              type="number"
              stroke="hsl(0, 0%, 50%)"
              tick={{ fill: 'hsl(0, 0%, 70%)' }}
            />
            <YAxis
              dataKey="method"
              type="category"
              stroke="hsl(0, 0%, 50%)"
              tick={{ fill: 'hsl(0, 0%, 70%)' }}
              width={80}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(220, 26%, 12%)',
                border: '1px solid hsl(220, 26%, 20%)',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Bar dataKey="success" fill="hsl(142, 76%, 36%)" name="Successful" radius={[0, 4, 4, 0]} />
            <Bar dataKey="total" fill="hsl(220, 26%, 30%)" name="Total Attempts" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Monthly Comparison Table */}
      <div className="glass-card p-6">
        <h3 className="font-semibold mb-4">Monthly Performance Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Metric</th>
                <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Nov 2025</th>
                <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Dec 2025</th>
                <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Jan 2026</th>
                <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Change</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="py-3 px-4 text-sm">Cases Resolved</td>
                <td className="py-3 px-4 text-sm text-center">42</td>
                <td className="py-3 px-4 text-sm text-center">48</td>
                <td className="py-3 px-4 text-sm text-center">52</td>
                <td className="py-3 px-4 text-sm text-center text-success">+8.3%</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-3 px-4 text-sm">Recovery Amount</td>
                <td className="py-3 px-4 text-sm text-center">$248K</td>
                <td className="py-3 px-4 text-sm text-center">$265K</td>
                <td className="py-3 px-4 text-sm text-center">$284.5K</td>
                <td className="py-3 px-4 text-sm text-center text-success">+7.4%</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-3 px-4 text-sm">SLA Compliance</td>
                <td className="py-3 px-4 text-sm text-center">89.2%</td>
                <td className="py-3 px-4 text-sm text-center">90.8%</td>
                <td className="py-3 px-4 text-sm text-center">92.1%</td>
                <td className="py-3 px-4 text-sm text-center text-success">+1.3%</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-sm">Avg Resolution Time</td>
                <td className="py-3 px-4 text-sm text-center">22.1 days</td>
                <td className="py-3 px-4 text-sm text-center">20.3 days</td>
                <td className="py-3 px-4 text-sm text-center">18.5 days</td>
                <td className="py-3 px-4 text-sm text-center text-success">-1.8 days</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
