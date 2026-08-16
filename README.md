# Shrikant Mhaske — Portfolio

A full-stack portfolio site with a hidden admin layer. Public visitors see a clean, animated dark-mode portfolio. Admin access is only reachable by navigating directly to `/shrikantlogin`.

**Stack:** Spring Boot 3 · Spring Security · JWT (httpOnly cookie) · PostgreSQL · Flyway · React 18 · Tailwind CSS · Framer Motion

---

## Project Structure

```
portfolio/
├── backend/          # Spring Boot application
│   ├── src/main/java/com/shrikant/portfolio/
│   └── src/main/resources/db/migration/   # Flyway SQL migrations
└── frontend/         # React + Vite application
```

---

## Local Development

### Prerequisites
- Java 17+
- Maven 3.8+
- Node.js 18+
- PostgreSQL running locally

### Backend

1. Create a PostgreSQL database:
   ```sql
   CREATE DATABASE portfolio_db;
   ```

2. Copy `.env.example` to `.env` (or set env vars directly):
   ```
   DATABASE_URL=jdbc:postgresql://localhost:5432/portfolio_db
   DB_USERNAME=postgres
   DB_PASSWORD=postgres
   MAIL_USERNAME=py07otp@gmail.com
   MAIL_PASSWORD=<gmail app password>
   JWT_SECRET=<min 256-bit secret string>
   ADMIN_EMAIL=shrikantmhaske05@gmail.com
   FRONTEND_URL=http://localhost:5173
   ```

3. Run:
   ```bash
   cd backend
   mvn spring-boot:run
   ```

   Flyway will auto-run migrations on startup (`V1__create_tables.sql`, `V2__seed_data.sql`). The `DataSeeder` will insert the admin user on first boot.

### Frontend

1. Create `frontend/.env`:
   ```
   VITE_API_URL=http://localhost:8080
   ```

2. Run:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

   Open `http://localhost:5173`.

---

## Admin Access

Navigate directly to `/shrikantlogin` — this route is not linked anywhere in the public UI.

- **Email:** `shrikantmhaske05@gmail.com`
- **Password:** `Shrikant@01`
- Login triggers a 6-digit OTP sent to your admin email. Enter it at `/shrikantlogin/otp` to complete authentication.
- JWT is stored in an `httpOnly` cookie (24h expiry). No localStorage.

Admin dashboard at `/admin/dashboard` — full CRUD for Projects, Experience, Leadership, Skills.

---

## Environment Variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | JDBC connection string for PostgreSQL |
| `DB_USERNAME` | DB username |
| `DB_PASSWORD` | DB password |
| `MAIL_USERNAME` | Gmail address used as SMTP sender |
| `MAIL_PASSWORD` | Gmail App Password (not your account password) |
| `JWT_SECRET` | Secret key for signing JWTs (min 256 bits / 32 chars) |
| `ADMIN_EMAIL` | Email where OTPs and contact form messages are delivered |
| `FRONTEND_URL` | Frontend origin for CORS (no trailing slash) |
| `VITE_API_URL` | (Frontend) Backend base URL |

---

## Deployment

### Backend — Render (Web Service)

1. Push the `backend/` folder (or the whole repo with root set to `backend/`).
2. Build command: `mvn clean package -DskipTests`
3. Start command: `java -jar target/portfolio-0.0.1-SNAPSHOT.jar`
4. Add all env vars above under **Environment** in the Render dashboard.
5. For PostgreSQL, provision a **Render Postgres** instance and use its connection string as `DATABASE_URL`.

> Note: `spring.jpa.hibernate.ddl-auto=validate` — Flyway handles schema creation, not Hibernate.

### Frontend — Vercel / Netlify

1. Build command: `npm run build` (from `frontend/`)
2. Output directory: `dist`
3. Add env var: `VITE_API_URL=https://your-backend.onrender.com`
4. For Vercel, add a `vercel.json` to rewrite all routes to `index.html` for client-side routing:
   ```json
   { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
   ```

### CORS
Set `FRONTEND_URL` on the backend to the deployed frontend URL (e.g., `https://your-site.vercel.app`). The backend only allows that single origin.

---

## Gmail App Password Setup

1. Enable 2FA on the Gmail account used for `MAIL_USERNAME`.
2. Go to **Google Account → Security → App Passwords**.
3. Generate a password for "Mail" / "Other" and use it as `MAIL_PASSWORD`.

---

## Data

Seed data is applied via `V2__seed_data.sql`:
- **Skills:** Java, Spring Boot, Spring Security, JWT, JPA/Hibernate, WebSocket/STOMP, PostgreSQL, Docker, Git
- **Projects:** TelePatient Care System, Student Management System
- **Experience:** Infosys Springboard Java Developer Intern (Oct–Dec 2025)
- **Leadership:** ASSCET Technical Lead, GirlScript Club Technical Member
- **Admin user:** seeded by `DataSeeder.java` on first boot (password BCrypt-hashed)

To add a `resume.pdf`, place it at `frontend/public/resume.pdf`. The Hero section links to it.
