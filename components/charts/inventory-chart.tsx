"use client";

import { useEffect, useState } from "react";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts"; // Corrected import for Recharts

export function InventoryChart() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const data = [
    { name: "Feed", value: 45 },
    { name: "Medicine", value: 15 },
    { name: "Equipment", value: 25 },
    { name: "Supplies", value: 15 },
  ];

  const COLORS = ["#3b82f6", "#f59e0b", "#10b981", "#8b5cf6"];

  return (
    <ResponsiveContainer width="100%" height={300}>
      {/* Adjusted height for better rendering */}
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={2}
          dataKey="value"
          label={({ name, percent }) =>
            `${name} ${(percent * 100).toFixed(0)}%`
          }
          labelLine={false}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip /> {/* Using default Tooltip from Recharts */}
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
