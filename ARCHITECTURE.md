# 🏗️ Heir-Maids System Architecture

This document provides a detailed technical overview of the Heir-Maids monorepo. It explains how the different parts of the system work together, the data flow, and the underlying infrastructure.

## 🌟 High-Level Overview

Heir-Maids is a **Monorepo** built with **Bun workspaces**. It consists of three main applications that run simultaneously:

1.  **Client App (`apps/client`)**: The public-facing website where customers book maids.
2.  **Admin App (`apps/admin`)**: The private dashboard for business owners to manage bookings and maids.
3.  **Server API (`apps/server`)**: The central backend that handles data, logic, and authentication.

```mermaid
graph TD
    User[Customer] -->|Browser| ClientApp[Client App :5173]
    Admin[Administrator] -->|Browser| AdminApp[Admin App :5174]
    
    ClientApp -->|HTTP Requests| API[Server API :4000]
    AdminApp -->|HTTP Requests| API
    
    API -->|Read/Write| DB[(MongoDB)]
```

---

## 📂 Monorepo Structure

The project is organized using **Bun Workspaces**, allowing us to manage multiple packages in a single repository.

```
Heir-Maids/
├── apps/
│   ├── client/       # Customer Frontend (React + Vite)
│   ├── admin/        # Admin Dashboard (React + Vite)
│   └── server/       # Backend API (Express + Bun)
├── package.json      # Root configuration & workspaces
├── docker-compose.yml # Container orchestration
└── Dockerfile        # Unified build file
```

### Key Benefits
- **Shared Dependencies**: Common packages are hoisted to the root `node_modules`.
- **Unified Scripts**: Run `bun run dev` in the root to start ALL apps at once.
- **Code Sharing**: Potential to share utility code between client and admin.

---

## 🧩 Component Deep Dive

### 1. Client App (`apps/client`)
- **Purpose**: Public website for customers.
- **Tech Stack**: React 19, Vite, TailwindCSS v4.
- **Port**: `5173`
- **Key Features**:
    - **Landing Page**: Hero section, services, about us.
    - **Booking Flow**: "Book Now" modal captures customer details.
    - **Maid Registration**: Form for maids to apply.
- **Data Flow**: Sends `POST` requests to `/api/bookings` and `/api/maids/register`.

### 2. Admin App (`apps/admin`)
- **Purpose**: Internal tool for management.
- **Tech Stack**: React 19, Vite, TailwindCSS v4.
- **Port**: `5174`
- **Key Features**:
    - **Secure Login**: JWT-based authentication.
    - **Dashboard**: Real-time stats (Total Maids, Revenue).
    - **Management**: View/Edit bookings and maid profiles.
- **Data Flow**:
    - Authenticates via `/api/admin/login`.
    - Stores JWT in `localStorage`.
    - Fetches protected data from `/api/bookings` and `/api/maids`.

### 3. Server API (`apps/server`)
- **Purpose**: Central brain of the operation.
- **Tech Stack**: Node.js/Express running on Bun.
- **Port**: `4000`
- **Database**: MongoDB (via Mongoose).
- **Key Modules**:
    - **Auth Middleware**: Verifies JWT tokens for admin routes.
    - **Controllers**: Business logic for Maids, Bookings, and Admin.
    - **Routes**: API endpoint definitions.

---

## 🔄 Key Workflows

### A. Customer Booking Flow
1.  **User Action**: Customer clicks "Book Now" on Client App.
2.  **Frontend**: React form collects data (Name, Service, Date).
3.  **API Call**: Client sends `POST http://localhost:4000/api/bookings`.
4.  **Backend**:
    - Validates input.
    - Saves booking to MongoDB with status `pending`.
    - Returns success response.
5.  **Result**: Customer sees "Booking Successful" message.

### B. Admin Login & Dashboard
1.  **User Action**: Admin navigates to `/admin/login`.
2.  **Frontend**: Admin enters credentials.
3.  **API Call**: Admin App sends `POST http://localhost:4000/api/admin/login`.
4.  **Backend**:
    - Verifies email/password against environment variables.
    - Generates a **JWT Token**.
    - Returns token to frontend.
5.  **Frontend**:
    - Saves token to `localStorage`.
    - Redirects to `/admin/dashboard`.
6.  **Dashboard Load**:
    - Admin App calls `GET /api/bookings` with `Authorization: Bearer <token>`.
    - Backend verifies token and returns data.
    - Dashboard renders stats and tables.

---

## 🛠️ Infrastructure & Development

### Running Locally
We use `concurrently` to run all three apps in parallel with a single command:

```bash
bun run dev
```

This executes:
1.  `apps/server`: `bun run index.ts` (Port 4000)
2.  `apps/client`: `vite` (Port 5173)
3.  `apps/admin`: `vite` (Port 5174)

### Docker Support
The `docker-compose.yml` orchestrates the entire stack:
- **mongo**: Official MongoDB image.
- **server**: Builds from root `Dockerfile`, runs API.
- **client**: Builds from root `Dockerfile`, runs Client App.
- **admin**: Builds from root `Dockerfile`, runs Admin App.

All services are networked together, allowing them to communicate via service names (e.g., `http://server:4000`) inside the Docker network.
