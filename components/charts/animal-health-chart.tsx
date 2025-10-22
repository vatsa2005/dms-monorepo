"use client";

import { useEffect, useState } from "react";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

export function AnimalHealthChart() {
  const [mounted, setMounted] = useState(false);
  const [data, setData] = useState([
    { name: "Healthy", value: 95 },
    { name: "Treatment", value: 3 },
    { name: "Monitoring", value: 2 },
  ]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const COLORS = ["#10b981", "#f59e0b", "#3b82f6"];

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={60}
            outerRadius={80}
            strokeWidth={5}
            label={({ cx, cy }) => (
              <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle">
                <tspan
                  x={cx}
                  y={cy}
                  className="fill-foreground text-3xl font-bold"
                >
                  {data
                    .reduce((acc, item) => acc + item.value, 0)
                    .toLocaleString()}
                </tspan>
                <tspan
                  x={cx}
                  y={(cy || 0) + 24}
                  className="fill-muted-foreground"
                >
                  Animals
                </tspan>
              </text>
            )}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
