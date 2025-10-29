# FinTrack+ Frontend

A React-based personal finance dashboard built with Vite, TypeScript, and TailwindCSS.

## Features

- User authentication (login/register)
- Portfolio management with live asset tracking
- Expense tracking with monthly summaries
- Interactive dashboard with charts
- Profile management

## Project Structure

```
src/
├── api/
│   └── api.js              # Axios API client with JWT auth
├── components/
│   ├── Navbar.jsx          # Navigation component
│   └── Charts.jsx          # Recharts components
├── pages/
│   ├── Login.jsx           # Login page
│   ├── Register.jsx        # Registration page
│   ├── Dashboard.jsx       # Main dashboard with charts
│   ├── Portfolio.jsx       # Portfolio management
│   ├── Expenses.jsx        # Expense tracking
│   └── Profile.jsx         # User profile
├── App.tsx                 # Main app with routing
└── main.tsx                # Entry point
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables in `.env`:
```
VITE_API_BASE_URL=http://localhost:5000
```

3. Start development server:
```bash
npm run dev
```

## API Endpoints

The frontend connects to the following backend endpoints:

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `GET /api/dashboard` - Get dashboard summary
- `GET /api/portfolio` - List portfolio assets
- `POST /api/portfolio` - Add asset
- `DELETE /api/portfolio/:id` - Delete asset
- `GET /api/portfolio/value` - Get portfolio value
- `GET /api/expenses` - List expenses
- `POST /api/expenses` - Add expense
- `GET /api/expenses/monthly` - Get monthly summary

## Technologies

- React 18
- TypeScript
- Vite
- React Router
- Axios
- Recharts
- TailwindCSS
- Lucide React Icons
