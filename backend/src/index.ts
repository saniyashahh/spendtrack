import "dotenv/config";
import express from "express";
import cors from "cors";
import prisma from "./lib/prisma";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health-check API
app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "Finance Dashboard API is running!",
  });
});

// Get all transactions
app.get("/api/transactions", async (req, res) => {
  try {
    const transactions = await prisma.transaction.findMany({
      orderBy: {
        date: "desc",
      },
    });

    res.json({
      status: "success",
      data: transactions,
    });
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

    const transaction = await prisma.transaction.create({
      data: {
        date: new Date(date),
        category,
        merchant,
        amount: Number(amount),
        description,
      },
    });

    res.status(201).json({
      status: "success",
      data: transaction,
    });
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

    await prisma.transaction.delete({
      where: { id },
    });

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

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});