# Aerodrome Voting Analytics - React Landing Page

This is the React-based landing page for the Aerodrome Voting Analytics dashboard, featuring beautiful Aceternity UI components and shadcn-style charts.

## Features

- 🎨 **Modern Landing Page** with Aceternity UI background-boxes component
- 📊 **Interactive Charts** using Recharts (shadcn-style) with aerodrome theme
- 🎯 **Real-time Stats** fetched from the GraphQL API
- 🚀 **Fast Development** with Vite and React
- 💅 **Beautiful UI** with Tailwind CSS

## Setup

### Prerequisites

- Node.js v20 (as per project requirements)
- pnpm package manager

### Installation

1. Navigate to the website directory:
```bash
cd website
```

2. Install dependencies:
```bash
pnpm install
```

3. Start the development server:
```bash
pnpm dev
```

The landing page will be available at `http://localhost:3000`

## Project Structure

```
website/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── background-boxes.tsx    # Aceternity UI background boxes
│   │   │   └── chart.tsx                # shadcn-style chart components
│   │   └── landing/
│   │       ├── BackgroundBoxesDemo.tsx  # Hero section with boxes
│   │       └── StatsChart.tsx           # Voting activity chart
│   ├── lib/
│   │   └── utils.ts                     # Utility functions
│   ├── App.tsx                          # Main app component
│   ├── App.css                          # App styles
│   ├── main.tsx                         # React entry point
│   └── index.css                        # Global styles
├── index-react.html                     # HTML entry point
├── vite.config.ts                       # Vite configuration
├── tailwind.config.js                   # Tailwind configuration
└── package.json                         # Dependencies
```

## Components

### BackgroundBoxesDemo
The hero section featuring the animated background boxes from Aceternity UI. Creates a stunning visual effect with interactive colored boxes.

### StatsChart
A line chart showing voting activity trends using Recharts with shadcn-style theming. Uses base blue colors matching the aerodrome theme.

## API Configuration

The landing page fetches stats from the GraphQL API. Update the API endpoint in `src/App.tsx` if needed:

```typescript
const response = await fetch('http://localhost:8080/v1/graphql', {
  // ... config
})
```

## Building for Production

```bash
pnpm build
```

The built files will be in the `dist/` directory.

## Integration with Dashboard

The landing page includes navigation links to the existing dashboard:
- Dashboard: `/dashboard.html`
- Current Voting: `/dashboard.html#current-voting`
- Trends: `/dashboard.html#trends`

## Styling

The project uses:
- **Tailwind CSS** for utility-first styling
- **shadcn/ui** color system for consistent theming
- **Aerodrome theme** with base blue colors (`hsl(217, 91%, 60%)`)

## Development

- Hot module replacement (HMR) is enabled
- TypeScript for type safety
- ESLint and Prettier recommended for code quality

## Notes

- The React landing page runs on port 3000
- The existing vanilla JS dashboard should be served separately (e.g., on port 8000)
- Both can run simultaneously for development

