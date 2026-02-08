# 🏠 Heir-Maids

<div align="center">
  <img src="https://img.shields.io/badge/React-19.1.1-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React">
  <img src="https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Bun-Runtime-000000?style=for-the-badge&logo=bun&logoColor=white" alt="Bun">
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB">
  <img src="https://img.shields.io/badge/TailwindCSS-Styling-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="TailwindCSS">
</div>

<div align="center">
  <h3>🎯 Professional Maid & Cleaning Service Platform</h3>
  <p>A comprehensive full-stack application connecting customers with verified domestic service providers.</p>
</div>

---

## 📖 Table of Contents

- [🏠 Heir-Maids](#-heir-maids)
  - [📖 Table of Contents](#-table-of-contents)
  - [💡 About the Project](#-about-the-project)
  - [✨ Key Features](#-key-features)
    - [🔥 For Customers](#-for-customers)
    - [👥 For Service Providers](#-for-service-providers)
    - [🛠 Technical Highlights](#-technical-highlights)
  - [🏗 System Architecture](#-system-architecture)
    - [Tech Stack](#tech-stack)
    - [Directory Structure](#directory-structure)
  - [🚀 Getting Started](#-getting-started)
    - [Prerequisites](#prerequisites)
    - [Installation](#installation)
  - [🌐 API Documentation](#-api-documentation)
    - [📥 Import Collection](#-import-collection)
    - [Key Endpoints](#key-endpoints)
  - [👥 Development Workflow](#-development-workflow)
    - [Branch Strategy](#branch-strategy)
    - [Daily Workflow](#daily-workflow)
  - [🚢 Deployment](#-deployment)
    - [Docker](#docker)
    - [Production Checklist](#production-checklist)
  - [🤝 Contributing](#-contributing)
  - [📝 License](#-license)
  - [📞 Support](#-support)

---

## 💡 About the Project

**Heir-Maids** is a modern solution to the age-old problem of finding reliable domestic help. Whether you need a full-time maid, a cook, or a babysitter, our platform offers a seamless booking experience with verified profiles and transparent pricing. Built with performance and scalability in mind, it leverages the speed of the **Bun** runtime and the flexibility of a **Monorepo** architecture.

---

## ✨ Key Features

### 🔥 For Customers

- **📅 Smart Booking**: Schedule services with preferred timings and budget constraints.
- **🔍 Diverse Services**: Full-Time/Part-Time Maids, Cooks, Babysitters, and Elderly Care.
- **📍 Hyper-Local**: Location-based matching for Mumbai and surrounding areas.
- **💰 Transparent Pricing**: Clear salary ranges and service costs.

### 👥 For Service Providers

- **📝 Easy Onboarding**: Simple registration flow for maids and workers.
- **📋 Professional Profiles**: Showcase skills, experience, and verification status.
- **🎯 Job Matching**: Automated matching with suitable customer requirements.

### 🛠 Technical Highlights

- **⚡ High Performance**: Powered by **Bun** for lightning-fast installs and execution.
- **📱 Responsive UI**: Mobile-first design using **TailwindCSS**.
- **🔒 Secure Architecture**: JWT authentication and protected API routes.
- **🌙 Dark/Light Mode**: Built-in theme support.

---

## 🏗 System Architecture

This project follows a **Monorepo** structure managed by Bun workspaces, ensuring code sharing and unified dependency management.

### Tech Stack

| Component    | Technology                                              | Description                               |
| ------------ | ------------------------------------------------------- | ----------------------------------------- |
| **Runtime**  | [Bun](https://bun.sh)                                   | Fast JavaScript runtime & package manager |
| **Frontend** | [React](https://react.dev) + [Vite](https://vitejs.dev) | Client-side application                   |
| **Styling**  | [TailwindCSS](https://tailwindcss.com)                  | Utility-first CSS framework               |
| **Backend**  | [Node.js](https://nodejs.org) (Express)                 | RESTful API server                        |
| **Database** | [MongoDB](https://www.mongodb.com)                      | NoSQL database                            |
| **DevOps**   | [Docker](https://www.docker.com)                        | Containerization                          |

### Directory Structure

```
🏠 Heir-Maids/
├── 📂 apps/
│   ├── 🎨 client/                 # Customer Frontend (Port 5173)
│   │   ├── 📂 src/
│   │   │   ├── 📂 apps/main/       # Main App Logic
│   │   │   └── 📂 components/      # UI Components
│   │   └── 📄 vite.config.js
│   │
│   ├── 🛡️ admin/                  # Admin Dashboard (Port 5174)
│   │   ├── 📂 src/
│   │   │   ├── 📂 apps/admin/      # Admin App Logic
│   │   │   └── 📂 components/      # Admin Components
│   │   └── 📄 vite.config.js
│   │
│   └── 🚀 server/                 # Express Backend (Port 4000)
│       ├── 📂 controllers/        # Request Handlers
│       ├── 📂 models/             # Mongoose Models
│       ├── 📂 routes/             # API Endpoints
│       └── 📄 index.ts            # Entry Point
│
├── 📂 postman/                    # API Collections
├── 📄 docker-compose.yml          # Container Orchestration
└── 📄 package.json                # Workspace Configuration
```

---

## 🚀 Getting Started

### Prerequisites

- **Bun** (Latest version)
- **Node.js** 18+ (for compatibility)
- **MongoDB** (Local or Cloud)
- **Git**

### Installation

1.  **Clone the repository**

    ```bash
    git clone https://github.com/your-username/Heir-Maids.git
    cd Heir-Maids
    ```

2.  **Install dependencies**

    ```bash
    bun install
    ```

3.  **Environment Setup**

    ```bash
    # Copy example env files
    # Copy example env files
    cp apps/server/.env.example apps/server/.env
    cp apps/client/.env.example apps/client/.env
    cp apps/admin/.env.example apps/admin/.env

    # Update .env files with your local configuration
    ```

4.  **Start Development Server**
    ```bash
    bun run dev
    ```

    - **Client App**: `http://localhost:5173`
    - **Admin App**: `http://localhost:5174`
    - **Backend API**: `http://localhost:4000`

---

## 🌐 API Documentation

We provide a comprehensive Postman collection to test and explore the API.

### 📥 Import Collection

You can find the Postman collection file in the repository:
👉 [`postman/collections/Heir-Maids.postman_collection.json`](postman/collections/Heir-Maids.postman_collection.json)

Import this file into Postman to access pre-configured requests for:

- **Admin**: Login, Register, Profile Management
- **Bookings**: Create, View, Update, Delete Bookings
- **Maids**: Register, View Profiles, Update Status

### Key Endpoints

| Method | Endpoint              | Description                     |
| ------ | --------------------- | ------------------------------- |
| `POST` | `/api/bookings`       | Create a new service booking    |
| `GET`  | `/api/bookings`       | List all bookings (Admin)       |
| `POST` | `/api/maids/register` | Register a new service provider |
| `GET`  | `/api/maids`          | List all providers (Admin)      |
| `GET`  | `/test/hello`         | Health check                    |

---

## 👥 Development Workflow

### Branch Strategy

- `main` → 🛡️ Production-ready code
- `dev` → 🧪 Integration branch
- `frontend-dev` → 🎨 Frontend features
- `backend-dev` → ⚙️ Backend features

### Daily Workflow

1.  **Pull Latest Changes**

    ```bash
    git checkout dev
    git pull origin dev
    ```

2.  **Create Feature Branch**

    ```bash
    git checkout -b feature/amazing-feature
    ```

3.  **Commit & Push**

    ```bash
    git add .
    git commit -m "feat: added amazing feature"
    git push origin feature/amazing-feature
    ```

4.  **Merge Request**: Open a PR to `dev` for review.

---

## 🚢 Deployment

### Docker

Run the entire stack using Docker Compose:

```bash
# Development mode
docker-compose up --build

# Production mode
docker-compose -f docker-compose.prod.yml up -d
```

### Production Checklist

Before going live, ensure you have:

- [ ] Verified all environment variables
- [ ] Secured API endpoints
- [ ] Configured SSL certificates
- [ ] Set up database backups
- [ ] Reviewed `PRE_PRODUCTION_CHECKLIST.md`

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the project
2.  Create your feature branch
3.  Commit your changes
4.  Push to the branch
5.  Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 📞 Support

For support or business inquiries:

- 📧 **Email**: trilokzha456@gmail.com
- 📱 **Phone**: +91 88791 84339
- 🌐 **Website**: [dreamcleanindia.com](https://dreamcleanindia.com)

---

<div align="center">
  <p>Made with ❤️ by the Heir-Maids Team</p>
  <p><i>Star this repo if you find it helpful! ⭐</i></p>
</div>
