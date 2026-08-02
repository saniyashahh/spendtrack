# Personal Finance Dashboard

A responsive personal finance dashboard built with React, TypeScript and Vite. The application reads transaction data from a CSV file and provides insights into income, expenses and spending trends.

## Features

- Sort transactions by date and amount
- Filter transactions by category and date range
- Summary cards for Total Income, Total Expenses and Net Balance
- Spending breakdown by category (Donut Chart)
- Monthly spending trend (Line Chart)
- Paginated transaction table
- Loading and empty states
- Responsive design for desktop and mobile

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Recharts
- PapaParse

## Running the project

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

## Data

The application reads transaction data from the provided `transactions.csv` file. No backend or database is required.