#!/bin/bash

# Test script
echo "Running tests..."

# Run linting
npm run lint

# Run unit and integration tests
npm test

# Check for any security vulnerabilities
npm audit

echo "Testing complete."
