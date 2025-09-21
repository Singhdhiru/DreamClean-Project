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
  <p>A comprehensive full-stack application connecting customers with verified domestic service providers</p>
</div>

---

## ✨ Features

### 🔥 **Customer Features**

- 📅 **Easy Booking System** - Book services with preferred timing and budget
- 🔍 **Service Selection** - Choose from Full-Time Maid, Part-Time Maid, Cook, Babysitter, Elderly Care
- 📍 **Location-Based Services** - Comprehensive coverage across Mumbai and nearby areas
- 💰 **Transparent Pricing** - Clear pricing structure with customizable salary ranges
- ⭐ **Quality Assurance** - Verified and trained service providers

### 👥 **Service Provider Features**

- 📝 **Easy Registration** - Simple onboarding process for maids and service providers
- 📋 **Profile Management** - Comprehensive profile with skills and experience
- 🎯 **Job Matching** - Get matched with suitable customers based on preferences
- 💳 **Secure Payments** - Reliable payment processing system

### 🛠 **Technical Features**

- 🌙 **Dark/Light Mode** - User preference-based theming
- 📱 **Responsive Design** - Optimized for all device sizes
- 🔒 **Secure API** - Protected endpoints with proper validation
- ⚡ **Real-time Updates** - Live booking status and notifications
- 🔧 **Environment Configuration** - Flexible configuration management

---

## 🚀 Quick Start

### Prerequisites

- **Bun Runtime** (latest version)
- **Node.js** 18+ (for compatibility)
- **MongoDB** (local or cloud instance)
- **Git** for version control

### Installation

1. **Install Bun** (if not already installed)

   ```bash
   curl -fsSL https://bun.sh/install | bash
   # Restart terminal or follow on-screen instructions to add Bun to PATH
   ```

2. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/Heir-Maids.git
   cd Heir-Maids
   ```

3. **Install dependencies**

   ```bash
   bun install
   ```

4. **Environment Setup**

   ```bash
   # Copy environment files
   cp packages/server/.env.example packages/server/.env
   cp packages/client/.env.example packages/client/.env

   # Edit environment variables as needed
   ```

5. **Start Development Server**

   ```bash
   bun run dev
   ```

6. **Access the Application**
   - **Frontend**: http://localhost:5173
   - **Backend API**: http://localhost:3000
   - **API Test Endpoint**: http://localhost:3000/test/hello

---

## 📁 Project Structure

```
🏠 Heir-Maids/
├── 📂 packages/
│   ├── 🎨 client/                 # Frontend React Application
│   │   ├── 📂 src/
│   │   │   ├── 📂 components/      # Reusable UI components
│   │   │   ├── 📂 config/          # Configuration files
│   │   │   ├── 📂 data/            # Static data and content
│   │   │   ├── 📂 hooks/           # Custom React hooks
│   │   │   ├── 📂 lib/             # Utility functions
│   │   │   └── 📂 ui/              # UI component library
│   │   ├── 📄 package.json
│   │   ├── 📄 vite.config.js
│   │   └── 📄 tailwind.config.js
│   │
│   └── 🚀 server/                 # Backend Express Application
│       ├── 📂 config/             # Database configuration
│       ├── 📂 controllers/        # Route controllers
│       ├── 📂 models/             # Database models
│       ├── 📂 routes/             # API routes
│       ├── 📄 index.ts            # Server entry point
│       └── 📄 package.json
│
├── 📂 scripts/                    # Deployment scripts
├── 📄 package.json               # Root package configuration
├── 📄 docker-compose.yml         # Docker configuration
├── 📄 .gitignore
└── 📄 README.md
```

---

## 🛠 Development Commands

| Command          | Description                   | Location        |
| ---------------- | ----------------------------- | --------------- |
| `bun run dev`    | Start both frontend & backend | Root            |
| `bun run dev`    | Start frontend only           | packages/client |
| `bun run dev`    | Start backend only            | packages/server |
| `bun run build`  | Build frontend for production | packages/client |
| `bun run format` | Format code with Prettier     | Root            |
| `bun run deploy` | Deploy to production          | Root            |

---

## 🔧 Configuration

### Environment Variables

The application uses environment-based configuration for flexibility across different deployment environments.

**Frontend Configuration** (`packages/client/.env`):

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3000

# Company Information
VITE_COMPANY_NAME=Dream Cleaners
VITE_COMPANY_TAGLINE=Professional Maid Agency
VITE_COMPANY_LOCATION=Mumbai

# Contact Information
VITE_CONTACT_PHONE_PRIMARY=+91 88791 84339
VITE_CONTACT_EMAIL_INFO=info@dreamcleaners.com

# Service Configuration
VITE_AVAILABLE_SERVICES=Full-Time Maid,Part-Time Maid,Cook,Babysitter,Elderly Care
VITE_SERVICE_TIMINGS=8,10,12
```

**Backend Configuration** (`packages/server/.env`):

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/heir-maids

# JWT Configuration
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
```

---

## 🌐 API Endpoints

### Booking Management

- `POST /api/bookings` - Create new booking
- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/:id` - Get specific booking
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Cancel booking

### Maid Management

- `POST /api/maids` - Register new maid
- `GET /api/maids` - Get all maids
- `GET /api/maids/:id` - Get specific maid
- `PUT /api/maids/:id` - Update maid profile

### Health Check

- `GET /test/hello` - Server health check

---

## 🚢 Deployment

### Production Checklist

Before deploying to production:

- [ ] Run comprehensive tests on integrated codebase
- [ ] Verify all environment variables are configured
- [ ] Check API endpoints are properly secured
- [ ] Perform final code review
- [ ] Follow `PRE_PRODUCTION_CHECKLIST.md`
- [ ] Set up monitoring and logging
- [ ] Configure SSL certificates
- [ ] Set up database backups

### Docker Deployment

```bash
# Build and run with Docker Compose
docker-compose up --build

# Production deployment
docker-compose -f docker-compose.prod.yml up -d
```

---

## 👥 Team Workflow

### Branch Strategy

- `main` → Production-ready stable code
- `dev` → Integration branch for testing
- `frontend-dev` → Frontend development
- `backend-dev` → Backend development

### Development Workflow

1. **Clone and Setup**

   ```bash
   git clone <repo-url>
   cd Heir-Maids
   git checkout -b feature/your-feature-name
   ```

2. **Daily Development**

   ```bash
   # Pull latest changes
   git pull origin dev

   # Work on your feature
   # ... make changes ...

   # Commit and push
   git add .
   git commit -m "feat: your feature description"
   git push origin feature/your-feature-name
   ```

3. **Integration Testing**
   - Create pull request to `dev` branch
   - Code review and testing
   - Merge to `dev` for integration testing
   - Deploy to `main` after approval

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 📞 Support

For support and queries:

- 📧 Email: trilokzha456@gmail.com
- 📱 Phone: +91 88791 84339
- 🌐 Website: https://dreamcleanindia.com

---

<div align="center">
  <p>Made with ❤️ by the Heir-Maids Team</p>
  <p>⭐ Star this repo if you find it helpful!</p>
</div>

## Team Workflow (Sequential steps for any developer)

### Step 1: Repo Structure

Make one GitHub repo with clear folders (this repo already matches this):

```
project-root/
 ├── packages/
 │   ├── client/   # frontend
 │   └── server/   # backend
 └── README.md
```

### Step 2: Branch Strategy

- main → stable, production-ready
- dev → integration branch
- frontend-dev → for frontend developer
- backend-dev → for backend developer

### Step 3: Workflow for Each Developer

Frontend dev workflow

```bash
# Clone repo (only first time)
git clone <repo-url>
cd project-root

# Checkout their branch
git checkout -b frontend-dev origin/frontend-dev || git checkout -b frontend-dev

# Do work, then push
git add .
git commit -m "Frontend work - Login page"
git push -u origin frontend-dev
```

Backend dev workflow

```bash
git clone <repo-url>
cd project-root

git checkout -b backend-dev origin/backend-dev || git checkout -b backend-dev

# Work + push
git add .
git commit -m "Backend work - API for login"
git push -u origin backend-dev
```

### Step 4: Nightly Merge for Testing (lead/owner)

```bash
# Get latest
git checkout dev
git pull origin dev

# Merge frontend
git merge frontend-dev
git push origin dev

# Merge backend
git merge backend-dev
git push origin dev
```

Now `dev` branch has both updates.

### Step 5: Running Both Together

Frontend dev runs (Bun):

```bash
cd packages/client
bun install
bun run dev
```

Backend dev runs (Bun):

```bash
cd packages/server
bun install
bun run dev
```

To integrate:

- Backend runs at http://localhost:3000 (example endpoint: `/test/hello`)
- Frontend connects to it via Vite proxy (`/test` → `http://localhost:3000`)

Alternatively, from project root run both together:

```bash
bun install
bun run dev
```

### Step 6: Daily Pull for Both

```bash
git checkout frontend-dev   # or backend-dev
git pull origin dev         # get other person’s changes
```

This keeps both updated.
