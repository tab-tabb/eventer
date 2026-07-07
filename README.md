# Eventora

A full-stack event booking application with a React + Vite frontend and an Express + MongoDB backend.

## Project structure

- `client/` — React frontend built with Vite
- `server/` — Express API server with MongoDB integration

## Features

- User authentication
- Event listing and detail pages
- Booking management
- JWT-based API requests

## Prerequisites

- Node.js 18+ (or compatible)
- npm
- MongoDB database (local or cloud)

## Setup

From the repository root:

```powershell
cd "c:\Users\Lenovo\OneDrive\New folder\OneDrive\Desktop\project\eventora"
```

Install dependencies for both server and client:

```powershell
cd server
npm install
cd ../client
npm install
```

## Environment variables

Create a `.env` file inside `server/` with at least:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

## Run locally

Start the backend server:

```powershell
cd server
npm run dev
```

Start the frontend app:

```powershell
cd ../client
npm run dev
```

The frontend uses the API base URL `http://localhost:5000/api`.

## Access the app

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000/api`

## Notes

- Ensure MongoDB is accessible before starting the server.
- If you add more environment variables, keep them in `server/.env` and do not commit secrets.
