<div align="center">
  <img src="frontend/public/eduvia-mark.svg" alt="Eduvia Logo" width="72" height="72" />
  <h1>Eduvia</h1>
  <p><strong>A credit-based peer-to-peer skill exchange &amp; learning platform.</strong></p>
  <p>
    Teach courses, share expertise, earn learning credits, and book 1-on-1 sessions with peers worldwide.
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-0066FF?style=flat-square&logo=react&logoColor=white" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
    <img src="https://img.shields.io/badge/Node.js-Express-081427?style=flat-square&logo=node.js&logoColor=white" alt="Node.js & Express" />
    <img src="https://img.shields.io/badge/MongoDB-Mongoose-10B981?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB" />
    <img src="https://img.shields.io/badge/Socket.IO-Realtime-010101?style=flat-square&logo=socket.io&logoColor=white" alt="Socket.IO" />
  </p>
</div>

---

## Overview

**Eduvia** is a full-stack peer-to-peer learning platform built around a virtual credit economy—removing financial barriers so everyone can both teach and learn. Members earn credits by publishing courses and mentoring peers, and spend credits to unlock courses and schedule live 1-on-1 doubt sessions.

---

## Key Features

- **Credit Economy & Escrow:** Enrolling in courses or booking 1-on-1 sessions deducts credits from the learner's wallet into escrow, releasing them to the instructor upon completion and issuing automatic refunds on cancellation.
- **Teacher Studio:** Full course creation and management workflow—upload course thumbnails and private video lessons, publish or update curricula, and manage incoming student doubt sessions.
- **Course Player & Progress Tracking:** Stream enrolled course videos, mark courses complete, and submit verified star ratings and reviews.
- **Real-Time Messaging:** Direct peer-to-peer chat powered by **Socket.IO**, supporting attachments, voice notes, read receipts, and emoji reactions.
- **Explore & Smart Search:** Filter courses by keyword, category, and ratings with instant `/` keyboard shortcut focus and responsive course cards.
- **Admin Console:** Platform overview, analytics, member moderation (suspend/restore/delete), course approval workflow, credit ledger adjustments, reports handling, and configurable signup credit defaults.
- **Light & Dark Mode:** Theme-aware Eduvia branding (`#0066FF` royal blue & `#081427` / `#0a1322` midnight navy) with automatic system theme detection and manual toggle.
- **Security Hardening:** `httpOnly` JWT cookie authentication, `bcryptjs` password hashing, `helmet` security headers, strict CORS, `express-rate-limit`, `express-validator`, and `multer` upload validation.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, React Router 7, Vite 8, Framer Motion, Lucide React, CSS3 |
| **Backend** | Node.js, Express 4, Socket.IO 4, Multer, Express Validator |
| **Database** | MongoDB, Mongoose 8 |
| **Tooling & Tests** | Oxlint (`oxlint`), Node built-in test runner (`node --test`), Docker & Docker Compose |

---

## Project Structure

```text
SkillSwap/
├── frontend/
│   ├── react/
│   │   ├── index.html          # Vite SPA entry HTML
│   │   └── main.jsx            # React root mount
│   ├── public/                 # Static assets, favicons & Eduvia SVG marks
│   ├── src/
│   │   ├── components/         # Navbar, Sidebar, Footer, EduviaLogo, PageMetadata, etc.
│   │   ├── context/            # AuthContext, ThemeContext, NotificationContext
│   │   ├── pages/              # Home (Dashboard), Search, MyCourses, TeacherStudio,
│   │   │                       # CourseDetails, CoursePlayer, Bookings, Credits,
│   │   │                       # Messages, Achievements, UserProfile, AdminPanel, static/*
│   │   ├── utils/              # API client & helpers
│   │   ├── App.jsx             # Routes & MotionConfig
│   │   └── index.css           # Global theme tokens, layout & motion system
│   ├── vite.config.js
│   └── package.json
├── backend/
│   ├── config/                 # DB & JWT configuration
│   ├── controllers/            # Route handlers
│   ├── middleware/             # Auth, rate limiting, validation, error handler, uploads
│   ├── models/                 # Mongoose schemas (User, Course, Wallet, Booking, etc.)
│   ├── routes/                 # Express API routes
│   ├── tests/                  # Node unit/integration tests
│   ├── server.js               # Express + Socket.IO entry point
│   ├── Dockerfile
│   └── .env.example
├── docker-compose.yml
├── package.json                # Root scripts wrapper
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** `20.19+` or `22.12+` (required by Vite 8)
- **MongoDB** (MongoDB Atlas URI or local MongoDB instance)
- *(Optional)* **Docker Desktop** for containerized deployment

### 1. Environment Configuration

Copy the example environment file into `backend/.env`:

```bash
cp backend/.env.example backend/.env
```

Update `backend/.env` with your values:

```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/skillswap
JWT_SECRET=<your-strong-random-secret>
PORT=5000
NODE_ENV=development
SOCKET_IO_CORS_ORIGIN=http://localhost:5173
```

Generate a strong `JWT_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

> **Note:** The backend will refuse to start if `JWT_SECRET` is missing or too short.

---

### 2. Run Locally

Install dependencies for both `backend` and `frontend`, build the React app, and start the server from the project root:

```bash
npm install
npm start
```

Open **[http://localhost:5000](http://localhost:5000)** in your browser.

For active frontend development with Hot Module Replacement (HMR):

```bash
# Terminal 1 — Backend API (port 5000)
npm run dev

# Terminal 2 — Vite Dev Server (port 5173, proxies /api, /uploads, /socket.io to :5000)
npm run dev --prefix frontend
```

---

### 3. Run with Docker

```bash
docker compose up --build
```

Docker Compose builds the React frontend and Node.js backend into a single container, loads `backend/.env`, mounts `backend/uploads`, and serves the app at **[http://localhost:5000](http://localhost:5000)**.

---

## Scripts & Verification

Run from the repository root:

| Command | Description |
| --- | --- |
| `npm run build` | Builds the React frontend (`frontend/dist`) via Vite |
| `npm run lint` | Runs `oxlint` across `frontend` |
| `npm test` | Runs backend test suite (`node --test tests/*.test.js`, no DB required) |
| `npm start` | Builds frontend (`prestart`) and starts the Express + Socket.IO server |
| `npm run dev` | Starts backend with `nodemon` |
