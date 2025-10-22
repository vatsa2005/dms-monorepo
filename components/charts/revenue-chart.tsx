"use client";

import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"; // Corrected import for Recharts
import { ChartTooltip } from "@/components/ui/chart"; // Ensure this component is correctly implemented or replace it with a default Tooltip

export function RevenueChart() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const data = [
    { name: "Jan", revenue: 18500, expenses: 12000, profit: 6500 },
    { name: "Feb", revenue: 19200, expenses: 12500, profit: 6700 },
    { name: "Mar", revenue: 21000, expenses: 13000, profit: 8000 },
    { name: "Apr", revenue: 24685, expenses: 15246, profit: 9439 },
    { name: "May", revenue: 0, expenses: 0, profit: 0 },
    { name: "Jun", revenue: 0, expenses: 0, profit: 0 },
  ];

  return (
    <ResponsiveContainer width="100%" height={400}>
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip content={<ChartTooltip />} />{" "}
        {/* Ensure ChartTooltip is functional */}
        <Legend />
        <Area
          type="monotone"
          dataKey="revenue"
          name="Revenue ($)"
          stroke="#3b82f6"
          fill="#3b82f6"
          fillOpacity={0.2}
          strokeWidth={2}
        />
        <Area
          type="monotone"
          dataKey="expenses"
          name="Expenses ($)"
          stroke="#ef4444"
          fill="#ef4444"
          fillOpacity={0.2}
          strokeWidth={2}
        />
        <Area
          type="monotone"
          dataKey="profit"
          name="Profit ($)"
          stroke="#10b981"
          fill="#10b981"
          fillOpacity={0.2}
          strokeWidth={2}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
