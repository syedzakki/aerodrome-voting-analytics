# Quick Setup Guide

## React Landing Page Setup

1. **Install dependencies:**
```bash
cd website
pnpm install
```

2. **Start the React development server:**
```bash
pnpm dev
```

The landing page will be available at `http://localhost:3000`

## Existing Dashboard Setup

The existing vanilla JS dashboard can still be accessed:

1. **Start a simple HTTP server:**
```bash
cd website
python3 -m http.server 8000
# or
npx http-server -p 8000
```

2. **Access the dashboard:**
```
http://localhost:8000/dashboard.html
# or
http://localhost:8000/index.html
```

## Running Both Simultaneously

You can run both the React landing page and the dashboard at the same time:
- Landing page: `http://localhost:3000` (React/Vite)
- Dashboard: `http://localhost:8000` (Vanilla JS)

The landing page includes navigation links to the dashboard.

## Building for Production

To build the React landing page:
```bash
pnpm build
```

The built files will be in the `dist/` directory.

