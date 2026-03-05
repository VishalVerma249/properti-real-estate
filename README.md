<div align="center">

# 🏡 Properti - Real Estate Platform

[![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)](#)
[![Django](https://img.shields.io/badge/django-%23092E20.svg?style=for-the-badge&logo=django&logoColor=white)](#)
[![Postgres](https://img.shields.io/badge/postgres-%23316192.svg?style=for-the-badge&logo=postgresql&logoColor=white)](#)
[![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)](#)

A modern, high-performance, full-stack real estate platform engineered with a premium **Glassmorphism** aesthetic. Designed to rival industry giants, it features Google OAuth integration, robust API rate limiting, animated skeleton loaders, and a seamless Dockerized workflow.

</div>

---

## ✨ Key Features

- **🎨 Premium UI / UX:** 
  - **Glassmorphism Aesthetic:** Modern translucent cards, deep gradients, and smooth Framer Motion micro-interactions.
  - **Interactive Particles:** A dynamic, cursor-following particle background using `@tsparticles`.
  - **Day/Night Theme Toggle:** Seamlessly persists across reloads via `localStorage`, shifting visual tones dynamically from soft daylight to deep indigo.

- **🔒 Enterprise Security:**
  - **Single Sign-On (SSO):** Frictionless "Sign in with Google" using OAuth 2.0.
  - **HttpOnly Cookies:** JWT Access and Refresh tokens are secured natively in XSS-protected SameSite=Lax browser cookies.
  - **DDoS Prevention:** Django REST Framework API routing is hardened with strict `UserRateThrottle` and `AnonRateThrottle` limiters.

- **🛠️ Resiliency & Performance:**
  - **Skeleton Ghost Loaders:** Eliminates generic rendering pop-ins via custom shimmering SVG-like CSS algorithms perfectly mirroring live DOM elements.
  - **Robust Network Recovery:** Custom `useApi` React hook standardizes exponential backoff retries and automatically handles Fetch Promise timeouts with global Hot Toast notifications.
  - **Optimized Queries:** PostgreSQL data models are pre-indexed on heavily searched vectors (`city`, `budget`, `type`) and routed cleanly through Django connection pools.

## 🚀 Tech Stack

### Frontend
- **React 18** (via Vite)
- **Framer Motion** (Staggered animations & scroll reveals)
- **React-Router-Dom** (Dynamic client-side routing)
- **React-Hot-Toast** (Premium network notifications)
- **Google OAuth React Provider**

### Backend
- **Django 5 & Django REST Framework**
- **PostgreSQL 15** (Primary Relational Database)
- **Psycopg-pool** (Multi-thread DB connectivity)
- **Simple JWT** (Custom middleware Cookie Extractor)
- **Google-Auth** (Token cryptographic verification)

### DevOps
- **Docker & Docker Compose**
- **NGINX** (Frontend Static Edge proxy)
- **Gunicorn** (Backend WSGI deployment server)
- **GitHub Actions** (Continuous Integration testing & build validation)

---

## 💻 How to Run Locally

Properti is entirely environment-agnostic. You can spin up the entire Database, Backend, and Frontend monolith using a single command.

### Prerequisites
- [Docker](https://www.docker.com/) and Docker Compose installed.
- A valid Google OAuth 2.0 Client ID (for SSO to work).

### Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-repo/properti.git
   cd properti
   ```

2. **Configure Environment Variables:**
   Create a `.env` file at the root or within the backend/frontend directories as required, providing:
   ```env
   # Backend
   
    DB_NAME=your_database_name
    DB_USER=postgres
    DB_PASSWORD=your_secure_password
    GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com

    # Frontend
    VITE_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
   ```

3. **Launch the Container Stack:**
   ```bash
   docker compose up --build
   ```

4. **Access the Application:**
   - **Frontend UI:** [http://localhost:5173](http://localhost:5173)
   - **Django Backend API:** [http://localhost:8000](http://localhost:8000)

*(Note: During the initial startup, Django will automatically handle the system migrations based on the `command` directives within the `docker-compose.yml`.)*

---

<div align="center">
<i>Built with passion structure, security, and aesthetics in mind.</i>
</div>
