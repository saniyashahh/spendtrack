export const formatCurrency = (amount: number) =>
  `${amount < 0 ? "-₹" : "+₹"}${Math.abs(amount).toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  })}`;

export const formatDate = (value: string) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};