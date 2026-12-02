# WHO'S LURKING? 👀

A full-stack demo web application built with **React, Vite, Tailwind CSS, Node.js, Express, Prisma ORM, and PostgreSQL**. Visitors can enter a social username, select Instagram, TikTok, or X, and save a clearly labelled demo submission to PostgreSQL. The single authorized administrator can view, search, filter, and delete those records from the protected `/admin` dashboard.

> **Disclaimer:** This is a learning/demo project. It does **not** connect to real social media accounts, collect social-media passwords, or identify profile visitors. Platform OAuth is not configured in this project.

---

## Technology Stack

### Frontend
- **React** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router** (`react-router-dom`)
- **Lucide React** (`lucide-react`)
- **Axios** (`axios`)

### Backend
- **Node.js** + **Express.js**
- **Prisma ORM** (`prisma`, `@prisma/client`)
- **PostgreSQL**
- **dotenv**, **cors**, **nodemon**

---

## Folder Structure

```text
whos-lurking/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── config/
│   │   │   └── prisma.js
│   │   ├── controllers/
│   │   │   └── submissionController.js
│   │   ├── middleware/
│   │   │   └── errorHandler.js
│   │   ├── routes/
│   │   │   └── submissionRoutes.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── PlatformIcon.jsx
│   │   │   └── StatCard.jsx
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx
│   │   │   ├── SelectPlatformPage.jsx
│   │   │   ├── SuccessPage.jsx
│   │   │   └── AdminDashboardPage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

## PostgreSQL Setup

1. Ensure **PostgreSQL** is installed and running on `localhost:5432`.
2. Create the database `whos_lurking_db`:

```sql
CREATE DATABASE whos_lurking_db;
```

Or via `psql`:

```bash
psql -U postgres -c "CREATE DATABASE whos_lurking_db;"
```

---

## Environment Variables

### Backend (`backend/.env`)
Copy `backend/.env.example` to `backend/.env` and set your PostgreSQL connection and Supabase project credentials:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/whos_lurking_db?schema=public"
SUPABASE_URL="https://YOUR_PROJECT_REF.supabase.co"
SUPABASE_ANON_KEY="YOUR_SUPABASE_ANON_KEY"
```

### Frontend (`frontend/.env`)
Copy `frontend/.env.example` to `frontend/.env`. The frontend uses only the Supabase project URL and public anon key:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SUPABASE_URL="https://YOUR_PROJECT_REF.supabase.co"
VITE_SUPABASE_ANON_KEY="YOUR_SUPABASE_ANON_KEY"
```

Never put a Supabase service-role key in the frontend or commit credentials. The backend verifies bearer access tokens through Supabase Auth. Its admin email is fixed to `shafeeq27.edu@gmail.com`; no other account is authorized.

---

## Installation & Database Migrations

### 1. Backend Setup

```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

---

## Running the Application

Open two terminals:

### Terminal 1 — Start the Backend

```bash
cd backend
npm run dev
```

The API server will start on `http://localhost:5000`.

### Terminal 2 — Start the Frontend

```bash
cd frontend
npm run dev
```

The React app will start on `http://localhost:5173`.

## Supabase Auth and Row Level Security

1. In Supabase Auth, create the administrator account `shafeeq27.edu@gmail.com`; public signup is not needed. Configure email/password sign-in and confirm the account as required by your project settings.
2. Set `SUPABASE_URL` and `SUPABASE_ANON_KEY` in the backend environment, and the matching `VITE_` variables in the frontend environment.
3. Run [`backend/prisma/rls.sql`](./backend/prisma/rls.sql) in the Supabase SQL editor if clients will access the `Submission` table through Supabase. It permits public inserts and limits authenticated reads/updates/deletes to the authorized admin email.
4. Admin API reads, stats, and deletes also require a Supabase bearer token verified on the backend. Visitor submission creation is intentionally public. Only username, platform, server-generated timestamp, and server-assigned `demo_connected` status are stored.

The admin UI restores Supabase's persisted session across refreshes and redirects signed-out or unauthorized users to `/admin/login`. Platform selection opens a username-only demo connection page. OAuth is not enabled unless provider credentials and an appropriately configured OAuth flow are added; the demo never requests a social password.

---

## API Endpoints

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Check server & PostgreSQL connection |
| `POST` | `/api/submissions` | Publicly save a `{ username, platform }` demo submission |
| `GET` | `/api/submissions` | **Admin token required.** Retrieve records (supports `?search=` and `?platform=`) |
| `GET` | `/api/submissions/:id` | **Admin token required.** Retrieve a record |
| `GET` | `/api/stats` | **Admin token required.** Return total and per-platform counts |
| `DELETE` | `/api/submissions/:id` | **Admin token required.** Delete a record |
