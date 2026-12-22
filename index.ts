import concurrently from "concurrently";

concurrently([
  {
    command: "bun run dev",
    name: "server",
    cwd: "apps/server",
    prefixColor: "cyan",
  },
  {
    command: "bun run dev",
    name: "client",
    cwd: "apps/client",
    prefixColor: "green",
  },
  {
    command: "bun run dev",
    name: "admin",
    cwd: "apps/admin",
    prefixColor: "magenta",
  },
]);
