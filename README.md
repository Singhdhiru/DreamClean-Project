# Heir-Maids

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
packages/
  client/   # React app (Vite dev server with proxy to backend)
  server/   # Express server (Bun runtime)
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
