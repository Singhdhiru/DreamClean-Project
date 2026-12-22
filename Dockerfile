# Use Bun (includes Node APIs)
FROM oven/bun:latest

# Set workdir
WORKDIR /app

# Install system deps if needed (uncomment if you add native deps)
# RUN apt-get update && apt-get install -y --no-install-recommends \
#   git ca-certificates && rm -rf /var/lib/apt/lists/*

# Copy lockfiles and package manifests first for better caching
COPY package.json ./
COPY bun.lock* package-lock.json* ./
COPY apps/server/package.json ./apps/server/
COPY apps/client/package.json ./apps/client/
COPY apps/admin/package.json ./apps/admin/

# Install deps
RUN bun install

# Copy source
COPY . .

# Expose frontend and backend ports
EXPOSE 4000 5173 5174

# Default command - run monorepo dev script (concurrently)
CMD ["bun", "run", "dev"]


