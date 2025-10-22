"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MilkProductionChart } from "@/components/charts/milk-production-chart";
import { MilkQualityChart } from "@/components/charts/milk-quality-chart";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Plus,
  Filter,
  Download,
  Milk,
  Droplets,
  ThermometerSnowflake,
  FileSpreadsheet,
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

export function MilkProduction() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newDate, setNewDate] = useState("");
  const [newShift, setNewShift] = useState("");
  const [newQty, setNewQty] = useState("");
  const [newTemp, setNewTemp] = useState("");
  const [newFat, setNewFat] = useState("");
  const [newProtein, setNewProtein] = useState("");
  const [newMilkProduction, setNewMilkProduction] = useState({
    date: "",
    milkShift: "",
    quantity: "",
    temperature: "",
    fat: "",
    protein: "",
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isInputFocused =
        document.activeElement &&
        ["INPUT", "TEXTAREA", "SELECT"].includes(
          document.activeElement.tagName
        );

      if (
        !isInputFocused &&
        (event.key === "e" ||
          (event.ctrlKey && event.key.toLowerCase() === "e"))
      ) {
        event.preventDefault();
        const exportButton = document.querySelector(
          "button[data-key='export']"
        );
        if (exportButton) {
          (exportButton as HTMLButtonElement).click();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const [milkRecords, setMilkRecords] = useState([
    {
      id: 1,
      date: "2023-04-16",
      shift: "Morning",
      quantity: "320 L",
      fat: "3.8%",
      protein: "3.2%",
      temperature: "4°C",
      status: "Approved",
    },
    {
      id: 2,
      date: "2023-04-16",
      shift: "Evening",
      quantity: "290 L",
      fat: "3.7%",
      protein: "3.3%",
      temperature: "4°C",
      status: "Approved",
    },
    {
      id: 3,
      date: "2023-04-15",
      shift: "Morning",
      quantity: "315 L",
      fat: "3.9%",
      protein: "3.2%",
      temperature: "4°C",
      status: "Approved",
    },
    {
      id: 4,
      date: "2023-04-15",
      shift: "Evening",
      quantity: "285 L",
      fat: "3.6%",
      protein: "3.1%",
      temperature: "5°C",
      status: "Approved",
    },
    {
      id: 5,
      date: "2023-04-14",
      shift: "Morning",
      quantity: "310 L",
      fat: "3.7%",
      protein: "3.3%",
      temperature: "4°C",
      status: "Approved",
    },
    {
      id: 6,
      date: "2023-04-14",
      shift: "Evening",
      quantity: "280 L",
      fat: "3.8%",
      protein: "3.2%",
      temperature: "4°C",
      status: "Approved",
    },
    {
      id: 7,
      date: "2023-04-13",
      shift: "Morning",
      quantity: "305 L",
      fat: "3.6%",
      protein: "3.1%",
      temperature: "4°C",
      status: "Approved",
    },
  ]);

  const [metaData, setMetaData] = useState({
    totalProduction: "",
    averageFatContent: "",
    averageTemperature: "",
  });

  useEffect(() => {
    async function fetchMilkMetadata() {
      try {
        const result = await fetch(
          "http://localhost:4000/getMilkProductionMetadata"
        );
        const data = await result.json();
        console.log(data);
        setMetaData(data);
      } catch (e) {
        console.error(e);
      }
    }

    async function fetchMilkRecords() {
      try {
        const result = await fetch("http://localhost:4000/getMilkRecords");
        const data = await result.json();
        console.log(data);
        setMilkRecords(
          data.map((val: any) => ({
            id: val?.id,
            date: val?.date,
            shift: val?.shift,
            quantity: val?.quantity_liters,
            protein: val?.protein,
            fat: val?.fat,
            temperature: val?.temperature_in_c,
            status: "Approved",
          }))
        );
      } catch (e) {
        console.error(e);
      }
    }
    fetchMilkMetadata();
    fetchMilkRecords();
  }, []);

  console.log(milkRecords);

  const saveRecord = async () => {
    const result = await fetch("http://localhost:4000/addMilkProduction", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newMilkProduction),
    });
    console.log(result);
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold tracking-tight">Milk Production</h2>
        <div className="flex space-x-2">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Record
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Add Milk Production Record</DialogTitle>
                <DialogDescription>
                  Enter the details for the new milk production record.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Date</Label>
                    <Input
                      id="date"
                      type="date"
                      onChange={(e) => {
                        setNewDate(e.target.value);
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="shift">Shift</Label>
                    <Select
                      onValueChange={(e) => {
                        setNewShift(e);
                      }}
                    >
                      <SelectTrigger id="shift">
                        <SelectValue placeholder="Select shift" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="morning">Morning</SelectItem>
                        <SelectItem value="evening">Evening</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="quantity">Quantity (L)</Label>
                    <Input
                      id="quantity"
                      type="number"
                      onChange={(e) => {
                        setNewQty(e.target.value);
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="temperature">Temperature (°C)</Label>
                    <Input
                      id="temperature"
                      type="number"
                      step="0.1"
                      onChange={(e) => {
                        setNewTemp(e.target.value);
                      }}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fat">Fat (%)</Label>
                    <Input
                      id="fat"
                      type="number"
                      step="0.1"
                      onChange={(e) => {
                        setNewFat(e.target.value);
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="protein">Protein (%)</Label>
                    <Input
                      id="protein"
                      type="number"
                      step="0.1"
                      onChange={(e) => {
                        setNewProtein(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    setIsDialogOpen(false);
                    setNewMilkProduction({
                      date: newDate,
                      milkShift: newShift,
                      quantity: newQty,
                      temperature: newTemp,
                      fat: newFat,
                      protein: newProtein,
                    });
                    saveRecord();
                  }}
                >
                  Save Record
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button
            variant="outline"
            data-key="export"
            onClick={() => {
              window.print();
            }}
          >
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="records">Records</TabsTrigger>
          <TabsTrigger value="quality">Quality Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <motion.div variants={item} className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Production
                </CardTitle>
                <Milk className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {metaData.totalProduction} L
                </div>
                <p className="text-xs text-muted-foreground">Last 7 days</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Average Fat Content
                </CardTitle>
                <Droplets className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {parseInt(metaData.averageFatContent)}%
                </div>
                <p className="text-xs text-muted-foreground">Last 7 days</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Average Temperature
                </CardTitle>
                <ThermometerSnowflake className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {parseInt(metaData.averageTemperature)}°C
                </div>
                <p className="text-xs text-muted-foreground">Last 7 days</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={item}>
            <Card>
              <CardHeader>
                <CardTitle>Production Trends</CardTitle>
                <CardDescription>
                  Daily milk production over the last 7 days
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-[350px] p-6">
                  <MilkProductionChart />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="records">
          <motion.div variants={item}>
            <Card>
              <CardHeader>
                <CardTitle>Production Records</CardTitle>
                <CardDescription>
                  View and manage all milk production records
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Shift</TableHead>
                        <TableHead>Quantity</TableHead>
                        <TableHead>Fat</TableHead>
                        <TableHead>Protein</TableHead>
                        <TableHead>Temperature</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {milkRecords.map((record) => (
                        <TableRow key={record.id}>
                          <TableCell>{record.date}</TableCell>
                          <TableCell>{record.shift}</TableCell>
                          <TableCell>{record.quantity}</TableCell>
                          <TableCell>{record.fat}</TableCell>
                          <TableCell>{record.protein}</TableCell>
                          <TableCell>{record.temperature}</TableCell>
                          <TableCell>
                            <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                              {record.status}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" size="sm">
                  Previous
                </Button>
                <Button variant="outline" size="sm">
                  Next
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="quality">
          <motion.div variants={item}>
            <Card>
              <CardHeader>
                <CardTitle>Milk Quality Analysis</CardTitle>
                <CardDescription>
                  Composition and quality metrics over time
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-[350px] p-6">
                  <MilkQualityChart />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={item} className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Quality Reports</CardTitle>
                <CardDescription>
                  Download detailed quality analysis reports
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      id: 1,
                      title: "Weekly Quality Report",
                      date: "April 10-16, 2023",
                      type: "PDF",
                    },
                    {
                      id: 2,
                      title: "Monthly Quality Summary",
                      date: "March 2023",
                      type: "Excel",
                    },
                    {
                      id: 3,
                      title: "Quality Trends Analysis",
                      date: "Q1 2023",
                      type: "PDF",
                    },
                  ].map((report) => (
                    <div
                      key={report.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="p-2 bg-primary/10 rounded-full">
                          <FileSpreadsheet className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">{report.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {report.date}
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
