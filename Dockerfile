# Use Bun (includes Node APIs)
FROM oven/bun:latest

# Set workdir
WORKDIR /app

# Install system deps if needed (uncomment if you add native deps)
# RUN apt-get update && apt-get install -y --no-install-recommends \
#   git ca-certificates && rm -rf /var/lib/apt/lists/*

# Copy lockfiles and package manifests first for better caching
COPY package.json bun.lockb ./
COPY packages/server/package.json ./packages/server/
COPY packages/client/package.json ./packages/client/

# Install deps
RUN bun install

# Copy source
COPY . .

# Expose frontend and backend ports
EXPOSE 3000 5173

# Default command - run monorepo dev script (concurrently)
CMD ["bun", "run", "dev"]


