# 🧪 Testing Environment Setup Guide

This document details how the testing environment was configured for the **Heir-Maids** monorepo. It covers the choices of libraries, configuration files, and how the different parts of the stack are tested.

---

## 1. Backend Testing (`packages/server`)

For the backend, we leveraged the **native capabilities of Bun** to keep things fast and simple, supplemented by `supertest` for HTTP assertions.

### 🛠 Tools Used
- **[Bun Test](https://bun.sh/docs/cli/test)**: Bun's built-in test runner. It is Jest-compatible but significantly faster.
- **[Supertest](https://github.com/ladjs/supertest)**: A library for testing HTTP servers. It allows us to send fake requests to our Express app and check the responses.

### ⚙️ Configuration
1.  **Dependencies Installed**:
    ```bash
    bun add -d supertest @types/supertest
    ```
2.  **Setup File** (`tests/setup.ts`):
    - Configured to handle global setup/teardown (like connecting/disconnecting from the database).
    - Currently handles `mongoose.disconnect()` to ensure tests exit cleanly.

### 📂 Structure
- Tests are located in `packages/server/tests/`.
- Naming convention: `*.test.ts`.

### ✅ How to Run
Run from `packages/server`:
```bash
bun test
```

---

## 2. Frontend Testing (`packages/client`)

For the frontend, we chose **Vitest** because it shares the same configuration as Vite (our build tool), making it faster and easier to maintain than Jest.

### 🛠 Tools Used
- **[Vitest](https://vitest.dev/)**: A blazing fast unit test framework powered by Vite.
- **[React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)**: For rendering components and asserting on the DOM.
- **[JSDOM](https://github.com/jsdom/jsdom)**: A browser environment for Node.js, required to render React components in tests.

### ⚙️ Configuration
1.  **Dependencies Installed**:
    ```bash
    bun add -d vitest @testing-library/react @testing-library/dom jsdom @types/react @types/react-dom
    ```
2.  **Script Added**:
    - Added `"test": "vitest"` to `packages/client/package.json`.
    - This allows running tests with a standard command.

### 📂 Structure
- Tests are located in `packages/client/tests/`.
- We mirror the source directory structure (e.g., `tests/components/ui/Button.test.jsx` tests `src/components/ui/Button.jsx`).
- This keeps the source code clean and separates test logic.

### ✅ How to Run
Run from `packages/client`:
```bash
bun run test
```

---

## 3. Summary of Changes

| Area | File | Change |
|------|------|--------|
| **Server** | `package.json` | Added `supertest` |
| **Server** | `tests/setup.ts` | Created global test setup |
| **Server** | `tests/health.test.ts` | Created sample API test |
| **Client** | `package.json` | Added `vitest` & testing libs, added `test` script |
| **Client** | `src/.../Button.test.jsx` | Created sample component test |

---

## 4. Best Practices

- **Backend**: Focus on integration tests for API endpoints (Controller -> Service -> DB).
- **Frontend**: Focus on user interactions (Clicks, Form submissions) rather than implementation details.
