// =========================================================
// db.js
// Handles the connection to our Supabase (PostgreSQL) database.
//
// IMPORTANT: This file also ships with DUMMY DATA so the app
// works immediately, even before you've created a Supabase
// account. Once Supabase is connected (via .env), real data
// takes over automatically -- no code changes needed.
// =========================================================

import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_KEY;

// Only create a real Supabase connection if valid keys are present.
// This lets the app run in "dummy data mode" during early development.
export const supabase =
  SUPABASE_URL && SUPABASE_KEY && !SUPABASE_URL.includes("your_supabase")
    ? createClient(SUPABASE_URL, SUPABASE_KEY)
    : null;

export const isDatabaseConnected = () => supabase !== null;

// -----------------------------------------------------------
// DUMMY DATA (used until Supabase is properly connected)
// Based on the Karigar App design document (Ramesh Yadav, etc.)
// -----------------------------------------------------------
export const dummyKarigars = [
  {
    id: 1,
    name: "Ramesh Yadav",
    profession: "Electrician",
    rating: 4.8,
    jobs_completed: 320,
    experience_years: 8,
    happy_clients_pct: 98,
    skills: ["Wiring", "Switch Board", "Fan Installation"],
    distance_km: 1.2,
    photo_url: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400",
    top_rated: true,
    // Dummy phone number -- replace with real verified numbers once karigars sign up
    phone: "+91 98765 43210",
  },
  {
    id: 2,
    name: "Imran Khan",
    profession: "Plumber",
    rating: 4.7,
    jobs_completed: 210,
    experience_years: 6,
    happy_clients_pct: 95,
    skills: ["Pipe Fitting", "Leak Repair", "Tank Installation"],
    distance_km: 2.1,
    photo_url: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400",
    top_rated: false,
    phone: "+91 98765 43211",
  },
  {
    id: 3,
    name: "Suresh Patel",
    profession: "Carpenter",
    rating: 4.9,
    jobs_completed: 410,
    experience_years: 10,
    happy_clients_pct: 99,
    skills: ["Furniture", "Modular Kitchen", "Woodwork"],
    distance_km: 1.8,
    photo_url: "https://images.unsplash.com/photo-1622150162481-a8b30bef9d90?w=400",
    top_rated: true,
    phone: "+91 98765 43212",
  },
];

export const dummyServices = [
  { id: 1, name: "Electrician", icon: "zap" },
  { id: 2, name: "Plumber", icon: "wrench" },
  { id: 3, name: "Carpenter", icon: "hammer" },
  { id: 4, name: "Painter", icon: "paintbrush" },
];
