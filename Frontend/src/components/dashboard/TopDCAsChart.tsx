import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DCAPerformanceData {
  name: string;
  amount: number;
  performance: number;
}


const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 0,
  }).format(value);
};

const getBarColor = (performance: number) => {
  if (performance >= 95) return 'hsl(142, 76%, 36%)';
  if (performance >= 90) return 'hsl(262, 83%, 58%)';
  if (performance >= 85) return 'hsl(198, 93%, 60%)';
  return 'hsl(38, 92%, 50%)';
};

export const TopDCAsChart = ({ data }: { data: any[] }) => {

  return (
    <div className="glass-card p-6 h-[400px]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-display text-lg font-semibold text-foreground">Top Performing DCAs</h3>
          <p className="text-sm text-foreground-muted font-body">Recovery amount this month</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 26%, 20%)" horizontal={false} />
          <XAxis
            type="number"
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'hsl(0, 0%, 50%)', fontSize: 12, fontFamily: 'Karla' }}
            tickFormatter={formatCurrency}
          />
          <YAxis
            type="category"
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'hsl(0, 0%, 70%)', fontSize: 12, fontFamily: 'Karla' }}
            width={110}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(220, 26%, 14%)',
              border: '1px solid hsl(220, 26%, 20%)',
              borderRadius: '12px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            }}
            labelStyle={{ color: 'hsl(0, 0%, 98%)', fontFamily: 'Google Sans', fontWeight: 600 }}
            itemStyle={{ fontFamily: 'Karla' }}
            formatter={(value: number, name: string, props: { payload: { performance: number } }) => [
              `${formatCurrency(value)} (${props.payload.performance}% performance)`,
              ''
            ]}
          />
          <Bar dataKey="amount" radius={[0, 6, 6, 0]} barSize={24}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getBarColor(entry.performance)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
