# Heir-Maids Server

Backend API server for the Heir-Maids platform built with Bun, Express, MongoDB, and Prisma.

## 🚀 Quick Start

```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Run tests
bun test

# Build for production
bun run build
```

## 📁 Project Structure

```
apps/server/
├── config/              # Configuration files
│   ├── Cors.js         # CORS settings
│   ├── Db.js           # MongoDB connection
│   ├── env.js          # Environment loader
│   └── socket.js       # Socket.IO setup
├── controllers/        # Request handlers
│   ├── adminController.ts
│   ├── bookingController.js
│   ├── maidController.js
│   ├── bookingController.prisma.ts  # Prisma version
│   └── maidController.prisma.ts     # Prisma version
├── middleware/         # Express middleware
│   └── adminAuth.ts   # Admin authentication
├── models/            # Mongoose models
│   ├── Admin.js
│   ├── Booking.js
│   └── MaidReg.js
├── routes/            # API routes
│   ├── adminRoutes.ts
│   ├── bookingRoutes.js
│   └── maidRoutes.js
├── prisma/            # Prisma schema
│   └── schema.prisma
├── lib/               # Utilities
│   └── prisma.ts     # Prisma client
├── tests/             # Test files
│   ├── helpers/      # Test utilities
│   ├── admin.test.ts
│   ├── maids.test.ts
│   └── bookings.test.ts
├── docs/              # Documentation
│   ├── PRISMA.md
│   ├── PRISMA_SETUP.md
│   ├── PRISMA_QUICK_START.md
│   ├── PRISMA_MIGRATION.md
│   └── PRISMA_README.md
├── scripts/           # Utility scripts
│   ├── test-prisma-connection.ts
│   └── example-script.ts
└── index.ts           # Entry point
```

## 🔧 Environment Variables

Create `.env.development` file:

```env
NODE_ENV=development
PORT=4000
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/database
DATABASE_URL=mongodb+srv://user:pass@cluster.mongodb.net/database
JWT_SECRET=your_jwt_secret
CORS_ORIGIN=http://localhost:5173

# Admin Credentials
ADMIN_CREDENTIALS_EMAIL=admin@heirmaids.com
ADMIN_CREDENTIALS_PASSWORD=HeirMaids@2024
ADMIN_ROLE=super-admin
ADMIN_ID=admin-123
```

## 📡 API Endpoints

### Admin
- `POST /api/admin/login` - Admin login
- `POST /api/admin/register` - Admin registration
- `GET /api/admin/profile` - Get admin profile
- `GET /api/admin/verify` - Verify token

### Maids
- `GET /api/maids` - Get all maids
- `POST /api/maids/register` - Register new maid
- `PUT /api/maids/:id` - Update maid status

### Bookings
- `GET /api/bookings` - Get all bookings
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/:id` - Get booking by ID
- `PUT /api/bookings/:id` - Update booking status
- `DELETE /api/bookings/:id` - Delete booking

## 🧪 Testing

```bash
# Run all tests
bun test

# Run specific test file
bun test tests/admin.test.ts

# Watch mode
bun test --watch

# With coverage
bun test --coverage
```

See `tests/README.md` for detailed testing documentation.

## 🗄️ Database

### Mongoose (Current)
Currently using Mongoose for MongoDB operations.

### Prisma (Available)
Prisma is set up and ready to use. See `docs/PRISMA.md` for migration guide.

```bash
# Generate Prisma client
bun run prisma:generate

# Open Prisma Studio
bun run prisma:studio

# Test connection
bun run scripts/test-prisma-connection.ts
```

## 🔌 Socket.IO

Real-time events:
- `new_booking` - Emitted when new booking is created
- `new_maid_registration` - Emitted when new maid registers

## 🛠️ Development

### Available Scripts

```bash
# Development
bun run dev              # Start dev server with watch mode

# Production
bun run start            # Start production server
bun run start:docker     # Start in Docker environment

# Testing
bun test                 # Run tests
bun run prisma:generate  # Generate Prisma client
bun run prisma:studio    # Open Prisma Studio

# Utilities
bun run prisma:format    # Format Prisma schema
```

### Environment Modes

- `development` - Local development with hot reload
- `production` - Production deployment
- `docker` - Docker container environment

## 📦 Dependencies

### Core
- `express` - Web framework
- `bun` - JavaScript runtime
- `mongoose` - MongoDB ODM
- `@prisma/client` - Prisma ORM

### Authentication
- `jsonwebtoken` - JWT tokens
- `bcryptjs` - Password hashing

### Real-time
- `socket.io` - WebSocket communication

### Utilities
- `cors` - CORS middleware
- `dotenv` - Environment variables

## 🚢 Deployment

### Render.com

1. Set environment variables in Render dashboard
2. Build command: `cd apps/server && bun install && bun run prisma:generate`
3. Start command: `bun run start`

### Docker

```bash
# Build
docker compose build server

# Run
docker compose up server
```

## 📚 Documentation

- `docs/PRISMA.md` - Prisma overview
- `docs/PRISMA_SETUP.md` - Detailed Prisma setup
- `docs/PRISMA_QUICK_START.md` - Quick Prisma reference
- `docs/PRISMA_MIGRATION.md` - Migration from Mongoose
- `tests/README.md` - Testing guide

## 🔐 Security

- JWT-based authentication
- Password hashing with bcrypt
- CORS configuration
- Environment-based secrets
- Admin-only routes protected

## 🐛 Debugging

See `.vscode/DEBUG_GUIDE.md` in project root for debugging setup.

## 📝 License

Private project for Heir-Maids platform.

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Run tests: `bun test`
4. Submit pull request

## 📞 Support

For issues or questions, contact the development team.

---

**Built with ❤️ using Bun, Express, MongoDB, and Prisma**
