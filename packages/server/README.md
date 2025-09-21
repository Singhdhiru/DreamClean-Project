# 🚀 Backend - Heir-Maids Server

<div align="center">
  <img src="https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Bun-Runtime-000000?style=for-the-badge&logo=bun&logoColor=white" alt="Bun">
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB">
  <img src="https://img.shields.io/badge/TypeScript-Language-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Express-Framework-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express">
</div>

<div align="center">
  <h3>🔧 Robust Backend API for Maid Service Platform</h3>
  <p>High-performance Express.js server built with Bun runtime, MongoDB, and TypeScript</p>
</div>

---

## ✨ Features

### 📊 **API Features**

- 🚀 **RESTful API Design** - Clean, predictable API endpoints
- 🔒 **Data Validation** - Comprehensive input validation with Mongoose schemas
- 📊 **Database Operations** - Full CRUD operations for all entities
- 🔄 **Real-time Processing** - Efficient request handling with async/await
- 🛡 **Error Handling** - Robust error management with proper HTTP status codes

### 🔒 **Security & Performance**

- 🌐 **CORS Support** - Configurable cross-origin resource sharing
- 🔍 **Input Validation** - Schema-based validation for all endpoints
- 📈 **Performance Monitoring** - Request logging and performance tracking
- ⚡ **Fast Runtime** - Powered by Bun for exceptional performance
- 📋 **Environment-based Config** - Flexible configuration management

### 📁 **Data Management**

- 👥 **User Management** - Customer and service provider profiles
- 📋 **Booking System** - Complete booking lifecycle management
- 🛍 **Service Catalog** - Dynamic service offerings
- 📍 **Location Services** - Area-based service mapping
- 📈 **Analytics Ready** - Structured data for reporting

---

## 📁 Project Structure

```
🚀 server/
├── 📂 config/
│   └── 🗺 Db.js                 # MongoDB connection
│
├── 📂 controllers/
│   ├── 📋 bookingController.js  # Booking business logic
│   └── 👥 maidController.js     # Maid management logic
│
├── 📂 models/
│   ├── 📋 Booking.js            # Booking data model
│   └── 👥 Maid.js               # Maid data model
│
├── 📂 routes/
│   ├── 🛫 bookingRoutes.js      # Booking API routes
│   └── 👥 maidRoutes.js         # Maid API routes
│
├── 📄 index.ts               # Server entry point
├── 📄 package.json           # Dependencies & scripts
├── 📄 tsconfig.json          # TypeScript configuration
├── 📄 .env.example           # Environment template
└── 📄 README.md              # This file
```

---

## 🚀 Getting Started

### Prerequisites

- **Bun** (latest version) or **Node.js** 18+
- **MongoDB** (local installation or MongoDB Atlas)
- **TypeScript** knowledge recommended

### Quick Setup

1. **Navigate to server directory**

   ```bash
   cd packages/server
   ```

2. **Install dependencies**

   ```bash
   bun install
   # or
   npm install
   ```

3. **Set up environment variables**

   ```bash
   # Copy environment template
   cp .env.example .env

   # Edit environment variables
   nano .env
   ```

4. **Start MongoDB** (if running locally)

   ```bash
   # Start MongoDB service
   mongod

   # Or using Docker
   docker run -d -p 27017:27017 mongo:latest
   ```

5. **Start development server**

   ```bash
   bun run dev
   # or
   npm run dev
   ```

6. **Verify server is running**
   ```bash
   curl http://localhost:3000/test/hello
   # Should return: {"message": "Hello from server!"}
   ```

---

## 🛠 Available Scripts

| Script          | Command         | Description                  |
| --------------- | --------------- | ---------------------------- |
| **Development** | `bun run dev`   | Start server with hot reload |
| **Production**  | `bun run start` | Start production server      |
| **Type Check**  | `tsc --noEmit`  | Check TypeScript types       |
| **Lint**        | `eslint .`      | Check code quality           |

---

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the server directory:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/heir-maids
# For MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/heir-maids

# Security Configuration
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:5173
# For production:
# CORS_ORIGIN=https://yourdomain.com

# Email Configuration (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# File Upload Configuration
MAX_FILE_SIZE=5mb
UPLOAD_DIRECTORY=./uploads

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

---

## 🌐 API Endpoints

### Health Check

```http
GET /                           # Server status
GET /test/hello                 # API health check
```

### Booking Management

```http
POST   /api/bookings            # Create new booking
GET    /api/bookings            # Get all bookings
GET    /api/bookings/:id        # Get specific booking
PUT    /api/bookings/:id        # Update booking
DELETE /api/bookings/:id        # Cancel booking
```

### Maid Management

```http
POST   /api/maids               # Register new maid
GET    /api/maids               # Get all maids
GET    /api/maids/:id           # Get specific maid
PUT    /api/maids/:id           # Update maid profile
DELETE /api/maids/:id           # Remove maid
```

---

## 📋 Data Models

### Booking Model

```javascript
{
  "service": "Full-Time Maid",           // Required: Service type
  "customerDetails": {
    "name": "John Doe",                  // Required: Customer name
    "phone": "9876543210",              // Required: 10-digit phone
    "email": "john@example.com",        // Required: Valid email
    "city": "Mumbai",                   // Required: City
    "locality": "Andheri West"          // Required: Area
  },
  "preferences": {
    "timing": "8",                      // Required: Working hours
    "minSalary": 12000                  // Required: Minimum salary
  },
  "status": "pending",                   // Auto-generated
  "createdAt": "2024-01-15T10:30:00Z",   // Auto-generated
  "updatedAt": "2024-01-15T10:30:00Z"    // Auto-generated
}
```

### Maid Model

```javascript
{
  "personalInfo": {
    "name": "Jane Smith",               // Required: Full name
    "phone": "9876543210",              // Required: 10-digit phone
    "email": "jane@example.com",        // Required: Valid email
    "aadhar": "123456789012",           // Required: 12-digit Aadhar
    "age": 28,                          // Required: Age in years
    "city": "Mumbai",                   // Required: City
    "locality": "Bandra West"           // Required: Area
  },
  "workPreferences": {
    "services": ["Cleaning", "Cooking"], // Required: Services offered
    "timing": "8",                      // Required: Preferred hours
    "minSalary": 15000,                 // Required: Expected salary
    "experience": "2-5 years"           // Required: Experience level
  },
  "documents": {
    "photo": "photo.jpg",               // Optional: Profile photo
    "aadharCard": "aadhar.pdf",         // Optional: Aadhar document
    "certificate": "cert.pdf"          // Optional: Training certificate
  },
  "status": "pending",                   // Auto-generated
  "createdAt": "2024-01-15T10:30:00Z",   // Auto-generated
  "updatedAt": "2024-01-15T10:30:00Z"    // Auto-generated
}
```

---

## 🔒 Validation Rules

### Input Validation

| Field       | Rule               | Error Message                             |
| ----------- | ------------------ | ----------------------------------------- |
| **Name**    | 2-50 characters    | "Name must be between 2-50 characters"    |
| **Phone**   | Exactly 10 digits  | "Phone number must be exactly 10 digits"  |
| **Email**   | Valid email format | "Please provide a valid email"            |
| **Aadhar**  | Exactly 12 digits  | "Aadhar number must be exactly 12 digits" |
| **Service** | Enum values only   | "Invalid service type"                    |
| **Timing**  | 8, 10, or 12 hours | "Timing must be 8, 10, or 12 hours"       |
| **Salary**  | Positive number    | "Salary must be a positive number"        |

### Business Rules

- **Unique Constraints**: Phone and email must be unique per maid
- **Service Areas**: Only predefined localities are accepted
- **Booking Limits**: Maximum 5 active bookings per customer
- **Maid Availability**: Maids can only be assigned to one active booking

---

## 🛠 Database Setup

### MongoDB Connection

```javascript
// config/Db.js
import mongoose from 'mongoose'

const connectDB = async () => {
   try {
      const conn = await mongoose.connect(process.env.MONGODB_URI)
      console.log(`MongoDB Connected: ${conn.connection.host}`)
   } catch (error) {
      console.error('Database connection failed:', error)
      process.exit(1)
   }
}
```

### Database Indexes

```javascript
// Recommended indexes for performance
db.bookings.createIndex({ 'customerDetails.phone': 1 })
db.bookings.createIndex({ status: 1, createdAt: -1 })
db.maids.createIndex({ 'personalInfo.phone': 1 }, { unique: true })
db.maids.createIndex({ 'personalInfo.email': 1 }, { unique: true })
db.maids.createIndex({ 'personalInfo.locality': 1, status: 1 })
```

---

## 🛡 Error Handling

### Error Response Format

```javascript
// Success Response
{
  "success": true,
  "data": { /* response data */ },
  "message": "Operation completed successfully"
}

// Error Response
{
  "success": false,
  "error": {
    "message": "Validation failed",
    "details": [
      {
        "field": "phone",
        "message": "Phone number must be exactly 10 digits"
      }
    ]
  }
}
```

### HTTP Status Codes

| Code    | Description  | Usage                                    |
| ------- | ------------ | ---------------------------------------- |
| **200** | OK           | Successful GET, PUT requests             |
| **201** | Created      | Successful POST requests                 |
| **400** | Bad Request  | Validation errors, malformed requests    |
| **404** | Not Found    | Resource doesn't exist                   |
| **409** | Conflict     | Duplicate entries, constraint violations |
| **500** | Server Error | Unexpected server errors                 |

---

## 📊 Performance & Monitoring

### Performance Optimizations

- **Database Indexing** for fast queries
- **Connection Pooling** for MongoDB connections
- **Request Compression** with gzip
- **Response Caching** for static data
- **Async/Await** for non-blocking operations

### Monitoring

```javascript
// Request logging middleware
app.use((req, res, next) => {
   console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`)
   next()
})

// Performance monitoring
const startTime = Date.now()
// ... process request ...
const duration = Date.now() - startTime
console.log(`Request completed in ${duration}ms`)
```

---

## 🔍 Testing

### Manual API Testing

```bash
# Test server health
curl http://localhost:3000/test/hello

# Create a booking
curl -X POST http://localhost:3000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "service": "Full-Time Maid",
    "customerDetails": {
      "name": "Test User",
      "phone": "9876543210",
      "email": "test@example.com",
      "city": "Mumbai",
      "locality": "Andheri"
    },
    "preferences": {
      "timing": "8",
      "minSalary": 12000
    }
  }'

# Get all bookings
curl http://localhost:3000/api/bookings
```

### Testing Checklist

- [ ] All endpoints return proper status codes
- [ ] Validation works for all input fields
- [ ] Database operations complete successfully
- [ ] Error handling provides meaningful messages
- [ ] CORS headers are properly set
- [ ] Environment variables load correctly

---

## 🛠 Troubleshooting

### Common Issues

**Database Connection Failed:**

```bash
# Check MongoDB is running
pgrep mongod

# Check connection string format
echo $MONGODB_URI

# Test connection manually
mongo "mongodb://localhost:27017/heir-maids"
```

**Port Already in Use:**

```bash
# Find process using port 3000
lsof -ti:3000

# Kill the process
kill -9 $(lsof -ti:3000)

# Or use different port
PORT=3001 bun run dev
```

**CORS Issues:**

- Ensure `CORS_ORIGIN` matches frontend URL
- Check browser developer tools for CORS errors
- Verify preflight OPTIONS requests are handled

**Validation Errors:**

- Check request body format matches schema
- Ensure all required fields are provided
- Verify data types match expectations

---

## 🚀 Deployment

### Production Setup

1. **Environment Configuration**

   ```bash
   # Set production environment variables
   NODE_ENV=production
   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/heir-maids
   CORS_ORIGIN=https://yourdomain.com
   ```

2. **Build and Start**

   ```bash
   # Install production dependencies
   bun install --production

   # Start production server
   bun run start
   ```

3. **Process Management**
   ```bash
   # Using PM2
   npm install -g pm2
   pm2 start index.ts --name heir-maids-api
   pm2 startup
   pm2 save
   ```

### Docker Deployment

```dockerfile
# Dockerfile
FROM oven/bun:latest
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --production
COPY . .
EXPOSE 3000
CMD ["bun", "start"]
```

```bash
# Build and run
docker build -t heir-maids-api .
docker run -p 3000:3000 -e MONGODB_URI=mongodb://host.docker.internal:27017/heir-maids heir-maids-api
```

---

## 📚 API Documentation

### Interactive Documentation

For detailed API documentation with interactive examples, consider integrating:

- **Swagger/OpenAPI** for API documentation
- **Postman Collections** for API testing
- **Thunder Client** for VS Code integration

### Example Requests

See the `/docs` folder (if available) for:

- Complete API reference
- Request/response examples
- Authentication workflows
- Error handling guides

---

## 🐛 Known Issues & Limitations

- **File Uploads**: Currently basic implementation, consider cloud storage for production
- **Authentication**: JWT implementation ready but not fully integrated
- **Rate Limiting**: Basic implementation, enhance for production
- **Logging**: Console-based, consider structured logging for production

---

## 🚀 Future Enhancements

- [ ] **Authentication & Authorization** - JWT-based user authentication
- [ ] **File Upload Service** - Cloud storage integration
- [ ] **Email Notifications** - Automated booking confirmations
- [ ] **SMS Integration** - Real-time booking updates
- [ ] **Payment Gateway** - Secure payment processing
- [ ] **Admin Dashboard** - Backend management interface
- [ ] **Analytics API** - Business intelligence endpoints
- [ ] **Real-time Updates** - WebSocket integration

---

<div align="center">
  <p>Built with ❤️ using Express.js, MongoDB, and Bun runtime</p>
  <p>🚀 Designed for scalability, performance, and reliability</p>
</div>
