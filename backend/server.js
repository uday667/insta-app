require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");
const { createClient } = require("@supabase/supabase-js");

const app = express();
const port = process.env.PORT || 4000;
const DB_PROVIDER = process.env.DB_PROVIDER || "memory";

app.use(cors());
app.use(express.json());

let mongoClient;
let mongoDb;
let supabase;

const defaultProviders = [
  {
    name: "Ramesh Mali",
    category: "farming",
    price: 1200,
    rating: 4.8,
    location: "Rajapur",
    availability: "Today",
    contact: "+91 98765 43210",
    description: "Tractor support for ploughing and harvesting.",
  },
  {
    name: "Sita Devi",
    category: "labour",
    price: 450,
    rating: 4.6,
    location: "Rajapur",
    availability: "2 days",
    contact: "+91 91234 56789",
    description: "Daily wage labour for farm and home tasks.",
  },
];

async function connectMongo() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is required for MongoDB provider.");
  }

  mongoClient = new MongoClient(process.env.MONGODB_URI);
  await mongoClient.connect();
  mongoDb = mongoClient.db();
}

function connectSupabase() {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_KEY) {
    throw new Error("SUPABASE_URL and SUPABASE_KEY are required for Supabase provider.");
  }
  supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
}

async function init() {
  if (DB_PROVIDER === "mongodb") {
    await connectMongo();
    console.log("Connected to MongoDB.");
  } else if (DB_PROVIDER === "supabase") {
    connectSupabase();
    console.log("Connected to Supabase.");
  } else {
    console.log("Using in-memory data store. Set DB_PROVIDER to mongodb or supabase for persistent storage.");
  }
}

async function getProviders() {
  if (DB_PROVIDER === "mongodb") {
    return mongoDb.collection("providers").find().toArray();
  }

  if (DB_PROVIDER === "supabase") {
    const { data, error } = await supabase.from("providers").select("*");
    if (error) throw error;
    return data;
  }

  return defaultProviders;
}

async function createProvider(data) {
  if (DB_PROVIDER === "mongodb") {
    const result = await mongoDb.collection("providers").insertOne(data);
    return { ...data, id: result.insertedId };
  }

  if (DB_PROVIDER === "supabase") {
    const { data, error } = await supabase.from("providers").insert([data]).select().single();
    if (error) throw error;
    return data;
  }

  defaultProviders.push(data);
  return data;
}

async function createBooking(data) {
  if (DB_PROVIDER === "mongodb") {
    const result = await mongoDb.collection("bookings").insertOne(data);
    return { ...data, id: result.insertedId };
  }

  if (DB_PROVIDER === "supabase") {
    const { data, error } = await supabase.from("bookings").insert([data]).select().single();
    if (error) throw error;
    return data;
  }

  return data;
}

app.get("/providers", async (req, res) => {
  try {
    const providers = await getProviders();
    res.json(providers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/providers", async (req, res) => {
  try {
    const provider = await createProvider(req.body);
    res.status(201).json(provider);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/bookings", async (req, res) => {
  try {
    const booking = await createBooking(req.body);
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", provider: DB_PROVIDER });
});

init()
  .then(() => {
    app.listen(port, () => {
      console.log(`Backend ready on http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error("Failed to start backend:", error.message);
    process.exit(1);
  });
