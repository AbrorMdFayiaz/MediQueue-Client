<div align="center">

# MediQueue — Tutor Booking System (Client)

**A modern platform to discover tutors, book learning sessions, and manage schedules without conflicts.**

[![Live Site](https://img.shields.io/badge/Live%20Site-medi--queue--client--flax.vercel.app-f59e0b?style=for-the-badge&logo=vercel)](https://medi-queue-client-flax.vercel.app)
[![Server API](https://img.shields.io/badge/Server%20API-medi--queue--server--woad.vercel.app-0f172a?style=for-the-badge&logo=vercel)](https://medi-queue-server-woad.vercel.app)
[![Server Repo](https://img.shields.io/badge/Server%20Repo-GitHub-181717?style=for-the-badge&logo=github)](https://github.com/AbrorMdFayiaz/MediQueue-Server)

</div>

---

## 📌 Overview

MediQueue is a full-stack tutor discovery and session-booking web application. Students can register via email/password or Google OAuth, browse and filter tutors by keyword or session dates, and reserve seats with instant digital session tracking. Slot availability and session start dates are enforced automatically to prevent double-booking or scheduling clashes.

- **Live Client:** [https://medi-queue-client-flax.vercel.app](https://medi-queue-client-flax.vercel.app)
- **Live Server API:** [https://medi-queue-server-woad.vercel.app](https://medi-queue-server-woad.vercel.app)

---

## ✨ Key Features

- 🔐 **Secure Authentication** — Email/password and Google OAuth powered by Better Auth, issuing signed JWTs verified via JWKS on all protected backend routes.
- 🔎 **Search & Date-Range Filtering** — Case-insensitive search across tutor name, subject, location, and institution/experience (`$regex`), paired with session start/end date filters.
- 📅 **Smart Booking Rules** — Prevents duplicate bookings, blocks reservations when seats reach zero or before a tutor's `startDate`, and updates remaining slots automatically.
- 🛠️ **Full CRUD Management** — Create, update, and delete tutor profiles under **My Tutors**, and view or cancel booked sessions with confirmation modals under **My Booked Sessions**.
- 🌗 **Dark / Light Theme** — Instant one-click theme toggle across the entire interface.
- 📱 **Fully Responsive** — Optimized layout across mobile, tablet, and desktop viewports.
- 🔔 **Real-Time User Feedback** — Toast notifications for authentication, search validation, booking, and CRUD actions.

---

## 🧰 Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | Next.js (App Router), React, Tailwind CSS, HeroUI, DaisyUI |
| **Forms & UX** | React Hook Form, React Toastify, React Icons |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB |
| **Authentication** | Better Auth (Email/Password, Google OAuth, JWT / JWKS) |
| **Deployment** | GitHub → Vercel (Auto-Deploy) |

---

## 🗺️ Application Routes

| Route | Access | Description |
| --- | --- | --- |
| `/` | Public | Home page with hero slider, featured tutors, and live platform stats |
| `/tutors` | Public | Browse all tutors with keyword search and start/end date filters |
| `/signin` · `/signup` | Public | Email/password and Google OAuth authentication pages |
| `/addTutor` | Private | Publish a new tutor profile |
| `/myTutors` | Private | View, update, or delete tutor profiles you created |
| `/myBookedSessions` | Private | View and cancel your booked tutoring sessions |
| `/profile` | Private | View your authenticated user profile |

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm
- A MongoDB database and a running instance of [MediQueue-Server](https://github.com/AbrorMdFayiaz/MediQueue-Server)

### Local Installation

```bash
# 1. Clone the repository
git clone [https://github.com/AbrorMdFayiaz/MediQueue-Client.git](https://github.com/AbrorMdFayiaz/MediQueue-Client.git)

# 2. Move into the project directory
cd MediQueue-Client

# 3. Install dependencies
npm install

# 4. Configure environment variables (see below) and start the dev server
npm run dev
```

### Environment Variables

Create a `.env.local` file in the project root (and add the same keys in **Vercel → Project Settings → Environment Variables**):

```env
SERVER_URL=http://localhost:4000
MONGODB_URI=your_mongodb_connection_string
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your_google_oauth_client_id
GOOGLE_CLIENT_SECRET=your_google_oauth_client_secret
```

For production on Vercel, set `SERVER_URL=https://medi-queue-server-woad.vercel.app` and `BETTER_AUTH_URL=https://medi-queue-client-flax.vercel.app`.

---

## ☁️ Deployment Workflow

This repository is connected directly to **Vercel** via GitHub:

1. Push commits to the `main` branch of `AbrorMdFayiaz/MediQueue-Client`.
2. Vercel automatically builds the Next.js application and deploys updates to **[medi-queue-client-flax.vercel.app](https://medi-queue-client-flax.vercel.app)**.

---

## 📂 Repositories

| Part | Repository | Live Deployment |
| --- | --- | --- |
| **Client** | [AbrorMdFayiaz/MediQueue-Client](https://github.com/AbrorMdFayiaz/MediQueue-Client) | [medi-queue-client-flax.vercel.app](https://medi-queue-client-flax.vercel.app) |
| **Server** | [AbrorMdFayiaz/MediQueue-Server](https://github.com/AbrorMdFayiaz/MediQueue-Server) | [medi-queue-server-woad.vercel.app](https://medi-queue-server-woad.vercel.app) |

---

## 👤 Author

**Abror Md Fayiaz**  
GitHub: [@AbrorMdFayiaz](https://github.com/AbrorMdFayiaz)

---

<div align="center">

© 2026 MediQueue. All rights reserved.

</div>