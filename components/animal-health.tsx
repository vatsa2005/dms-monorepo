"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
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
import { AnimalHealthChart } from "@/components/charts/animal-health-chart";
import { VaccinationChart } from "@/components/charts/vaccination-chart";
import {
  Cat,
  Calendar,
  Stethoscope,
  Pill,
  AlertTriangle,
  Plus,
  Filter,
  Download,
} from "lucide-react";
import Dashboard from "@/components/dashboard"; // Ensure the correct path to the Dashboard component
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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

export function AnimalHealth() {
  const [showAlert, setShowAlert] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newAnimal, setNewAnimal] = useState({
    id: "",
    type: "",
    breed: "",
    age: "",
    status: "Healthy",
    lastCheckup: "",
    nextVaccination: "",
  });

  const [animals, setAnimals] = useState<
    {
      id: string;
      type: string;
      breed: string;
      age: string;
      status: string;
      lastCheckup: string;
      nextVaccination: string;
    }[]
  >([]); // Ensure animals is always an array

  const [filterQuery, setFilterQuery] = useState("");
  const [animalMetadata, setAnimalMetadata] = useState<any>();

  const handleFilter = (query: string) => {
    setFilterQuery(query.toLowerCase());
  };

  const filteredAnimals = Array.isArray(animals)
    ? animals.filter(
        (animal) =>
          animal.id?.toLowerCase().includes(filterQuery) ||
          animal.type?.toLowerCase().includes(filterQuery) ||
          animal.breed?.toLowerCase().includes(filterQuery)
      )
    : []; // Fallback to an empty array if animals is not an array

  const treatments = [
    {
      id: 1,
      animalId: "C1044",
      date: "2023-04-14",
      condition: "Mastitis",
      treatment: "Antibiotics",
      vet: "Dr. Smith",
      notes: "Mild case, follow up in 3 days",
    },
    {
      id: 2,
      animalId: "C1046",
      date: "2023-04-15",
      condition: "Lameness",
      treatment: "Anti-inflammatory",
      vet: "Dr. Johnson",
      notes: "Monitor mobility",
    },
    {
      id: 3,
      animalId: "C1043",
      date: "2023-04-02",
      condition: "Respiratory",
      treatment: "Antibiotics",
      vet: "Dr. Smith",
      notes: "Fully recovered",
    },
    {
      id: 4,
      animalId: "C1045",
      date: "2023-03-28",
      condition: "Digestive",
      treatment: "Probiotics",
      vet: "Dr. Wilson",
      notes: "Dietary adjustment recommended",
    },
  ];

  const filteredTreatments = treatments.filter(
    (treatment) =>
      treatment.animalId.toLowerCase().includes(filterQuery) ||
      treatment.condition.toLowerCase().includes(filterQuery) ||
      treatment.treatment.toLowerCase().includes(filterQuery) ||
      treatment.vet.toLowerCase().includes(filterQuery)
  );

  const filteredVaccinations = [
    {
      id: 1,
      animalId: "C1042",
      type: "FMD Vaccine",
      dueDate: "2023-07-15",
      status: "Scheduled",
      by: "Pending",
    },
    {
      id: 2,
      animalId: "C1043",
      type: "BRD Vaccine",
      dueDate: "2023-07-20",
      status: "Scheduled",
      by: "Pending",
    },
    {
      id: 3,
      animalId: "C1044",
      type: "FMD Vaccine",
      dueDate: "2023-06-30",
      status: "Scheduled",
      by: "Pending",
    },
    {
      id: 4,
      animalId: "C1045",
      type: "BRD Vaccine",
      dueDate: "2023-07-10",
      status: "Scheduled",
      by: "Pending",
    },
    {
      id: 5,
      animalId: "C1042",
      type: "BRD Vaccine",
      dueDate: "2023-01-15",
      status: "Completed",
      by: "Dr. Smith",
    },
    {
      id: 6,
      animalId: "C1043",
      type: "FMD Vaccine",
      dueDate: "2023-01-20",
      status: "Completed",
      by: "Dr. Johnson",
    },
  ].filter(
    (vaccination) =>
      vaccination.animalId.toLowerCase().includes(filterQuery) ||
      vaccination.type.toLowerCase().includes(filterQuery) ||
      vaccination.status.toLowerCase().includes(filterQuery) ||
      vaccination.by.toLowerCase().includes(filterQuery)
  );

  useEffect(() => {
    const fetchAnimalMetadata = async () => {
      try {
        const response = await fetch("http://localhost:4000/animalMetadata");
        const data = await response.json();
        setAnimalMetadata(data.data);
        console.log(data.data);
      } catch (e) {
        console.error(e);
      }
    };
    const fetchAnimals = async () => {
      try {
        const response = await fetch("http://localhost:4000/getAnimals");
        const data = await response.json();
        console.log(data?.data);
        const today = new Date();
        setAnimals(
          data?.data?.map((val: any) => ({
            id: val.id,
            type: "Cow",
            breed: val.breed,
            age: Math.floor(
              (today.getTime() - new Date(val.dob).getTime()) /
                (1000 * 60 * 60 * 24 * 365)
            ), // Calculate age in years
            status: val.health_status,
            lastCheckup: val.last_checkup_date.split("T")[0],
            nextVaccination: val.next_vaccination.split("T")[0],
          }))
        );
      } catch (error) {
        console.error("Error fetching animals:", error);
      }
    };

    fetchAnimalMetadata();
    fetchAnimals();
  }, []);

  console.log("Animals:", animals);

  const handleAddRecord = () => {
    setIsModalOpen(true);
  };

  const handleSaveRecord = async () => {
    setAnimals((prevAnimals) => [
      ...(Array.isArray(prevAnimals) ? prevAnimals : []),
      newAnimal,
    ]); // Ensure animals is an array
    const result = await fetch("http://localhost:4000/addAnimals", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newAnimal),
    });
    console.log(result);
    setIsModalOpen(false);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
    setNewAnimal({
      id: "",
      type: "",
      breed: "",
      age: "",
      status: "Healthy",
      lastCheckup: "",
      nextVaccination: "",
    }); // Reset the form
  };

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setNewAnimal({ ...newAnimal, [name]: value });
  };

  return (
    <>
      {showAlert && (
        <div className="fixed top-4 right-4 p-4 bg-green-100 border border-green-300 rounded shadow">
          <p className="text-green-700">Record added successfully!</p>
        </div>
      )}
      {isModalOpen && (
        <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-90 flex items-center justify-center z-50">
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg w-full max-w-lg">
            <h2 className="text-xl font-semibold mb-6 text-white">
              Add New Animal
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label
                  htmlFor="id"
                  className="text-sm font-medium text-gray-300"
                >
                  ID
                </Label>
                <Input
                  type="text"
                  id="id"
                  name="id"
                  value={newAnimal.id}
                  onChange={handleInputChange}
                  className="mt-1 bg-gray-700 text-white border-gray-600 focus:border-primary focus:ring-primary"
                />
              </div>
              <div>
                <Label
                  htmlFor="type"
                  className="text-sm font-medium text-gray-300"
                >
                  Type
                </Label>
                <Input
                  type="text"
                  id="type"
                  name="type"
                  value={newAnimal.type}
                  onChange={handleInputChange}
                  className="mt-1 bg-gray-700 text-white border-gray-600 focus:border-primary focus:ring-primary"
                />
              </div>
              <div>
                <Label
                  htmlFor="breed"
                  className="text-sm font-medium text-gray-300"
                >
                  Breed
                </Label>
                <Input
                  type="text"
                  id="breed"
                  name="breed"
                  value={newAnimal.breed}
                  onChange={handleInputChange}
                  className="mt-1 bg-gray-700 text-white border-gray-600 focus:border-primary focus:ring-primary"
                />
              </div>
              <div>
                <Label
                  htmlFor="age"
                  className="text-sm font-medium text-gray-300"
                >
                  Age
                </Label>
                <Input
                  type="text"
                  id="age"
                  name="age"
                  value={newAnimal.age}
                  onChange={handleInputChange}
                  className="mt-1 bg-gray-700 text-white border-gray-600 focus:border-primary focus:ring-primary"
                />
              </div>
              <div>
                <Label
                  htmlFor="lastCheckup"
                  className="text-sm font-medium text-gray-300"
                >
                  Last Checkup
                </Label>
                <Input
                  type="date"
                  id="lastCheckup"
                  name="lastCheckup"
                  value={newAnimal.lastCheckup}
                  onChange={handleInputChange}
                  className="mt-1 bg-gray-700 text-white border-gray-600 focus:border-primary focus:ring-primary"
                />
              </div>
              <div>
                <Label
                  htmlFor="nextVaccination"
                  className="text-sm font-medium text-gray-300"
                >
                  Next Vaccination
                </Label>
                <Input
                  type="date"
                  id="nextVaccination"
                  name="nextVaccination"
                  value={newAnimal.nextVaccination}
                  onChange={handleInputChange}
                  className="mt-1 bg-gray-700 text-white border-gray-600 focus:border-primary focus:ring-primary"
                />
              </div>
              <div className="md:col-span-2">
                <Label
                  htmlFor="status"
                  className="text-sm font-medium text-gray-300"
                >
                  Status
                </Label>
                <Select
                  onValueChange={(value) =>
                    handleInputChange({ target: { name: "status", value } })
                  }
                >
                  <SelectTrigger className="mt-1 w-full bg-gray-700 text-white border-gray-600 focus:border-primary focus:ring-primary">
                    <SelectValue
                      placeholder="Select status"
                      defaultValue={newAnimal.status}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Healthy">Healthy</SelectItem>
                    <SelectItem value="Treatment">Treatment</SelectItem>
                    <SelectItem value="Monitoring">Monitoring</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex justify-end mt-6">
              <Button
                variant="ghost"
                onClick={() => setIsModalOpen(false)}
                className="mr-3 text-gray-400 hover:text-white"
              >
                Cancel
              </Button>
              <Button
                className="bg-primary text-white hover:bg-primary-dark"
                onClick={handleSaveRecord}
              >
                Save
              </Button>
            </div>
          </div>
        </div>
      )}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-6"
      >
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold tracking-tight">Animal Health</h2>
          <div className="flex space-x-2">
            <Button data-key="add-record" onClick={handleAddRecord}>
              <Plus className="mr-2 h-4 w-4" />
              Add Record
            </Button>
            <Button
              data-key="filter"
              variant="outline"
              onClick={() => {
                const query = prompt("Enter search query:");
                if (query) handleFilter(query);
              }}
            >
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
            <Button
              data-key="export"
              variant="outline"
              onClick={() => {
                console.log("Export button clicked");
                window.print();
              }}
            >
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        <motion.div variants={item} className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Animals
              </CardTitle>
              <Cat className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {animalMetadata?.totalAnimals}
              </div>
              <p className="text-xs text-muted-foreground">
                {parseInt(animalMetadata?.totalAnimals) -
                  parseInt(animalMetadata?.healthyAnimals)}{" "}
                Animals are in treatment
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Health Status
              </CardTitle>
              <Stethoscope className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {(parseInt(animalMetadata?.healthyAnimals) /
                  parseInt(animalMetadata?.totalAnimals)) *
                  100}
                %
              </div>
              <p className="text-xs text-muted-foreground">
                Overall health rate
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Upcoming Vaccinations
              </CardTitle>
              <Pill className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {animalMetadata?.animalsDueForVaccination}
              </div>
              <p className="text-xs text-muted-foreground">Next 30 days</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Vet Visits</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground">
                Scheduled this week
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="animals">Animals</TabsTrigger>
            <TabsTrigger value="treatments">Treatments</TabsTrigger>
            <TabsTrigger value="vaccinations">Vaccinations</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <motion.div variants={item}>
                <Card>
                  <CardHeader>
                    <CardTitle>Health Status Distribution</CardTitle>
                    <CardDescription>
                      Current health status of all animals
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px]">
                      <AnimalHealthChart />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={item}>
                <Card>
                  <CardHeader>
                    <CardTitle>Vaccination Schedule</CardTitle>
                    <CardDescription>
                      Upcoming vaccinations by month
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px]">
                      <VaccinationChart />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            <motion.div variants={item}>
              <Card>
                <CardHeader>
                  <CardTitle>Health Alerts</CardTitle>
                  <CardDescription>
                    Recent health issues requiring attention
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        id: 1,
                        animalId: "C1044",
                        issue: "Mastitis detected",
                        severity: "Medium",
                        date: "2023-04-14",
                        action: "Treatment started",
                      },
                      {
                        id: 2,
                        animalId: "C1046",
                        issue: "Lameness observed",
                        severity: "Low",
                        date: "2023-04-15",
                        action: "Monitoring",
                      },
                      {
                        id: 3,
                        animalId: "C1042",
                        issue: "Decreased appetite",
                        severity: "Low",
                        date: "2023-04-16",
                        action: "Monitoring",
                      },
                    ].map((alert) => (
                      <div
                        key={alert.id}
                        className="flex items-start space-x-4 p-3 rounded-lg bg-card/50 border border-border"
                      >
                        <div
                          className={`rounded-full p-1 ${
                            alert.severity === "High"
                              ? "bg-red-500/20 text-red-500"
                              : alert.severity === "Medium"
                              ? "bg-amber-500/20 text-amber-500"
                              : "bg-blue-500/20 text-blue-500"
                          }`}
                        >
                          <AlertTriangle className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">
                              Animal {alert.animalId}
                            </h4>
                            <Badge
                              variant={
                                alert.severity === "High"
                                  ? "destructive"
                                  : alert.severity === "Medium"
                                  ? "default"
                                  : "secondary"
                              }
                            >
                              {alert.severity}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {alert.issue}
                          </p>
                          <div className="flex justify-between mt-2">
                            <p className="text-xs text-muted-foreground">
                              {alert.date}
                            </p>
                            <p className="text-xs font-medium">
                              {alert.action}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="animals">
            <motion.div variants={item}>
              <Card>
                <CardHeader>
                  <CardTitle>Animal Registry</CardTitle>
                  <CardDescription>
                    Complete list of animals and their health status
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>ID</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Breed</TableHead>
                          <TableHead>Age</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Last Checkup</TableHead>
                          <TableHead>Next Vaccination</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredAnimals.map((animal) => (
                          <TableRow key={animal.id}>
                            <TableCell className="font-medium">
                              {animal.id}
                            </TableCell>
                            <TableCell>{animal.type}</TableCell>
                            <TableCell>{animal.breed}</TableCell>
                            <TableCell>{animal.age}</TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  animal.status === "Healthy"
                                    ? "outline"
                                    : animal.status === "Treatment"
                                    ? "destructive"
                                    : "secondary"
                                }
                              >
                                {animal.status}
                              </Badge>
                            </TableCell>
                            <TableCell>{animal.lastCheckup}</TableCell>
                            <TableCell>{animal.nextVaccination}</TableCell>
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

          <TabsContent value="treatments">
            <motion.div variants={item}>
              <Card>
                <CardHeader>
                  <CardTitle>Treatment Records</CardTitle>
                  <CardDescription>
                    History of animal treatments and medications
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Animal ID</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Condition</TableHead>
                          <TableHead>Treatment</TableHead>
                          <TableHead>Veterinarian</TableHead>
                          <TableHead>Notes</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredTreatments.map((treatment) => (
                          <TableRow key={treatment.id}>
                            <TableCell className="font-medium">
                              {treatment.animalId}
                            </TableCell>
                            <TableCell>{treatment.date}</TableCell>
                            <TableCell>{treatment.condition}</TableCell>
                            <TableCell>{treatment.treatment}</TableCell>
                            <TableCell>{treatment.vet}</TableCell>
                            <TableCell>{treatment.notes}</TableCell>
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

          <TabsContent value="vaccinations">
            <motion.div variants={item}>
              <Card>
                <CardHeader>
                  <CardTitle>Vaccination Schedule</CardTitle>
                  <CardDescription>
                    Upcoming and past vaccination records
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Animal ID</TableHead>
                          <TableHead>Vaccine Type</TableHead>
                          <TableHead>Due Date</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Administered By</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredVaccinations.map((vaccination) => (
                          <TableRow key={vaccination.id}>
                            <TableCell className="font-medium">
                              {vaccination.animalId}
                            </TableCell>
                            <TableCell>{vaccination.type}</TableCell>
                            <TableCell>{vaccination.dueDate}</TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  vaccination.status === "Completed"
                                    ? "outline"
                                    : "secondary"
                                }
                              >
                                {vaccination.status}
                              </Badge>
                            </TableCell>
                            <TableCell>{vaccination.by}</TableCell>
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
        </Tabs>
      </motion.div>
    </>
  );
}
