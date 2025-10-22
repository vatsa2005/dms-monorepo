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

export function FeedUsageChart() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const data = [
    { name: "Mon", hay: 250, grain: 120, silage: 280 },
    { name: "Tue", hay: 245, grain: 115, silage: 275 },
    { name: "Wed", hay: 260, grain: 125, silage: 290 },
    { name: "Thu", hay: 240, grain: 110, silage: 270 },
    { name: "Fri", hay: 255, grain: 120, silage: 285 },
    { name: "Sat", hay: 250, grain: 115, silage: 280 },
    { name: "Sun", hay: 245, grain: 110, silage: 275 },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      {/* Adjusted height for better rendering */}
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip /> {/* Using default Tooltip from Recharts */}
        <Legend />
        <Area
          type="monotone"
          dataKey="hay"
          name="Hay (kg)"
          stroke="#f59e0b"
          fill="#f59e0b"
          fillOpacity={0.2}
          strokeWidth={2}
        />
        <Area
          type="monotone"
          dataKey="grain"
          name="Grain (kg)"
          stroke="#3b82f6"
          fill="#3b82f6"
          fillOpacity={0.2}
          strokeWidth={2}
        />
        <Area
          type="monotone"
          dataKey="silage"
          name="Silage (kg)"
          stroke="#10b981"
          fill="#10b981"
          fillOpacity={0.2}
          strokeWidth={2}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
