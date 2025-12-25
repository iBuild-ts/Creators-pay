# CreatorPay - Merchant of Record Platform for Creators

A comprehensive payment platform that enables creators to sell digital products and services with integrated payment processing and payout solutions.

## Features

- 🛒 Digital Product Management
- 💳 Multiple Payment Methods
- 🌍 Global Payouts
- 📊 Analytics Dashboard
- 🔒 Secure File Delivery
- 🏦 Merchant of Record Services
- 🚀 API-First Architecture

## Tech Stack

### Frontend
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Shadcn/ui
- React Hook Form
- TanStack Query

### Backend
- Node.js with NestJS
- PostgreSQL
- Redis
- JWT Authentication
- Stripe/PayPal Integration
- AWS S3 for File Storage

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis 6+
- pnpm (recommended)

### Development Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   # Install frontend dependencies
   cd frontend
   pnpm install
   
   # Install backend dependencies
   cd ../backend
   pnpm install
   ```
3. Set up environment variables (see `.env.example`)
4. Run the development servers:
   ```bash
   # Frontend
   cd frontend
   pnpm dev
   
   # Backend (in a new terminal)
   cd backend
   pnpm start:dev
   ```

## Project Structure

```
creator-pay/
├── frontend/           # Next.js frontend application
├── backend/            # NestJS backend application
├── docs/               # Documentation
└── README.md           # Project documentation
```

## License

MIT
