# Karigar App

Har Kaam ke liye, Apna Karigar — service marketplace connecting karigars (electricians,
plumbers, carpenters, painters) with customers.

## Folder Structure

```
karigar-app/
├── backend/          Express API server
│   ├── server.js     All API routes
│   ├── db.js          Supabase connection + dummy data fallback
│   ├── .env.example   Copy to .env and fill in real values
│   └── package.json
│
├── frontend/         React (Vite) app
│   ├── src/
│   │   ├── App.jsx         Routing
│   │   ├── pages.jsx       Home + Karigar Profile pages
│   │   ├── components.jsx  Navbar + Footer
│   │   ├── api.js          All backend calls go through here
│   │   └── main.jsx
│   ├── .env.example   Copy to .env and fill in real values
│   └── package.json
│
└── README.md
```

## Running Locally (before you have a domain)

**Backend:**
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Runs on http://localhost:5000 — works immediately with dummy data even without Supabase.

**Frontend:**
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Runs on http://localhost:5173

## Connecting Supabase (real database)

1. Create a free account at https://supabase.com
2. Create a new project, then go to Project Settings → API
3. Copy the "Project URL" and "anon public" key into `backend/.env`
4. In the Supabase Table Editor, create tables: `karigars`, `services`, `bookings`
   (matching the fields used in `backend/db.js`)

## Going Live (when your domain is ready)

1. Push this project to a GitHub repository
2. Deploy `frontend/` to Vercel, and `backend/` to Render
3. In Vercel/Render settings, connect your purchased domain
4. Update exactly 2 lines:
   - `backend/.env` → `FRONTEND_URL=https://yourdomain.com`
   - `frontend/.env` → `VITE_API_URL=https://api.yourdomain.com/api`
5. Redeploy — no code changes required.
