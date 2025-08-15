#!/bin/bash

# Setup script for development environment

echo "Setting up development environment..."

# Install dependencies
npm install

# Set up the environment variables
cp .env.example .env

# Run database migrations
./scripts/migrate.sh

# Seed the database
./scripts/seed.sh

echo "Setup complete."
