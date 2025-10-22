"use client"

import { useEffect, useState } from "react"
import {
  CartesianGrid,
  Legend,
  Line, // Ensure this is imported from 'recharts'
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { ChartTooltip } from "@/components/ui/chart"

export function MilkQualityChart() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const data = [
    { name: "Mon", fat: 3.8, protein: 3.2, lactose: 4.6 },
    { name: "Tue", fat: 3.7, protein: 3.3, lactose: 4.5 },
    { name: "Wed", fat: 3.9, protein: 3.2, lactose: 4.7 },
    { name: "Thu", fat: 3.6, protein: 3.1, lactose: 4.5 },
    { name: "Fri", fat: 3.7, protein: 3.3, lactose: 4.6 },
    { name: "Sat", fat: 3.8, protein: 3.2, lactose: 4.7 },
    { name: "Sun", fat: 3.6, protein: 3.1, lactose: 4.5 },
  ]

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
        <XAxis dataKey="name" />
        <YAxis domain={[3, 5]} />
        <Tooltip content={<ChartTooltip />} />
        <Legend />
        <Line dataKey="fat" name="Fat %" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4 }} />
        <Line type="monotone" dataKey="protein" name="Protein %" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
        <Line type="monotone" dataKey="lactose" name="Lactose %" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  )
}
