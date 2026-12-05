<div align="center">

# 🩺 MediQueue — Tutor Booking System

**A modern platform to discover tutors, book learning sessions, and manage schedules without conflicts.**

[![Live Site](https://img.shields.io/badge/Live%20Site-Visit-2ea44f?style=for-the-badge)](https://your-live-site-url.com)
[![Server Repo](https://img.shields.io/badge/Server%20Repo-GitHub-181717?style=for-the-badge&logo=github)](https://github.com/your-username/mediqueue-server)

</div>

---

## 📌 Overview

MediQueue is a full-stack tutor booking web application. Students can register, browse tutors by subject and availability, and book online learning sessions. Each booking is tracked with a status, and slot limits and session dates are enforced automatically to prevent scheduling conflicts.

**Live URL:** [https://your-live-site-url.com](https://your-live-site-url.com)

---

## ✨ Key Features

- 🔐 **Secure Authentication** — Email/password and Google login, protected by JWT on all private routes.
- 🔎 **Search & Filter** — Case-insensitive tutor name search (`$regex`) and date-range filtering (`$gte`, `$lte`).
- 📅 **Smart Booking Rules** — Blocks booking when no slots remain or the session has not started; slots decrease automatically after each booking.
- 🛠️ **Full CRUD Management** — Add, update, and delete tutors; view and cancel your booked sessions through confirmation modals.
- 🌗 **Dark / Light Theme** — One-click theme toggle across the entire application.
- 📱 **Fully Responsive** — Optimized for mobile, tablet, and desktop.
- 🔔 **Instant Feedback** — Toast notifications for every action, loading spinners, dynamic page titles, and a custom 404 page.

---

## 🧰 Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | Next.js, React, Tailwind CSS, DaisyUI |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB |
| **Authentication** | Firebase Authentication, JSON Web Token (JWT) |
| **Deployment** | Vercel |

---

## 🗺️ Application Routes

| Route | Access | Description |
| --- | --- | --- |
| `/` | Public | Home with banner slider and featured tutors |
| `/tutors` | Public | All tutors with search and filter |
| `/login` · `/register` | Public | Authentication pages |
| `/tutors/:id` | Private | Tutor details and session booking |
| `/add-tutor` | Private | Create a new tutor |
| `/my-tutors` | Private | Manage tutors you created |
| `/my-bookings` | Private | View and cancel your booked sessions |

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm
- A Firebase project and a running server instance

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/mediqueue-client.git

# 2. Move into the project directory
cd mediqueue-client

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=your_server_url
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

---

## 📂 Repositories

| Part | Link |
| --- | --- |
| Client | [mediqueue-client](https://github.com/your-username/mediqueue-client) |
| Server | [mediqueue-server](https://github.com/your-username/mediqueue-server) |

---

## 👤 Author

**Abror**
GitHub: [@your-username](https://github.com/your-username)

---

<div align="center">

© 2026 MediQueue. All rights reserved.

</div>
