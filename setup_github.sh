#!/bin/bash
# GitHub Repository Setup Script
# Usage: ./setup_github.sh YOUR_GITHUB_USERNAME YOUR_REPO_NAME

if [ -z "$1" ] || [ -z "$2" ]; then
    echo "Usage: ./setup_github.sh YOUR_GITHUB_USERNAME YOUR_REPO_NAME"
    echo "Example: ./setup_github.sh johndoe aerodrome-voting-analytics"
    exit 1
fi

GITHUB_USERNAME=$1
REPO_NAME=$2

echo "🚀 Setting up GitHub repository..."
echo "Repository: https://github.com/${GITHUB_USERNAME}/${REPO_NAME}"

cd /Users/mahmoodazeezsyed/Documents/Envio

# Check if git user is configured
if [ -z "$(git config user.name)" ]; then
    echo "⚠️  Git user.name is not configured."
    echo "Please run: git config --global user.name 'Your Name'"
    exit 1
fi

if [ -z "$(git config user.email)" ]; then
    echo "⚠️  Git user.email is not configured."
    echo "Please run: git config --global user.email 'your.email@example.com'"
    exit 1
fi

# Stage all files
echo "📦 Staging files..."
git add .

# Create initial commit
echo "💾 Creating initial commit..."
git commit -m "Initial commit: Aerodrome Voting Analytics with Envio HyperIndex

- Envio HyperIndex configuration and event handlers
- React landing page with modern UI/UX
- Analytics dashboard for Aerodrome voting data
- GraphQL schema and queries
- Dark/light mode support
- Responsive design"

# Set main branch
git branch -M main

# Add remote
echo "🔗 Adding GitHub remote..."
git remote add origin https://github.com/${GITHUB_USERNAME}/${REPO_NAME}.git 2>/dev/null || git remote set-url origin https://github.com/${GITHUB_USERNAME}/${REPO_NAME}.git

# Push to GitHub
echo "⬆️  Pushing to GitHub..."
git push -u origin main

echo ""
echo "✅ Success! Your repository is now on GitHub:"
echo "   https://github.com/${GITHUB_USERNAME}/${REPO_NAME}"
