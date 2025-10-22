"use client"

import { useEffect, useState } from "react"
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { ChartTooltip } from "@/components/ui/chart"

export function MilkProductionChart() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const data = [
    { name: "Mon", morning: 180, evening: 140 },
    { name: "Tue", morning: 175, evening: 145 },
    { name: "Wed", morning: 185, evening: 135 },
    { name: "Thu", morning: 170, evening: 150 },
    { name: "Fri", morning: 180, evening: 140 },
    { name: "Sat", morning: 190, evening: 130 },
    { name: "Sun", morning: 185, evening: 135 },
  ]

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <ResponsiveContainer>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip content={<ChartTooltip />} />
        <Legend />
        <Bar dataKey="morning" name="Morning (L)" fill="#3b82f6" radius={[4, 4, 0, 0]} />
        <Bar dataKey="evening" name="Evening (L)" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
      </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
