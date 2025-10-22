"use client";

import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RevenueChart } from "@/components/charts/revenue-chart";
import { MilkProductionChart } from "@/components/charts/milk-production-chart";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import {
  BarChart3,
  Download,
  FileSpreadsheet,
  FileText,
  Filter,
  Printer,
} from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export function Reports() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold tracking-tight">
          Reports & Analytics
        </h2>
        <div className="flex space-x-2">
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button variant="outline">
            <Printer className="mr-2 h-4 w-4" />
            Print
          </Button>
        </div>
      </div>

      <motion.div
        variants={item}
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$24,685</div>
            <p className="text-xs text-muted-foreground">For current month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Milk Production
            </CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8,542 L</div>
            <p className="text-xs text-muted-foreground">For current month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expenses</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$15,246</div>
            <p className="text-xs text-muted-foreground">For current month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$9,439</div>
            <p className="text-xs text-muted-foreground">For current month</p>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={item} className="flex space-x-4">
        <div className="w-full md:w-1/3">
          <Select defaultValue="april2023">
            <SelectTrigger>
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="april2023">April 2023</SelectItem>
              <SelectItem value="march2023">March 2023</SelectItem>
              <SelectItem value="february2023">February 2023</SelectItem>
              <SelectItem value="january2023">January 2023</SelectItem>
              <SelectItem value="q12023">Q1 2023</SelectItem>
              <SelectItem value="2022">Year 2022</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" />
          Filter
        </Button>
      </motion.div>

      <Tabs defaultValue="financial" className="space-y-4">
        <TabsList>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="production">Production</TabsTrigger>
          <TabsTrigger value="expenses">Expenses</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="financial" className="space-y-4">
          <motion.div variants={item}>
            <Card>
              <CardHeader>
                <CardTitle>Revenue Analysis</CardTitle>
                <CardDescription>Monthly revenue breakdown</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-[350px] p-6">
                  <RevenueChart />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={item}>
            <Card>
              <CardHeader>
                <CardTitle>Financial Summary</CardTitle>
                <CardDescription>
                  Key financial metrics for the current period
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { label: "Milk Sales", value: "$21,450", change: "+5.2%" },
                    {
                      label: "Other Revenue",
                      value: "$3,235",
                      change: "+2.1%",
                    },
                    {
                      label: "Feed Expenses",
                      value: "$8,320",
                      change: "+3.5%",
                    },
                    {
                      label: "Veterinary Expenses",
                      value: "$2,150",
                      change: "-1.2%",
                    },
                    {
                      label: "Utilities & Maintenance",
                      value: "$4,776",
                      change: "+2.8%",
                    },
                    { label: "Net Profit", value: "$9,439", change: "+6.4%" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between border-b border-border pb-2"
                    >
                      <span className="font-medium">{item.label}</span>
                      <div className="flex items-center space-x-2">
                        <span>{item.value}</span>
                        <span
                          className={`text-xs ${
                            item.change.startsWith("+")
                              ? "text-emerald-500"
                              : "text-red-500"
                          }`}
                        >
                          {item.change}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="production" className="space-y-4">
          <motion.div variants={item}>
            <Card>
              <CardHeader>
                <CardTitle>Milk Production Trends</CardTitle>
                <CardDescription>
                  Daily milk production over time
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-[350px] p-6">
                  <MilkProductionChart />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={item}>
            <Card>
              <CardHeader>
                <CardTitle>Production Metrics</CardTitle>
                <CardDescription>
                  Key production statistics for the current period
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      label: "Total Production",
                      value: "8,542 L",
                      change: "+3.2%",
                    },
                    {
                      label: "Average Daily Production",
                      value: "285 L",
                      change: "+2.8%",
                    },
                    {
                      label: "Production per Animal",
                      value: "28.5 L",
                      change: "+4.1%",
                    },
                    { label: "Fat Content", value: "3.7%", change: "+0.2%" },
                    {
                      label: "Protein Content",
                      value: "3.2%",
                      change: "+0.1%",
                    },
                    { label: "Rejected Milk", value: "45 L", change: "-15.2%" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between border-b border-border pb-2"
                    >
                      <span className="font-medium">{item.label}</span>
                      <div className="flex items-center space-x-2">
                        <span>{item.value}</span>
                        <span
                          className={`text-xs ${
                            item.label === "Rejected Milk"
                              ? item.change.startsWith("-")
                                ? "text-emerald-500"
                                : "text-red-500"
                              : item.change.startsWith("+")
                              ? "text-emerald-500"
                              : "text-red-500"
                          }`}
                        >
                          {item.change}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="expenses" className="space-y-4">
          <motion.div variants={item}>
            <Card>
              <CardHeader>
                <CardTitle>Expense Breakdown</CardTitle>
                <CardDescription>Monthly expenses by category</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-[350px] p-6">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[{ name: "Feed", value: 8320 }, { name: "Veterinary", value: 2150 }, { name: "Utilities", value: 1845 }, { name: "Maintenance", value: 2931 }]}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={item}>
            <Card>
              <CardHeader>
                <CardTitle>Expense Details</CardTitle>
                <CardDescription>
                  Detailed breakdown of expenses for the current period
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { label: "Feed", value: "$8,320", percentage: "54.6%" },
                    {
                      label: "Veterinary Services",
                      value: "$2,150",
                      percentage: "14.1%",
                    },
                    {
                      label: "Utilities",
                      value: "$1,845",
                      percentage: "12.1%",
                    },
                    {
                      label: "Maintenance",
                      value: "$2,931",
                      percentage: "19.2%",
                    },
                  ].map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{item.label}</span>
                        <div className="flex items-center space-x-2">
                          <span>{item.value}</span>
                          <span className="text-xs text-muted-foreground">
                            {item.percentage}
                          </span>
                        </div>
                      </div>
                      <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary"
                          style={{ width: item.percentage }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="documents" className="space-y-4">
          <motion.div variants={item}>
            <Card>
              <CardHeader>
                <CardTitle>Report Documents</CardTitle>
                <CardDescription>
                  Access and download report documents
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      id: 1,
                      title: "Monthly Financial Report",
                      date: "April 2023",
                      type: "PDF",
                      icon: FileText,
                    },
                    {
                      id: 2,
                      title: "Production Statistics",
                      date: "April 2023",
                      type: "Excel",
                      icon: FileSpreadsheet,
                    },
                    {
                      id: 3,
                      title: "Expense Analysis",
                      date: "April 2023",
                      type: "PDF",
                      icon: FileText,
                    },
                    {
                      id: 4,
                      title: "Quarterly Financial Summary",
                      date: "Q1 2023",
                      type: "PDF",
                      icon: FileText,
                    },
                    {
                      id: 5,
                      title: "Annual Report",
                      date: "2022",
                      type: "PDF",
                      icon: FileText,
                    },
                    {
                      id: 6,
                      title: "Tax Documents",
                      date: "2022",
                      type: "Excel",
                      icon: FileSpreadsheet,
                    },
                  ].map((document) => (
                    <div
                      key={document.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="p-2 bg-primary/10 rounded-full">
                          <document.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">{document.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {document.date} • {document.type}
                          </p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
