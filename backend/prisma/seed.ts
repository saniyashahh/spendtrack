
import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient();

const transactionTemplates = [
  { day: 1, category: "Income", merchant: "Monthly Salary", amount: 45000, description: "Monthly salary credited" },
  { day: 3, category: "Rent/Housing", merchant: "Monthly Rent", amount: -12000, description: "Monthly house rent" },
  { day: 4, category: "Groceries", merchant: "DMart", amount: -2400, description: "Monthly grocery shopping" },
  { day: 6, category: "Transportation", merchant: "Uber", amount: -380, description: "Cab ride" },
  { day: 8, category: "Dining Out", merchant: "Swiggy", amount: -650, description: "Food delivery" },
  { day: 10, category: "Utilities", merchant: "Electricity Board", amount: -1450, description: "Monthly electricity bill" },
  { day: 12, category: "Subscriptions", merchant: "Netflix", amount: -649, description: "Monthly subscription" },
  { day: 14, category: "Shopping", merchant: "Amazon", amount: -2200, description: "Online shopping" },
  { day: 16, category: "Health & Fitness", merchant: "Pharmacy", amount: -850, description: "Medicines and healthcare" },
  { day: 18, category: "Groceries", merchant: "Reliance Smart", amount: -1300, description: "Weekly groceries" },
  { day: 20, category: "Entertainment", merchant: "BookMyShow", amount: -900, description: "Movies and entertainment" },
  { day: 22, category: "Transportation", merchant: "Indian Oil", amount: -1800, description: "Fuel expense" },
  { day: 24, category: "Dining Out", merchant: "Restaurant", amount: -1200, description: "Dinner with friends" },
  { day: 25, category: "Income", merchant: "Freelance Payment", amount: 6500, description: "Freelance project payment" },
  { day: 27, category: "Travel", merchant: "IRCTC", amount: -1600, description: "Travel booking" },
  { day: 28, category: "Shopping", merchant: "Myntra", amount: -1750, description: "Clothing purchase" },
];

const budgetTemplates = [
  { category: "Rent/Housing", amount: 15000 },
  { category: "Groceries", amount: 5000 },
  { category: "Dining Out", amount: 3000 },
  { category: "Transportation", amount: 3500 },
  { category: "Utilities", amount: 2500 },
  { category: "Subscriptions", amount: 1500 },
  { category: "Shopping", amount: 3000 },
  { category: "Health & Fitness", amount: 2500 },
  { category: "Entertainment", amount: 2000 },
  { category: "Travel", amount: 4000 },
];

async function main() {
  const today = new Date();

  const monthlyMultipliers = [1.0, 0.92, 1.15, 0.85, 1.08, 0.95];

  let transactionCount = 0;
  const budgetsToCreate = [];

  for (let offset = 0; offset < 6; offset++) {
    const monthDate = new Date(
      today.getFullYear(),
      today.getMonth() - offset,
      1
    );

    const year = monthDate.getFullYear();
    const month = monthDate.getMonth();
    const multiplier = monthlyMultipliers[offset];

    // Seed transactions
    for (let index = 0; index < transactionTemplates.length; index++) {
      const template = transactionTemplates[index];

      const lastDay = new Date(year, month + 1, 0).getDate();
      const day = Math.min(template.day, lastDay);

      const date = new Date(year, month, day, 12, 0, 0);

      const amount =
        template.amount > 0
          ? template.amount
          : Math.round(template.amount * multiplier);

      const id = `demo-${year}-${String(month + 1).padStart(2, "0")}-${String(index + 1).padStart(2, "0")}`;

      await prisma.transaction.upsert({
        where: { id },
        update: {
          date,
          category: template.category,
          merchant: template.merchant,
          amount,
          description: template.description,
        },
        create: {
          id,
          date,
          category: template.category,
          merchant: template.merchant,
          amount,
          description: template.description,
        },
      });

      transactionCount++;
    }

    // Prepare monthly budgets
    for (const template of budgetTemplates) {
      budgetsToCreate.push({
        category: template.category,
        month: month + 1,
        year,
        amount: Math.round(template.amount * multiplier),
      });
    }
  }

  // Insert budgets without overwriting existing budgets.
  const budgetResult = await prisma.budget.createMany({
    data: budgetsToCreate,
    skipDuplicates: true,
  });

  console.log(`Successfully seeded ${transactionCount} demo transactions.`);
  console.log(`Successfully added ${budgetResult.count} demo budgets.`);
}

main()
  .catch((error) => {
    console.error("Error seeding demo data:", error);
    throw error;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
