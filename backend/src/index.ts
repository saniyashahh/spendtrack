
import "dotenv/config";
import express from "express";
import cors from "cors";
import prisma from "./lib/prisma";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Health-check API
app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "Finance Dashboard API is running!",
  });
});

// ==============================
// TRANSACTION ROUTES
// ==============================

// Get all transactions
app.get("/api/transactions", async (req, res) => {
  try {
    const transactions = await prisma.transaction.findMany({
      orderBy: { date: "desc" },
    });

    res.json({ status: "success", data: transactions });
  } catch (error) {
    console.error("Error fetching transactions:", error);
    res.status(500).json({
      status: "error",
      message: "Failed to fetch transactions",
    });
  }
});

// Create a new transaction
app.post("/api/transactions", async (req, res) => {
  try {
    const { date, category, merchant, amount, description } = req.body;

    if (!date || !category || !merchant || amount === undefined) {
      return res.status(400).json({
        status: "error",
        message: "Please provide date, category, merchant, and amount",
      });
    }

    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount)) {
      return res.status(400).json({
        status: "error",
        message: "Amount must be a valid number",
      });
    }

    const transaction = await prisma.transaction.create({
      data: {
        date: new Date(date),
        category,
        merchant,
        amount: numericAmount,
        description,
      },
    });

    res.status(201).json({ status: "success", data: transaction });
  } catch (error) {
    console.error("Error creating transaction:", error);
    res.status(500).json({
      status: "error",
      message: "Failed to create transaction",
    });
  }
});

// Delete a transaction
app.delete("/api/transactions/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const transaction = await prisma.transaction.findUnique({
      where: { id },
    });

    if (!transaction) {
      return res.status(404).json({
        status: "error",
        message: "Transaction not found",
      });
    }

    await prisma.transaction.delete({ where: { id } });

    res.json({
      status: "success",
      message: "Transaction deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting transaction:", error);
    res.status(500).json({
      status: "error",
      message: "Failed to delete transaction",
    });
  }
});

// ==============================
// BUDGET ROUTES
// ==============================

// Get all budgets
app.get("/api/budgets", async (req, res) => {
  try {
    const budgets = await prisma.budget.findMany({
      orderBy: [{ year: "desc" }, { month: "desc" }],
    });

    res.json({
      status: "success",
      data: budgets,
    });
  } catch (error) {
    console.error("Error fetching budgets:", error);

    res.status(500).json({
      status: "error",
      message: "Failed to fetch budgets",
    });
  }
});

// Create a budget
app.post("/api/budgets", async (req, res) => {
  try {
    const { category, month, year, amount } = req.body;

    if (!category || month === undefined || year === undefined || amount === undefined) {
      return res.status(400).json({
        status: "error",
        message: "Please provide category, month, year, and amount",
      });
    }

    const numericMonth = Number(month);
    const numericYear = Number(year);
    const numericAmount = Number(amount);

    if (
      !Number.isInteger(numericMonth) ||
      numericMonth < 1 ||
      numericMonth > 12 ||
      !Number.isInteger(numericYear) ||
      numericYear < 2000 ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0
    ) {
      return res.status(400).json({
        status: "error",
        message: "Please provide a valid month, year, and positive budget amount",
      });
    }

    const existingBudget = await prisma.budget.findFirst({
      where: {
        category,
        month: numericMonth,
        year: numericYear,
      },
    });

    if (existingBudget) {
      return res.status(409).json({
        status: "error",
        message: "A budget already exists for this category and month",
      });
    }

    const budget = await prisma.budget.create({
      data: {
        category,
        month: numericMonth,
        year: numericYear,
        amount: numericAmount,
      },
    });

    res.status(201).json({
      status: "success",
      data: budget,
    });
  } catch (error) {
    console.error("Error creating budget:", error);

    res.status(500).json({
      status: "error",
      message: "Failed to create budget",
    });
  }
});

// Update a budget
app.put("/api/budgets/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { amount } = req.body;

    if (amount === undefined || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      return res.status(400).json({
        status: "error",
        message: "Please provide a valid positive budget amount",
      });
    }

    const existingBudget = await prisma.budget.findUnique({
      where: { id },
    });

    if (!existingBudget) {
      return res.status(404).json({
        status: "error",
        message: "Budget not found",
      });
    }

    const budget = await prisma.budget.update({
      where: { id },
      data: { amount: Number(amount) },
    });

    res.json({
      status: "success",
      data: budget,
    });
  } catch (error) {
    console.error("Error updating budget:", error);

    res.status(500).json({
      status: "error",
      message: "Failed to update budget",
    });
  }
});

app.delete("/api/budgets/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.budget.delete({
      where: { id },
    });

    res.json({
      status: "success",
      message: "Budget deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting budget:", error);

    res.status(500).json({
      status: "error",
      message: "Failed to delete budget",
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
