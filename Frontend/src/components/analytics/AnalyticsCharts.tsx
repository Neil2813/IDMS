import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar,
  LineChart,
  Line,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter
} from 'recharts';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const recoveryTrendData = [
  { month: 'Jul', actual: 980000, target: 1000000 },
  { month: 'Aug', actual: 1050000, target: 1000000 },
  { month: 'Sep', actual: 1120000, target: 1100000 },
  { month: 'Oct', actual: 1080000, target: 1150000 },
  { month: 'Nov', actual: 1180000, target: 1200000 },
  { month: 'Dec', actual: 1245000, target: 1250000 },
];

const dcaPerformanceData = [
  { name: 'Alpha Collections', recovery: 385000, cases: 156 },
  { name: 'Beta Recovery', recovery: 312000, cases: 134 },
  { name: 'Gamma Debt Services', recovery: 278000, cases: 128 },
  { name: 'Delta Collections', recovery: 245000, cases: 112 },
  { name: 'Epsilon Agency', recovery: 198000, cases: 98 },
];

const caseDistribution = [
  { name: 'Open', value: 342, color: 'hsl(262, 83%, 58%)' },
  { name: 'In Progress', value: 456, color: 'hsl(38, 92%, 50%)' },
  { name: 'Resolved', value: 1245, color: 'hsl(142, 76%, 36%)' },
  { name: 'Escalated', value: 89, color: 'hsl(0, 84%, 60%)' },
  { name: 'Closed', value: 326, color: 'hsl(0, 0%, 50%)' },
];

const agingData = [
  { bucket: '0-30 days', open: 245, inProgress: 180, resolved: 320 },
  { bucket: '31-60 days', open: 156, inProgress: 145, resolved: 412 },
  { bucket: '61-90 days', open: 89, inProgress: 78, resolved: 289 },
  { bucket: '90+ days', open: 52, inProgress: 53, resolved: 224 },
];

const riskValueData = [
  { amount: 5000, days: 15, recovery: 85 },
  { amount: 12000, days: 35, recovery: 72 },
  { amount: 8500, days: 22, recovery: 78 },
  { amount: 25000, days: 65, recovery: 45 },
  { amount: 15000, days: 45, recovery: 58 },
  { amount: 32000, days: 80, recovery: 32 },
  { amount: 7500, days: 18, recovery: 82 },
  { amount: 18000, days: 55, recovery: 52 },
  { amount: 42000, days: 95, recovery: 25 },
  { amount: 9500, days: 28, recovery: 68 },
];

export const AnalyticsCharts = () => {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="recovery" className="w-full">
        <TabsList className="bg-background-secondary">
          <TabsTrigger value="recovery">Recovery Trend</TabsTrigger>
          <TabsTrigger value="dca">DCA Performance</TabsTrigger>
          <TabsTrigger value="distribution">Distribution</TabsTrigger>
          <TabsTrigger value="aging">Aging Analysis</TabsTrigger>
          <TabsTrigger value="risk">Risk Matrix</TabsTrigger>
        </TabsList>

        <TabsContent value="recovery" className="mt-4">
          <div className="glass-card p-6">
            <h3 className="font-semibold mb-4">Recovery Trend Analysis</h3>
            <ResponsiveContainer width="100%" height={400}>
              <AreaChart data={recoveryTrendData}>
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(262, 83%, 58%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(262, 83%, 58%)" stopOpacity={0}/>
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
                  tickFormatter={(value) => `$${(value / 1000000).toFixed(1)}M`}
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
                  dataKey="actual" 
                  stroke="hsl(262, 83%, 58%)" 
                  fill="url(#colorActual)"
                  name="Actual Recovery"
                />
                <Line 
                  type="monotone" 
                  dataKey="target" 
                  stroke="hsl(0, 0%, 50%)" 
                  strokeDasharray="5 5"
                  name="Target"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>

        <TabsContent value="dca" className="mt-4">
          <div className="glass-card p-6">
            <h3 className="font-semibold mb-4">DCA Performance Comparison</h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={dcaPerformanceData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 26%, 20%)" />
                <XAxis 
                  type="number"
                  stroke="hsl(0, 0%, 50%)"
                  tick={{ fill: 'hsl(0, 0%, 70%)' }}
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
                />
                <YAxis 
                  dataKey="name" 
                  type="category"
                  stroke="hsl(0, 0%, 50%)"
                  tick={{ fill: 'hsl(0, 0%, 70%)' }}
                  width={130}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(220, 26%, 12%)', 
                    border: '1px solid hsl(220, 26%, 20%)',
                    borderRadius: '8px'
                  }}
                  formatter={(value: number, name: string) => [
                    name === 'recovery' ? `$${value.toLocaleString()}` : value,
                    name === 'recovery' ? 'Recovery' : 'Cases'
                  ]}
                />
                <Legend />
                <Bar dataKey="recovery" fill="hsl(262, 83%, 58%)" name="Recovery Amount" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>

        <TabsContent value="distribution" className="mt-4">
          <div className="glass-card p-6">
            <h3 className="font-semibold mb-4">Case Status Distribution</h3>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={caseDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={100}
                    outerRadius={160}
                    paddingAngle={3}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {caseDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(220, 26%, 12%)', 
                      border: '1px solid hsl(220, 26%, 20%)',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="aging" className="mt-4">
          <div className="glass-card p-6">
            <h3 className="font-semibold mb-4">Aging Analysis</h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={agingData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 26%, 20%)" />
                <XAxis 
                  dataKey="bucket" 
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
                <Bar dataKey="open" stackId="a" fill="hsl(262, 83%, 58%)" name="Open" />
                <Bar dataKey="inProgress" stackId="a" fill="hsl(38, 92%, 50%)" name="In Progress" />
                <Bar dataKey="resolved" stackId="a" fill="hsl(142, 76%, 36%)" name="Resolved" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>

        <TabsContent value="risk" className="mt-4">
          <div className="glass-card p-6">
            <h3 className="font-semibold mb-4">Risk vs Value Matrix</h3>
            <ResponsiveContainer width="100%" height={400}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 26%, 20%)" />
                <XAxis 
                  dataKey="amount" 
                  name="Amount"
                  stroke="hsl(0, 0%, 50%)"
                  tick={{ fill: 'hsl(0, 0%, 70%)' }}
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
                  label={{ value: 'Outstanding Amount', position: 'bottom', fill: 'hsl(0, 0%, 70%)' }}
                />
                <YAxis 
                  dataKey="days" 
                  name="Days"
                  stroke="hsl(0, 0%, 50%)"
                  tick={{ fill: 'hsl(0, 0%, 70%)' }}
                  label={{ value: 'Days Overdue', angle: -90, position: 'left', fill: 'hsl(0, 0%, 70%)' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(220, 26%, 12%)', 
                    border: '1px solid hsl(220, 26%, 20%)',
                    borderRadius: '8px'
                  }}
                  formatter={(value: number, name: string) => [
                    name === 'Amount' ? `$${value.toLocaleString()}` : 
                    name === 'Days' ? `${value} days` : `${value}%`,
                    name
                  ]}
                />
                <Scatter 
                  name="Cases" 
                  data={riskValueData} 
                  fill="hsl(262, 83%, 58%)"
                />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
