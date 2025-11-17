"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { useTheme } from "@/contexts/ThemeContext";

const chartData = [
  { name: "Week 1", votes: 1200, weight: 45000 },
  { name: "Week 2", votes: 1900, weight: 52000 },
  { name: "Week 3", votes: 3000, weight: 61000 },
  { name: "Week 4", votes: 2780, weight: 58000 },
  { name: "Week 5", votes: 3890, weight: 72000 },
  { name: "Week 6", votes: 4390, weight: 78000 },
  { name: "Week 7", votes: 3490, weight: 65000 },
];

const chartConfig = {
  votes: {
    label: "Votes",
    color: "hsl(217, 91%, 60%)", // Base blue
  },
  weight: {
    label: "Vote Weight (veAERO)",
    color: "hsl(217, 91%, 60%)", // Base blue
  },
};

export function StatsChart() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const gridColor = isDark ? "#334155" : "#cbd5e1";
  const axisColor = isDark ? "#94a3b8" : "#475569";

  return (
    <div className="rounded-[22px] w-full bg-white/90 dark:bg-slate-900/90 shadow-lg dark:shadow-xl dark:shadow-blue-900/20">
      <div className="w-full h-[400px] p-6">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Voting Activity Trend</h3>
        <ChartContainer config={chartConfig} className="h-full w-full">
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis 
              dataKey="name" 
              stroke={axisColor}
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke={axisColor}
              style={{ fontSize: '12px' }}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line 
              type="monotone" 
              dataKey="votes" 
              stroke="hsl(217, 91%, 60%)" 
              strokeWidth={2}
              dot={{ fill: "hsl(217, 91%, 60%)", r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="weight" 
              stroke="hsl(217, 91%, 60%)" 
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: "hsl(217, 91%, 60%)", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ChartContainer>
      </div>
    </div>
  );
}
