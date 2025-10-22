"use client";

import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from "recharts";

export function VaccinationChart() {
  const [mounted, setMounted] = useState(false);
  const [data, setData] = useState([
    { name: "May", scheduled: 12, completed: 0 },
    { name: "Jun", scheduled: 8, completed: 0 },
    { name: "Jul", scheduled: 15, completed: 0 },
    { name: "Aug", scheduled: 5, completed: 0 },
    { name: "Sep", scheduled: 10, completed: 0 },
    { name: "Oct", scheduled: 7, completed: 0 },
    { name: "Nov", scheduled: 9, completed: 0 },
    { name: "Dec", scheduled: 6, completed: 0 },
  ]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div
      style={{
        width: "100%",
        height: "auto",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar
            dataKey="scheduled"
            name="Scheduled"
            fill="#3b82f6"
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey="completed"
            name="Completed"
            fill="#10b981"
            radius={[4, 4, 0, 0]}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={
                  entry.completed === entry.scheduled ? "#22c55e" : "#10b981"
                }
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "10px",
          fontSize: "14px",
          fontWeight: "bold",
        }}
      >
        
      </div>
    </div>
  );
}
