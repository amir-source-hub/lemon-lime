# Lime & Lemon — The Citrus Experience

An interactive web application exploring the wonderful world of citrus fruits — their science, history, recipes, and surprising facts.

## Features

- **Interactive Citrus Journey** — Discover limes and lemons through multiple themed sections
- **Dark/Light Theme** — Toggle between themes with persistent preference
- **Responsive Design** — Built with Tailwind CSS for all devices
- **Rich Components** — Utilizes Radix UI for accessible UI primitives

## Tech Stack

- **React** (v18) with **Vite** (v6)
- **Tailwind CSS** with custom citrus-themed color palette
- **Radix UI** components
- **React Query** for data fetching
- **React Router** for navigation

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view in your browser.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint errors |
| `npm run typecheck` | Run TypeScript type check |

## Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   └── citrus/       # Citrus-themed components
├── pages/            # Application pages
├── hooks/            # Custom React hooks
├── lib/              # Utilities and context providers
└── api/              # API client configuration
```

## Custom Theme Colors

- **lime**: `#A4EB30` (primary accent)
- **lemon**: `#F9E219` (secondary accent)
- **deep-green**: `#0F2D0B` (dark backgrounds)
- **cream**: `#FFFDF0` (light backgrounds)
- **zest-orange**: `#FF8C00` (emphasis)

## License

MIT