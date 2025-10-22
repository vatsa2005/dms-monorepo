import type React from "react"

export const Cell = () => <div />
export const Legend = () => <div />
export const Pie = () => <div />
export const PieChart = () => <div />
export const ResponsiveContainer = ({ children }: { children: React.ReactNode }) => <div>{children}</div>
export const Tooltip = () => <div />
export const Area = () => <div />
export const AreaChart = () => <div />
export const CartesianGrid = () => <div />
export const XAxis = () => <div />
export const YAxis = () => <div />
export const Bar = () => <div />
export const BarChart = () => <div />
export const Line = () => <div />
export const LineChart = () => <div />

export function ChartTooltip() {
  return <div className="rounded-md border bg-card p-2 text-sm shadow-sm">Tooltip</div>
}
