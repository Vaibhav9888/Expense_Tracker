# Expense Tracker

A basic full-stack expense tracker built with React, Express, and PostgreSQL.

## Stack

- React + Vite frontend
- Express API backend
- PostgreSQL database

## Features

- Add expenses with title, amount, category, date, and notes
- View recent expenses
- Delete expenses
- See total spend, current month spend, and total entries

## Project structure

- `client` - React frontend
- `server` - Express API and PostgreSQL setup

## Setup

### 1. Create the database

Create a PostgreSQL database named `expense_tracker`.

### 2. Configure the backend

Copy `server/.env.example` to `server/.env` and configure either of these options:

- `DATABASE_URL=postgresql://postgres:password@localhost:5432/expense_tracker`
- or pgAdmin-style fields: `PGHOST`, `PGPORT`, `PGDATABASE`, `PGUSER`, `PGPASSWORD`

The backend reads and writes the `expense_entries` table. On startup it runs `CREATE TABLE IF NOT EXISTS`, so it safely connects to an already existing table with the same schema. A reference schema with sample data and example queries is available in `server/db/schema.sql`.

### 3. Install dependencies

From the project root:

1. `npm install`
2. `npm run install:all`

### 4. Start the app

Run:

`npm run dev`

- Frontend: `http://localhost:5174`
- Backend: `http://localhost:4000`

## API routes

- `GET /api/expenses`
- `GET /api/expenses/summary`
- `POST /api/expenses`
- `DELETE /api/expenses/:id`
