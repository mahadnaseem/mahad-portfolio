#!/bin/bash

# ============================================
# Mahad Portfolio — Project Setup Script
# ============================================
# Run this ONCE to scaffold the Next.js project
# After this, you can fire up Claude Code
# ============================================

set -e

echo ""
echo "=========================================="
echo "  Mahad Portfolio — Setting Up Project"
echo "=========================================="
echo ""

# Step 1: Check prerequisites
echo "[1/5] Checking prerequisites..."

if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Install it first:"
    echo "   https://nodejs.org/ (LTS version recommended)"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js 18+ required. You have $(node -v)"
    exit 1
fi
echo "   ✅ Node.js $(node -v)"

if ! command -v git &> /dev/null; then
    echo "❌ Git not found. Install it first."
    exit 1
fi
echo "   ✅ Git $(git --version | cut -d' ' -f3)"

# Step 2: Initialize Next.js
echo ""
echo "[2/5] Creating Next.js project..."
npx create-next-app@latest . \
    --typescript \
    --tailwind \
    --eslint \
    --app \
    --src-dir \
    --import-alias "@/*" \
    --use-npm \
    --no-turbopack

# Step 3: Install additional dependencies
echo ""
echo "[3/5] Installing additional packages..."
npm install framer-motion
npm install -D @types/node

# Step 4: Set up git identity (local to this repo)
echo ""
echo "[4/5] Configuring git..."
git add -A
git commit -m "Initial Next.js scaffold with Tailwind + TypeScript"

echo ""
echo "[5/5] Done! Project is ready."
echo ""
echo "=========================================="
echo "  NEXT STEPS"
echo "=========================================="
echo ""
echo "  1. Start Claude Code:"
echo "     claude"
echo ""
echo "  2. Give it this prompt:"
echo "     Build my portfolio website following the CLAUDE.md spec"
echo "     and using the frontend-design skill. Start with the hero"
echo "     section and overall layout, then build out each section."
echo ""
echo "  3. To preview locally:"
echo "     npm run dev"
echo "     → Open http://localhost:3000"
echo ""
echo "  4. To deploy to Vercel:"
echo "     npx vercel"
echo ""
echo "=========================================="
