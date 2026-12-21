# Personal Finance Dashboard

A full-stack personal finance management dashboard built with React, TypeScript and Node.js. It helps users track income and expenses, visualize spending patterns, and manage transactions through an interactive interface backed by a PostgreSQL database.

## Features

- **Financial Overview** – View total income, expenses and net balance.
- **Transaction Management** – Add and delete transactions.
- **Spending Breakdown** – Visualize expenses across categories using donut charts.
- **Monthly Spending Trends** – Track spending patterns over time with line charts.
- **Transaction Filtering** – Filter records by category and date range.
- **Transaction Sorting** – Sort transactions by date and amount.
- **Paginated Transaction Table** – Browse transaction records efficiently.
- **Persistent Storage** – Store transaction data in PostgreSQL.
- **Responsive UI** – Clean interface designed for desktop and mobile screens.

## Tech Stack

### Frontend
- React 19
- TypeScript
- Vite
- Tailwind CSS
- Recharts

### Backend
- Node.js
- Express.js
- TypeScript
- Prisma ORM

### Database
- PostgreSQL

### Development Tools
- Git & GitHub
- Postman
- npm

## Project Structure

```text
finance-dashboard/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   └── src/
│       ├── lib/
│       └── index.ts
│
├── src/
│   ├── components/
│   ├── hooks/
│   ├── types/
│   └── App.tsx
│
├── public/
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- PostgreSQL
- npm

### 1. Clone the repository

```bash
git clone https://github.com/saniyashahh/personal-finance-dashboard.git
cd personal-finance-dashboard
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory:

```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/finance_dashboard"
```

Replace `USERNAME` and `PASSWORD` with your PostgreSQL credentials.

### 4. Set up the database

```bash
npx prisma migrate dev
```

Generate the Prisma Client if needed:

```bash
npx prisma generate
```

### 5. Start the backend

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 6. Start the frontend

Open another terminal in the project root:

```bash
npm run dev
```

Vite will provide the frontend development URL in your terminal.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/transactions` | Retrieve transactions |
| POST | `/api/transactions` | Create a transaction |
| DELETE | `/api/transactions/:id` | Delete a transaction |

## Future Improvements

- Edit existing transactions
- Dedicated transaction management page
- Advanced financial analytics
- AI-powered spending insights
- Budget planning and expense alerts
- Data import and export

## License

This project is developed for learning and portfolio purposes.
