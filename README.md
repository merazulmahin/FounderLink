# FounderLink – Startup Co-founder Matching & Idea Hub

**FounderLink** is a full-stack web application designed for entrepreneurs to discover co-founders, publish startup pitches, and collaborate on new ventures.

---

## 🌟 Features

* **Single-Page React Frontend**:
  * Built **exclusively with React `useState` hook** (no extra state libraries or complex hooks).
  * Fast Search by keywords, title, skills (e.g. React, Python), and founder name.
  * Multi-stage and category filters.
  * "All Startups" vs "My Posts Only" filter pills.
  * Direct inline and modal CRUD actions (**Create**, **Read**, **Update**, **Delete**).
  * On-page Founder Profile viewer & inline editor with instant demo user switching.

* **Simple MVC Backend (Node.js & Express)**:
  * **Model**: Data Access Layer with parameterized SQL queries (`userModel.js`, `postModel.js`).
  * **View**: JSON REST API responses.
  * **Controller**: Request handlers for auth and posts CRUD (`authController.js`, `postController.js`).
  * **Routes**: Modular route handlers (`authRoutes.js`, `postRoutes.js`).

* **PostgreSQL Database (`founderlink_db`)**:
  * Tables: `users` and `startup_posts`.
  * Auto-initialization with schema generation and sample seed data.
  * SQL DDL schema script included in `server/database/schema.sql`.

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Database
Ensure PostgreSQL is running and check `.env`:
```env
PORT=5001
DB_HOST=localhost
DB_PORT=5432
DB_NAME=founderlink_db
DB_USER=postgres
DB_PASSWORD=625148
```

### 3. Run the Backend API Server
```bash
npm run server
# Backend runs on http://localhost:5001/api
```

### 4. Run the React Frontend
In a new terminal window:
```bash
npm run dev
# Frontend runs on http://localhost:5173/
```

---

## 📡 REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/posts` | Fetch all startup ideas (supports `?search=`, `?category=`, `?stage=`, `?authorId=`) |
| `GET` | `/api/posts/:id` | Fetch single startup idea by ID |
| `POST` | `/api/posts` | Create a new startup post (**Create**) |
| `PUT` | `/api/posts/:id` | Update an existing startup post (**Update**) |
| `DELETE` | `/api/posts/:id` | Delete a startup post (**Delete**) |
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Login with email & password |
| `GET` | `/api/auth/profile/:id` | Fetch user profile |
| `PUT` | `/api/auth/profile/:id` | Update user profile |
