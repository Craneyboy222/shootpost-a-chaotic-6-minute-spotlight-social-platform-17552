#!/bin/bash

# Build script

echo "Building application..."

# Clean previous builds
rm -rf build

# Build the frontend
npm run build

# Transpile the backend code
npx babel src --out-dir build --copy-files

echo "Build complete."
