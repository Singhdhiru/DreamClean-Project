# 🚀 Heir-Maids Server

The robust backend API for the Heir-Maids platform, built with **Express** and **TypeScript**, running on the **Bun** runtime. It powers both the Customer Client and Admin Dashboard.

## 🛠 Tech Stack

| Category       | Technology                                   | Description                                    |
| -------------- | -------------------------------------------- | ---------------------------------------------- |
| **Runtime**    | [Bun](https://bun.sh)                        | High-performance JavaScript runtime            |
| **Framework**  | [Express](https://expressjs.com)             | Fast, unopinionated web framework              |
| **Language**   | [TypeScript](https://www.typescriptlang.org) | Static typing for better developer experience  |
| **Database**   | [MongoDB](https://www.mongodb.com)           | NoSQL database for flexible data storage       |
| **ORM**        | [Mongoose](https://mongoosejs.com)           | Elegant object modeling for Node.js            |
| **Auth**       | [JWT](https://jwt.io)                        | Stateless authentication using JSON Web Tokens |
| **Validation** | [Zod](https://zod.dev) / Manual              | Request data validation                        |

## 📂 Project Structure

```
apps/server/
├── 📂 config/             # Configuration files (DB, CORS, Env)
├── 📂 controllers/        # Business logic for requests
│   ├── adminController.ts
│   ├── bookingController.js
│   └── maidController.js
├── 📂 models/             # Mongoose database schemas
│   ├── Admin.ts
│   ├── Booking.js
│   └── Maid.js
├── 📂 routes/             # API route definitions
│   ├── adminRoutes.ts
│   ├── bookingRoutes.js
│   └── maidRoutes.js
├── 📂 tests/              # Integration and unit tests
├── 📄 index.ts            # Application entry point
└── 📄 package.json        # Dependencies and scripts
```

## ⚙️ Environment Variables

Create a `.env` file in the root of `apps/server` with the following variables:

| Variable         | Description                                    | Default       |
| ---------------- | ---------------------------------------------- | ------------- |
| `PORT`           | Port number for the server                     | `4000`        |
| `NODE_ENV`       | Environment mode (`development`, `production`) | `development` |
| `MONGO_URI`      | Connection string for MongoDB                  | -             |
| `JWT_SECRET`     | Secret key for signing JWT tokens              | -             |
| `ADMIN_EMAIL`    | Default admin email for seeding                | -             |
| `ADMIN_PASSWORD` | Default admin password for seeding             | -             |

## 🚀 Getting Started

### Prerequisites

- **Bun** (v1.0+) installed
- **MongoDB** running locally or a cloud URI

### Installation

1.  Navigate to the server directory:

    ```bash
    cd apps/server
    ```

2.  Install dependencies:

    ```bash
    bun install
    ```

3.  Set up environment variables:
    ```bash
    cp .env.example .env
    # Edit .env with your credentials
    ```

### Running the Server

- **Development Mode** (with hot reload):

  ```bash
  bun run dev
  ```

  Server runs on `http://localhost:4000`.

- **Production Mode**:

  ```bash
  bun run start
  ```

- **Docker Mode**:
  ```bash
  bun run start:docker
  ```

## � API Endpoints

### 🛡️ Admin (`/api/admin`)

- `POST /login` - Admin login
- `POST /register` - Register new admin
- `GET /profile` - Get admin profile (Protected)

### 🧹 Maids (`/api/maids`)

- `GET /` - List all maids (Public/Filtered)
- `POST /register` - Register a new maid
- `GET /:id` - Get maid details
- `PUT /:id/status` - Update maid status (Admin)

### 📅 Bookings (`/api/bookings`)

- `POST /` - Create a new booking
- `GET /` - List all bookings (Admin)
- `GET /:id` - Get booking details
- `PUT /:id/status` - Update booking status (Admin)

### 🏥 Health Check

- `GET /` - Server status
- `GET /test/hello` - Simple connectivity test

## 🧪 Testing

We use **Bun's native test runner** combined with **Supertest** for integration testing.

```bash
# Run all tests
bun test

# Run specific test file
bun test tests/health.test.ts
```

## 🐳 Docker Support

The server is containerized using the root `Dockerfile`.
To run via Docker Compose from the project root:

```bash
docker-compose up server
```
