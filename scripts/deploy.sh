#!/bin/bash

# Deployment script for Heir-Maids application
# This script prepares the application for production deployment

# Exit on error
set -e

echo "===== Heir-Maids Production Deployment ====="
echo "Preparing application for production..."

# Create production environment file
echo "Creating production environment file..."
bun run scripts/prepare-production.js

# Build the client application
echo "Building client application..."
cd apps/client
bun run build

# Return to root directory
cd ../..

# Build the admin application
echo "Building admin application..."
cd apps/admin
bun run build

# Return to root directory
cd ../..

# Check for sensitive information
echo "Checking for sensitive information..."
echo "Please review the PRE_PRODUCTION_CHECKLIST.md file and ensure all items are addressed."

# Prompt for confirmation
read -p "Have you completed all items in the pre-production checklist? (y/n) " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]
then
    echo "Deployment aborted. Please complete the pre-production checklist first."
    exit 1
fi

echo "===== Deployment Ready ====="
echo "Your application is now ready for production deployment."
echo "Next steps:"
echo "1. Upload the built files to your production server"
echo "2. Set up your production environment variables"
echo "3. Start the server with 'bun run --cwd apps/server start'"
