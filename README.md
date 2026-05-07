# XCOIN Trading Dashboard

A professional-grade cryptocurrency and stock token trading interface built with React, Vite, and Tailwind CSS. This dashboard features real-time price simulations, interactive charts, and a robust order management system.

![XCOIN Dashboard Mockup](https://images.unsplash.com/photo-1611974715853-2b3ef7c0209c?auto=format&fit=crop&q=80&w=1200)

## Features

- **Real-time Charting**: Interactive price action visualization using Recharts.
- **Dynamic Order Book**: Live bid/ask spread tracking with simulated depth.
- **Unified Account View**: Monitor balances, open orders, and trade history in a single interface.
- **Responsive Layout**: Optimized for both desktop and mobile trading.
- **Smart Trading Panel**: Quick execution for Buy/Sell orders with volume controls.
- **RWA Integration**: Support for Real World Asset (RWA) tokens and regular crypto pairs.

## Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS 4
- **State Management**: Zustand
- **Animations**: Motion (formerly Framer Motion)
- **Icons**: Lucide React
- **UI Components**: Shadcn UI + Base UI

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/xcoin-trading-dashboard.git
   cd xcoin-trading-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## Development

The application is configured to run on port 3000 by default.

```bash
npm run dev
```

To build for production:

```bash
npm run build
```

## License

MIT License - feel free to use this project for your own trading applications.
