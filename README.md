
# Personal Finance Dashboard

A full-stack personal finance dashboard built with React, TypeScript, Node.js, Express and PostgreSQL. The application allows users to manage financial transactions, track income and expenses, and visualize spending patterns through interactive charts and summaries.

## Features

- **Financial Overview** – View total income, expenses and net balance.
- **Transaction Management** – Add and delete transactions.
- **Interactive Charts** – Visualize spending breakdown by category and monthly spending trends.
- **Transaction Filtering** – Filter transactions by category and date range.
- **Transaction Sorting** – Sort transactions by date and amount.
- **Paginated Transaction Table** – Browse transactions in an organized table.
- **Persistent Data Storage** – Store and retrieve transactions using PostgreSQL.
- **REST API** – Backend API for retrieving, creating and deleting transactions.
- **Responsive Interface** – Clean dashboard layout designed for different screen sizes.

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
- PostgreSQL

### Tools
- Git & GitHub
- Postman
- npm

## Project Structure

```text
finance-dashboard/
│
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

Make sure you have the following installed:

- Node.js
- npm
- PostgreSQL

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

Navigate to the backend directory:

```bash
cd backend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `backend` directory:

```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/finance_dashboard"
```

Replace `USERNAME` and `PASSWORD` with your local PostgreSQL credentials.

### 5. Set up the database

Run the following commands inside the backend directory:

```bash
npx prisma migrate dev
npx prisma generate
```

### 6. Start the backend

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 7. Start the frontend

Open a new terminal in the project root directory:

```bash
npm run dev
```

Vite will provide the local frontend URL, usually:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/transactions` | Retrieve all transactions |
| POST | `/api/transactions` | Create a transaction |
| DELETE | `/api/transactions/:id` | Delete a transaction |

## Database

The application uses PostgreSQL for persistent transaction storage, with Prisma ORM for database queries and schema management.

Each transaction stores:

- Transaction ID
- Date
- Category
- Merchant
- Amount
- Description
- Creation timestamp
- Last updated timestamp

## Production Build

To create a production build of the frontend:

```bash
npm run build
```

## Future Improvements

- Dedicated transaction management page
- Search and advanced filtering
- Edit existing transactions
- Advanced financial analytics
- AI-powered spending insights
- Budget planning and expense recommendations

## Author

**Saniya Shah**

GitHub: [@saniyashahh](https://github.com/saniyashahh)
