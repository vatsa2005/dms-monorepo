import express from "express";
import { Client } from "pg";
import cors from "cors";
import bodyParser from "body-parser";
import { v4 as uuidv4 } from "uuid";

const app = express();
const PORT = process.env.PORT || 4000;

const client = new Client({
  user: "postgres",
  password: "sss@425PG",
  host: "localhost",
  database: "dms",
});
try {
  await client.connect();
} catch (e) {
  console.error(e);
}

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", async (req, res) => {
  res.send("Hello World!");
});

app.post("/addAnimals", async (req, res) => {
  console.log(req.body);
  const data = req.body;
  const age = data.age;
  const today = new Date();
  const todayString = today.toISOString().split("T")[0];
  const dob = new Date(
    today.getFullYear() - age,
    today.getMonth(),
    today.getDate()
  );
  const dobString = dob.toISOString().split("T")[0];
  console.log(dobString);
  const lastCheckup = new Date(data.lastCheckup);
  const lastCheckupString = lastCheckup.toISOString().split("T")[0];
  console.log(lastCheckupString);
  const nextVaccination = new Date(data.nextVaccination);
  const nextVaccinationString = nextVaccination.toISOString().split("T")[0];

  try {
    const result = await client.query(`INSERT INTO public.livestock(
          id, tag_number, breed, dob, gender, health_status, last_checkup_date, farm_location, added_by_user_id, created_at, next_vaccination)
          VALUES ('${uuidv4()}', '${uuidv4()}', '${
      data.breed
    }', '${dobString}', '${data.gender}', '${
      data.status
    }', '${lastCheckupString}', 'Chennai', '${uuidv4()}', '${todayString}', '${nextVaccinationString}');`);
    res.json({
      message: `Animal added successfully, the animal added is ${req.body}, result: ${result}`,
    });
  } catch (e) {
    console.error(e);
    res.json({
      message: `Error adding animal: ${e.message}`,
    });
  }
});

app.get("/getAnimals", async (req, res) => {
  try {
    const result = await client.query(`SELECT * FROM livestock;`);
    res.json({
      message: `Animal metadata fetched successfully`,
      data: result.rows,
    });
  } catch (e) {
    console.error(e);
    res.json({
      message: `Error fetching animal metadata: ${e.message}`,
    });
  }
});

app.get("/animalMetadata", async (req, res) => {
  try {
    const res1 = await client.query(`SELECT COUNT(*) FROM livestock;`);
    const data1 = res1.rows[0].count;
    const res2 = await client.query(
      `SELECT COUNT(*) FROM livestock WHERE health_status = 'Healthy';`
    );
    const data2 = res2.rows[0].count;
    const res3 = await client.query(
      `SELECT COUNT(*) FROM livestock WHERE next_vaccination <= NOW() + INTERVAL '1 month';`
    );
    const data3 = res3.rows[0].count;
    res.json({
      message: `Animal metadata fetched successfully`,
      data: {
        totalAnimals: data1,
        healthyAnimals: data2,
        animalsDueForVaccination: data3,
      },
    });
  } catch (e) {
    console.error(e);
    res.json({
      message: `Error fetching animal metadata: ${e.message}`,
    });
  }
});

app.post("/addMilkProduction", async (req, res) => {
  const userData = req.body;
  const temperature = parseInt(userData.temperature);
  const protein = parseInt(userData.protein);
  const fat = parseInt(userData.fat);
  console.log(temperature);
  const result = await client.query(`INSERT INTO public.milk_yield(
	"id ", livestock_id, date, quantity_liters, shift, collected_by, notes, protein, fat, temperature_in_c)
	VALUES ('${uuidv4()}', '${uuidv4()}', '${userData.date}', '${
    userData.quantity
  }', '${
    userData.milkShift
  }', '${uuidv4()}', 'NULL', ${protein}, ${fat}, ${temperature});`);
});

app.get("/getMilkRecords", async (req, res) => {
  try {
    const result = await client.query("SELECT * FROM milk_yield");
    res.json(result.rows);
  } catch (e) {
    console.error(e);
    res.json(e);
  }
});

app.get("/getMilkProductionMetadata", async (req, res) => {
  try {
    const result1 = await client.query(
      "SELECT SUM(quantity_liters) FROM milk_yield;"
    );
    const data1 = result1.rows;
    const result2 = await client.query("SELECT AVG(fat) FROM milk_yield;");
    const data2 = result2.rows;
    const result3 = await client.query(
      "SELECT AVG(temperature_in_c) FROM milk_yield;"
    );
    const data3 = result3.rows;
    res.json({
      totalProduction: data1[0].sum,
      averageFatContent: data2[0].avg,
      averageTemperature: data3[0].avg,
    });
  } catch (e) {
    console.error(e);
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
