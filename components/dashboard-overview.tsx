"use client"

import { motion } from "framer-motion"
import { Milk, Cat, Package, DollarSign, TrendingUp, TrendingDown, AlertTriangle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MilkProductionChart } from "@/components/charts/milk-production-chart"
import { RevenueChart } from "@/components/charts/revenue-chart"
import { AnimalHealthChart } from "@/components/charts/animal-health-chart"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
}

export function DashboardOverview() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard Overview</h2>
        <div className="flex space-x-2">
          <Button>Export Data</Button>
          <Button variant="outline">Filter</Button>
        </div>
      </div>

      <motion.div variants={item} className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Milk Production</CardTitle>
            <Milk className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,284 L</div>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <span className="flex items-center text-emerald-500">
                <TrendingUp className="mr-1 h-3 w-3" />
                +4.3%
              </span>
              <span>from yesterday</span>
            </div>
            <div className="mt-4 h-1 w-full bg-muted overflow-hidden rounded-full">
              <div className="h-full bg-primary" style={{ width: "75%" }}></div>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Animal Health</CardTitle>
            <Cat className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98%</div>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <span className="flex items-center text-emerald-500">
                <TrendingUp className="mr-1 h-3 w-3" />
                +1.2%
              </span>
              <span>from last week</span>
            </div>
            <div className="mt-4 h-1 w-full bg-muted overflow-hidden rounded-full">
              <div className="h-full bg-emerald-500" style={{ width: "98%" }}></div>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inventory Status</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">86%</div>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <span className="flex items-center text-amber-500">
                <AlertTriangle className="mr-1 h-3 w-3" />
                Feed stock low
              </span>
            </div>
            <div className="mt-4 h-1 w-full bg-muted overflow-hidden rounded-full">
              <div className="h-full bg-amber-500" style={{ width: "86%" }}></div>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$12,458</div>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <span className="flex items-center text-red-500">
                <TrendingDown className="mr-1 h-3 w-3" />
                -2.5%
              </span>
              <span>from last month</span>
            </div>
            <div className="mt-4 h-1 w-full bg-muted overflow-hidden rounded-full">
              <div className="h-full bg-blue-500" style={{ width: "65%" }}></div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <motion.div variants={item} className="lg:col-span-2">
          <Card className="overflow-hidden">
            <CardHeader>
              <CardTitle>Milk Production Trends</CardTitle>
              <CardDescription>Daily milk production over the last 7 days</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="h-[300px] p-6">
                <MilkProductionChart />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="overflow-hidden">
            <CardHeader>
              <CardTitle>Animal Health Status</CardTitle>
              <CardDescription>Current health distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <AnimalHealthChart />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div variants={item}>
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>Revenue Analysis</CardTitle>
            <CardDescription>Monthly revenue breakdown</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="h-[300px] p-6">
              <RevenueChart />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={item}>
        <Card>
          <CardHeader>
            <CardTitle>Recent Alerts</CardTitle>
            <CardDescription>System notifications and alerts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  id: 1,
                  title: "Low milk yield detected",
                  description: "Cow #1042 has shown 15% decrease in production",
                  severity: "warning",
                  time: "10 minutes ago",
                },
                {
                  id: 2,
                  title: "Feed inventory low",
                  description: "Hay stock is below 20% threshold",
                  severity: "warning",
                  time: "1 hour ago",
                },
                {
                  id: 3,
                  title: "Health check required",
                  description: "5 animals due for vaccination this week",
                  severity: "info",
                  time: "3 hours ago",
                },
                {
                  id: 4,
                  title: "Milk quality alert",
                  description: "Batch #4872 shows abnormal fat content",
                  severity: "critical",
                  time: "Yesterday",
                },
              ].map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-start space-x-4 p-3 rounded-lg bg-card/50 border border-border"
                >
                  <div
                    className={`rounded-full p-1 ${
                      alert.severity === "critical"
                        ? "bg-red-500/20 text-red-500"
                        : alert.severity === "warning"
                          ? "bg-amber-500/20 text-amber-500"
                          : "bg-blue-500/20 text-blue-500"
                    }`}
                  >
                    <AlertTriangle className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">{alert.title}</h4>
                      <Badge
                        variant={
                          alert.severity === "critical"
                            ? "destructive"
                            : alert.severity === "warning"
                              ? "default"
                              : "secondary"
                        }
                      >
                        {alert.severity}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{alert.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
