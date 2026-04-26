# Personal Book Library and Progress Tracker

Full-stack personal library manager built with React, Vite, Tailwind CSS, Node.js, Express, MySQL, Sequelize, and JWT authentication.

## Features

- User registration and login with JWT auth
- Dashboard analytics with reading insights
- Add, edit, delete, and search books
- Reading progress tracking with page-based updates
- Annual reading goals
- Profile management
- Responsive UI with dark mode

## Project Structure

```text
library/
  backend/
  frontend/
```

## Backend Setup

```bash
cd backend
copy .env.example .env
npm.cmd install
```

Update `backend/.env` with your MySQL credentials.

### Start the backend

```bash
cd backend
npm.cmd run dev
```

Backend runs on `http://localhost:5000`.

## Frontend Setup

```bash
cd frontend
copy .env.example .env
npm.cmd install
```

### Start the frontend

```bash
cd frontend
npm.cmd run dev
```

Frontend runs on `http://localhost:5173`.

## MySQL Setup

Create the database with either option:

```bash
mysql -u root -p < backend/schema.sql
```

Or let Sequelize create tables automatically after the database exists:

```sql
CREATE DATABASE personal_book_library;
```

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Books

- `GET /api/books`
- `POST /api/books`
- `PUT /api/books/:id`
- `DELETE /api/books/:id`
- `PATCH /api/books/:id/progress`

### Goals

- `GET /api/goals`
- `POST /api/goals`

### Dashboard

- `GET /api/dashboard`

### Profile

- `PUT /api/profile`

## Notes

- Use `npm.cmd` on Windows if PowerShell blocks `npm`.
- The frontend expects the backend API URL in `VITE_API_URL`.
- JWT tokens are stored in local storage for simplicity.
