# 🎨 Heir-Maids Client App

The modern, customer-facing frontend for the Heir-Maids platform. Built with **React 19**, **Vite**, and **TailwindCSS v4**, it provides a seamless booking experience for users.

## 🛠 Tech Stack

| Category        | Technology                                 | Description                      |
| --------------- | ------------------------------------------ | -------------------------------- |
| **Framework**   | [React 19](https://react.dev)              | UI Library                       |
| **Build Tool**  | [Vite](https://vitejs.dev)                 | Next Generation Frontend Tooling |
| **Styling**     | [TailwindCSS v4](https://tailwindcss.com)  | Utility-first CSS Framework      |
| **Icons**       | [Lucide React](https://lucide.dev)         | Beautiful & consistent icons     |
| **HTTP Client** | [Axios](https://axios-http.com)            | Promise based HTTP client        |
| **Routing**     | [React Router v7](https://reactrouter.com) | Client-side routing              |
| **Testing**     | [Vitest](https://vitest.dev)               | Blazing Fast Unit Test Framework |

## 📂 Project Structure

```
apps/client/
├── 📂 src/
│   ├── 📂 apps/
│   │   └── 📂 main/           # Main Application Logic
│   ├── 📂 components/         # Reusable UI Components
│   │   ├── 📂 ui/             # Atomic Design Elements (Buttons, Inputs)
│   │   └── ...                # Feature Components (Hero, Forms)
│   ├── 📂 context/            # Global State (Auth, Theme)
│   ├── 📂 hooks/              # Custom React Hooks
│   ├── 📂 services/           # API Service Layer
│   ├── 📄 App.jsx             # Root Component
│   └── 📄 main.jsx            # Entry Point
├── 📄 vite.config.js          # Vite Configuration
└── 📄 package.json            # Dependencies
```

## ⚙️ Environment Variables

Create a `.env` file in the root of `apps/client` with the following variables:

| Variable            | Description            | Default                     |
| ------------------- | ---------------------- | --------------------------- |
| `VITE_API_BASE_URL` | URL of the backend API | `http://localhost:4000/api` |

## 🚀 Getting Started

### Prerequisites

- **Bun** (v1.0+) or Node.js (v18+)
- Backend server running on port 4000

### Installation

1.  Navigate to the client directory:

    ```bash
    cd apps/client
    ```

2.  Install dependencies:

    ```bash
    bun install
    ```

3.  Set up environment variables:
    ```bash
    cp .env.example .env
    ```

### Running the App

- **Development Mode**:

  ```bash
  bun run dev
  ```

  App runs on `http://localhost:5173`.

- **Production Build**:
  ```bash
  bun run build
  bun run preview
  ```

## 🧪 Testing

We use **Vitest** and **React Testing Library** for component and unit testing.

```bash
# Run all tests
bun run test

# Run tests in UI mode
bun run test --ui
```

## 🧩 Key Features

- **Responsive Design**: Mobile-first approach using TailwindCSS.
- **Dynamic Booking**: Interactive forms for scheduling services.
- **Real-time Validation**: Instant feedback on user inputs.
- **Secure Integration**: Protected API calls using Axios interceptors.
