// =========================================================
// server.js
// The single Express server that powers all Karigar App APIs.
//
// Routes are kept in ONE file on purpose (simple project).
// If this file grows past ~300 lines in the future, THEN split
// routes into separate files -- not before.
// =========================================================

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { supabase, isDatabaseConnected, dummyKarigars, dummyServices } from "./db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ---- Middleware ----
app.use(express.json()); // Parses incoming JSON request bodies

// Only allow requests from our frontend's domain (set in .env).
// This is the ONE line you update when you get your real domain.
app.use(cors({ origin: process.env.FRONTEND_URL || "*" }));

// ---- Health check route ----
// Useful to confirm the server + database are alive after deployment.
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    database: isDatabaseConnected() ? "connected (Supabase)" : "dummy data mode",
  });
});

// ---- GET all karigars (with optional ?profession=Electrician filter) ----
app.get("/api/karigars", async (req, res) => {
  const { profession } = req.query;

  // If Supabase is connected, fetch real data from the database.
  if (isDatabaseConnected()) {
    let query = supabase.from("karigars").select("*");
    if (profession) query = query.eq("profession", profession);

    const { data, error } = await query;
    if (error) return res.status(500).json({ error: error.message });
    return res.json(data);
  }

  // Otherwise, fall back to dummy data (great for early development).
  let results = dummyKarigars;
  if (profession) {
    results = results.filter(
      (k) => k.profession.toLowerCase() === profession.toLowerCase()
    );
  }
  res.json(results);
});

// ---- GET a single karigar's full profile by id ----
app.get("/api/karigars/:id", async (req, res) => {
  const { id } = req.params;

  if (isDatabaseConnected()) {
    const { data, error } = await supabase
      .from("karigars")
      .select("*")
      .eq("id", id)
      .single();

    if (error) return res.status(404).json({ error: "Karigar not found" });
    return res.json(data);
  }

  const karigar = dummyKarigars.find((k) => k.id === Number(id));
  if (!karigar) return res.status(404).json({ error: "Karigar not found" });
  res.json(karigar);
});

// ---- GET all service categories (Electrician, Plumber, etc.) ----
app.get("/api/services", async (req, res) => {
  if (isDatabaseConnected()) {
    const { data, error } = await supabase.from("services").select("*");
    if (error) return res.status(500).json({ error: error.message });
    return res.json(data);
  }
  res.json(dummyServices);
});

// ---- POST a new booking request (customer hires a karigar) ----
app.post("/api/bookings", async (req, res) => {
  const { karigar_id, customer_name, customer_phone, address } = req.body;

  // Basic validation -- always validate input on the backend
  if (!karigar_id || !customer_name || !customer_phone) {
    return res.status(400).json({ error: "Missing required booking fields" });
  }

  if (isDatabaseConnected()) {
    const { data, error } = await supabase
      .from("bookings")
      .insert([{ karigar_id, customer_name, customer_phone, address, status: "pending" }])
      .select();

    if (error) return res.status(500).json({ error: error.message });
    return res.status(201).json(data[0]);
  }

  // Dummy mode: just echo back what would have been saved
  res.status(201).json({
    id: Date.now(),
    karigar_id,
    customer_name,
    customer_phone,
    address,
    status: "pending (dummy mode - not actually saved)",
  });
});

// ---- POST a chat message to a karigar ----
// This is a simple "fire and store" endpoint for now (no real-time push yet).
// Later this can be upgraded to WebSockets/Supabase Realtime without changing
// how the frontend calls it -- only this function's internals would change.
app.post("/api/messages", async (req, res) => {
  const { karigar_id, sender, text } = req.body;

  if (!karigar_id || !text) {
    return res.status(400).json({ error: "karigar_id and text are required" });
  }

  if (isDatabaseConnected()) {
    const { data, error } = await supabase
      .from("messages")
      .insert([{ karigar_id, sender, text }])
      .select();

    if (error) return res.status(500).json({ error: error.message });
    return res.status(201).json(data[0]);
  }

  // Dummy mode: just echo the message back with a timestamp
  res.status(201).json({
    id: Date.now(),
    karigar_id,
    sender,
    text,
    created_at: new Date().toISOString(),
  });
});

// ---- Start the server ----
app.listen(PORT, () => {
  console.log(`Karigar backend running on http://localhost:${PORT}`);
  console.log(`Database mode: ${isDatabaseConnected() ? "Supabase" : "Dummy data"}`);
});
