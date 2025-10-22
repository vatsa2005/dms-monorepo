"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { InventoryChart } from "@/components/charts/inventory-chart";
import { FeedUsageChart } from "@/components/charts/feed-usage-chart";
import {
  Package,
  Wheat,
  Leaf,
  AlertTriangle,
  Plus,
  Filter,
  Download,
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

export function Inventory() {
  const [inventoryItems, setInventoryItems] = useState([
    {
      id: 1,
      name: "Hay",
      category: "Feed",
      quantity: "2,500 kg",
      unit: "kg",
      status: "Low",
      lastUpdated: "2023-04-15",
    },
    {
      id: 2,
      name: "Grain Mix",
      category: "Feed",
      quantity: "1,800 kg",
      unit: "kg",
      status: "Adequate",
      lastUpdated: "2023-04-14",
    },
    {
      id: 3,
      name: "Silage",
      category: "Feed",
      quantity: "5,200 kg",
      unit: "kg",
      status: "Adequate",
      lastUpdated: "2023-04-16",
    },
    {
      id: 4,
      name: "Milk Containers",
      category: "Equipment",
      quantity: "120",
      unit: "units",
      status: "Adequate",
      lastUpdated: "2023-04-10",
    },
    {
      id: 5,
      name: "Antibiotics",
      category: "Medicine",
      quantity: "45",
      unit: "vials",
      status: "Low",
      lastUpdated: "2023-04-12",
    },
    {
      id: 6,
      name: "Teat Dip",
      category: "Supplies",
      quantity: "30",
      unit: "liters",
      status: "Adequate",
      lastUpdated: "2023-04-13",
    },
  ]);

  const [filter, setFilter] = useState("");
  const addItemButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key.toLowerCase() === "b") {
        addItemButtonRef.current?.click();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, []);

  const addItem = () => {
    const newItem = {
      id: Date.now(), // Use a timestamp for unique and deterministic keys
      name: `New Item ${inventoryItems.length + 1}`,
      category: "Category",
      quantity: "0",
      unit: "units",
      status: "Adequate",
      lastUpdated: new Date().toISOString().split("T")[0],
    };
    setInventoryItems((prevItems) => [...prevItems, newItem]);
  };

  const applyFilter = () => {
    const keyword = prompt("Enter filter keyword:");
    if (keyword !== null) {
      setFilter(keyword.trim());
    }
  };

  const exportData = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      ["ID,Name,Category,Quantity,Unit,Status,Last Updated"]
        .concat(
          inventoryItems.map(
            (item) =>
              `${item.id},${item.name},${item.category},${item.quantity},${item.unit},${item.status},${item.lastUpdated}`
          )
        )
        .join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "inventory_data.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredItems = inventoryItems.filter((item) =>
    item.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold tracking-tight">
          Inventory Management
        </h2>
        <div className="flex space-x-2">
          <Button ref={addItemButtonRef} onClick={addItem}>
            <Plus className="mr-2 h-4 w-4" />
            Add Item
          </Button>
          <Button variant="outline" onClick={applyFilter}>
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline" onClick={exportData}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <motion.div variants={item} className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">48</div>
            <p className="text-xs text-muted-foreground">6 categories</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Feed Stock</CardTitle>
            <Wheat className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">9,500 kg</div>
            <p className="text-xs text-muted-foreground">3 types</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Supplies</CardTitle>
            <Leaf className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">86%</div>
            <p className="text-xs text-muted-foreground">Stock level</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Low Stock Items
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">Need reordering</p>
          </CardContent>
        </Card>
      </motion.div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="items">Items</TabsTrigger>
          <TabsTrigger value="feed">Feed Management</TabsTrigger>
          <TabsTrigger value="orders">Purchase Orders</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <motion.div variants={item} className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Inventory Status</CardTitle>
                <CardDescription>
                  Current stock levels by category
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <InventoryChart />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Feed Usage Trends</CardTitle>
                <CardDescription>
                  Daily feed consumption over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <FeedUsageChart />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={item}>
            <Card>
              <CardHeader>
                <CardTitle>Low Stock Alerts</CardTitle>
                <CardDescription>
                  Items that need to be reordered soon
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {inventoryItems
                    .filter((item) => item.status === "Low")
                    .map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start space-x-4 p-3 rounded-lg bg-card/50 border border-border"
                      >
                        <div className="rounded-full p-1 bg-amber-500/20 text-amber-500">
                          <AlertTriangle className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">{item.name}</h4>
                            <Badge variant="secondary">{item.category}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Current quantity: {item.quantity}
                          </p>
                          <div className="flex justify-between mt-2">
                            <p className="text-xs text-muted-foreground">
                              Last updated: {item.lastUpdated}
                            </p>
                            <Button
                              key={`reorder-${item.id}`}
                              size="sm"
                              variant="outline"
                            >
                              Reorder
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="items">
          <motion.div variants={item}>
            <Card>
              <CardHeader>
                <CardTitle>Inventory Items</CardTitle>
                <CardDescription>
                  Complete list of all inventory items
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Quantity</TableHead>
                        <TableHead>Unit</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Last Updated</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredItems.map((item) => (
                        <TableRow key={`record-${item.id}`}>
                          <TableCell className="font-medium">
                            {item.name}
                          </TableCell>
                          <TableCell>{item.category}</TableCell>
                          <TableCell>{item.quantity}</TableCell>
                          <TableCell>{item.unit}</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                item.status === "Low"
                                  ? "destructive"
                                  : "outline"
                              }
                            >
                              {item.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{item.lastUpdated}</TableCell>
                          <TableCell>
                            <Button
                              key={`edit-${item.id}`}
                              size="sm"
                              variant="ghost"
                            >
                              Edit
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button key="previous-page" variant="outline" size="sm">
                  Previous
                </Button>
                <Button key="next-page" variant="outline" size="sm">
                  Next
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="feed">
          <motion.div variants={item}>
            <Card>
              <CardHeader>
                <CardTitle>Feed Inventory</CardTitle>
                <CardDescription>
                  Current feed stock levels and consumption
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {[
                    {
                      id: 1,
                      name: "Hay",
                      total: 5000,
                      current: 2500,
                      unit: "kg",
                      daily: 250,
                    },
                    {
                      id: 2,
                      name: "Grain Mix",
                      total: 3000,
                      current: 1800,
                      unit: "kg",
                      daily: 120,
                    },
                    {
                      id: 3,
                      name: "Silage",
                      total: 8000,
                      current: 5200,
                      unit: "kg",
                      daily: 280,
                    },
                  ].map((feed) => (
                    <div key={feed.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{feed.name}</h4>
                        <span className="text-sm text-muted-foreground">
                          {feed.current} / {feed.total} {feed.unit}
                        </span>
                      </div>
                      <Progress
                        value={(feed.current / feed.total) * 100}
                        className="h-2"
                      />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>
                          Daily usage: ~{feed.daily} {feed.unit}
                        </span>
                        <span>
                          Days remaining:{" "}
                          {Math.floor(feed.current / feed.daily)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button key="manage-feed-orders" className="w-full">
                  Manage Feed Orders
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="orders">
          <motion.div variants={item}>
            <Card>
              <CardHeader>
                <CardTitle>Purchase Orders</CardTitle>
                <CardDescription>
                  Recent and pending purchase orders
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Order ID</TableHead>
                        <TableHead>Items</TableHead>
                        <TableHead>Supplier</TableHead>
                        <TableHead>Order Date</TableHead>
                        <TableHead>Expected Delivery</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Total</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        {
                          id: "PO-2023-042",
                          items: "Hay, Grain Mix",
                          supplier: "Farm Supplies Co.",
                          orderDate: "2023-04-10",
                          delivery: "2023-04-18",
                          status: "In Transit",
                          total: "$2,450",
                        },
                        {
                          id: "PO-2023-041",
                          items: "Antibiotics, Vaccines",
                          supplier: "VetMed Inc.",
                          orderDate: "2023-04-08",
                          delivery: "2023-04-15",
                          status: "Delivered",
                          total: "$1,200",
                        },
                        {
                          id: "PO-2023-040",
                          items: "Milk Containers",
                          supplier: "Dairy Equipment Ltd.",
                          orderDate: "2023-04-05",
                          delivery: "2023-04-12",
                          status: "Delivered",
                          total: "$850",
                        },
                        {
                          id: "PO-2023-039",
                          items: "Silage, Hay",
                          supplier: "Farm Supplies Co.",
                          orderDate: "2023-03-28",
                          delivery: "2023-04-05",
                          status: "Delivered",
                          total: "$3,200",
                        },
                      ].map((order) => (
                        <TableRow key={order.id}>
                          <TableCell className="font-medium">
                            {order.id}
                          </TableCell>
                          <TableCell>{order.items}</TableCell>
                          <TableCell>{order.supplier}</TableCell>
                          <TableCell>{order.orderDate}</TableCell>
                          <TableCell>{order.delivery}</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                order.status === "In Transit"
                                  ? "secondary"
                                  : order.status === "Delivered"
                                  ? "outline"
                                  : "default"
                              }
                            >
                              {order.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{order.total}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button key="previous-page" variant="outline" size="sm">
                  Previous
                </Button>
                <Button key="next-page" variant="outline" size="sm">
                  Next
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
