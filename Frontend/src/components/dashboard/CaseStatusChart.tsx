import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface CaseStatusData {
  name: string;
  value: number;
  color: string;
}


export const CaseStatusChart = ({ data }: { data: any[] }) => {
  const totalCases = data?.reduce((sum, item) => sum + item.value, 0) || 0;

  return (
    <div className="glass-card p-6 h-[400px]">
      <div className="mb-4">
        <h3 className="font-display text-lg font-semibold text-foreground">Case Status Distribution</h3>
        <p className="text-sm text-foreground-muted font-body">Current portfolio breakdown</p>
      </div>

      <div className="flex items-center h-[280px]">
        <div className="relative flex-1 h-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(220, 26%, 14%)',
                  border: '1px solid hsl(220, 26%, 20%)',
                  borderRadius: '12px',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                }}
                labelStyle={{ color: 'hsl(0, 0%, 98%)', fontFamily: 'Google Sans' }}
                itemStyle={{ fontFamily: 'Karla' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <p className="text-3xl font-display font-bold text-foreground">{totalCases.toLocaleString()}</p>
              <p className="text-xs text-foreground-muted font-body">Total Cases</p>
            </div>
          </div>
        </div>

        <div className="space-y-3 min-w-[140px]">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-sm text-foreground-secondary font-body">{item.name}</span>
              </div>
              <span className="text-sm font-semibold text-foreground font-body">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
