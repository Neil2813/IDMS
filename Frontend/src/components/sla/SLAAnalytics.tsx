import { 
  LineChart, 
  Line,
  BarChart,
  Bar,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';

const complianceTrend = [
  { date: 'Mon', compliance: 92.5, breaches: 8 },
  { date: 'Tue', compliance: 93.1, breaches: 6 },
  { date: 'Wed', compliance: 91.8, breaches: 12 },
  { date: 'Thu', compliance: 94.2, breaches: 5 },
  { date: 'Fri', compliance: 95.1, breaches: 4 },
  { date: 'Sat', compliance: 94.8, breaches: 3 },
  { date: 'Sun', compliance: 94.2, breaches: 5 },
];

const breachByDCA = [
  { dca: 'Alpha', breaches: 12, total: 156 },
  { dca: 'Beta', breaches: 8, total: 134 },
  { dca: 'Gamma', breaches: 15, total: 128 },
  { dca: 'Delta', breaches: 22, total: 112 },
  { dca: 'Epsilon', breaches: 18, total: 98 },
];

export const SLAAnalytics = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Compliance Trend */}
      <div className="glass-card p-6">
        <h3 className="font-semibold mb-4">7-Day Compliance Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={complianceTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 26%, 20%)" />
            <XAxis 
              dataKey="date" 
              stroke="hsl(0, 0%, 50%)"
              tick={{ fill: 'hsl(0, 0%, 70%)' }}
            />
            <YAxis 
              yAxisId="left"
              stroke="hsl(0, 0%, 50%)"
              tick={{ fill: 'hsl(0, 0%, 70%)' }}
              domain={[85, 100]}
              tickFormatter={(value) => `${value}%`}
            />
            <YAxis 
              yAxisId="right"
              orientation="right"
              stroke="hsl(0, 0%, 50%)"
              tick={{ fill: 'hsl(0, 0%, 70%)' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(220, 26%, 12%)', 
                border: '1px solid hsl(220, 26%, 20%)',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="compliance" 
              stroke="hsl(142, 76%, 36%)" 
              strokeWidth={2}
              dot={{ fill: 'hsl(142, 76%, 36%)' }}
              name="Compliance %"
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="breaches" 
              stroke="hsl(0, 84%, 60%)" 
              strokeWidth={2}
              dot={{ fill: 'hsl(0, 84%, 60%)' }}
              name="Breaches"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Breaches by DCA */}
      <div className="glass-card p-6">
        <h3 className="font-semibold mb-4">SLA Breaches by DCA</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={breachByDCA}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 26%, 20%)" />
            <XAxis 
              dataKey="dca" 
              stroke="hsl(0, 0%, 50%)"
              tick={{ fill: 'hsl(0, 0%, 70%)' }}
            />
            <YAxis 
              stroke="hsl(0, 0%, 50%)"
              tick={{ fill: 'hsl(0, 0%, 70%)' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(220, 26%, 12%)', 
                border: '1px solid hsl(220, 26%, 20%)',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Bar dataKey="breaches" fill="hsl(0, 84%, 60%)" name="Breaches" radius={[4, 4, 0, 0]} />
            <Bar dataKey="total" fill="hsl(220, 26%, 30%)" name="Total Cases" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* SLA Configuration Summary */}
      <div className="glass-card p-6 lg:col-span-2">
        <h3 className="font-semibold mb-4">SLA Configuration</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="p-4 rounded-lg bg-background-secondary text-center">
            <p className="text-2xl font-bold text-primary">4 hrs</p>
            <p className="text-xs text-muted-foreground mt-1">First Response</p>
          </div>
          <div className="p-4 rounded-lg bg-background-secondary text-center">
            <p className="text-2xl font-bold text-primary">24 hrs</p>
            <p className="text-xs text-muted-foreground mt-1">Customer Contact</p>
          </div>
          <div className="p-4 rounded-lg bg-background-secondary text-center">
            <p className="text-2xl font-bold text-primary">72 hrs</p>
            <p className="text-xs text-muted-foreground mt-1">Status Update</p>
          </div>
          <div className="p-4 rounded-lg bg-background-secondary text-center">
            <p className="text-2xl font-bold text-primary">48 hrs</p>
            <p className="text-xs text-muted-foreground mt-1">Payment Follow-up</p>
          </div>
          <div className="p-4 rounded-lg bg-background-secondary text-center">
            <p className="text-2xl font-bold text-primary">2 hrs</p>
            <p className="text-xs text-muted-foreground mt-1">Escalation Response</p>
          </div>
          <div className="p-4 rounded-lg bg-background-secondary text-center">
            <p className="text-2xl font-bold text-primary">30 days</p>
            <p className="text-xs text-muted-foreground mt-1">Resolution (Default)</p>
          </div>
        </div>
      </div>
    </div>
  );
};
