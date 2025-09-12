# Heir-Maids

## Pre-Production Steps

Before deploying to production, ensure you:

1. Run comprehensive tests on the integrated codebase
2. Verify all environment variables are properly configured
3. Check that API endpoints are secured appropriately
4. Perform a final code review with both frontend and backend teams
5. Follow the steps in `PRE_PRODUCTION_CHECKLIST.md` to remove sensitive information

## Getting Started (Clone & Run on another computer)

1. Install Bun

```bash
curl -fsSL https://bun.sh/install | bash
# restart terminal or follow on-screen instructions to add Bun to PATH
```

2. Clone the repository

```bash
git clone <YOUR_REPO_URL>
cd Heir-Maids
```

3. Install dependencies (root + workspaces)

```bash
bun install
```

4. Start development (runs server and client together)

```bash
bun run dev
```

5. Open the app

- Client: http://localhost:5173
- API: http://localhost:3000 (example endpoint: `/test/hello`)

## Project Structure

```
project-root/
  packages/
    client/   # React app (Vite dev server with proxy to backend)
    server/   # Express server (Bun runtime)
  README.md
```

The client dev server proxies requests starting with `/test` to `http://localhost:3000`.

## Useful Commands

```bash
# Run only the server (from packages/server)
bun run dev

# Run only the client (from packages/client)
bun run dev
```

## Notes

- Bun automatically loads `.env` files. Place environment variables in `packages/server/.env` as needed.
- If Git via SSH shows `Permission denied (publickey)`, either add your SSH key to GitHub or switch the remote to HTTPS.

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
