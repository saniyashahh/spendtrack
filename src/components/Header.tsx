
interface HeaderProps {
  title: string;
  onAddTransaction: () => void;
  showAddTransaction?: boolean;
}

export default function Header({
  title,
  onAddTransaction,
  showAddTransaction = true,
}: HeaderProps) {
  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="mb-8 flex items-center justify-between gap-4">
      <div>
        <p className="mb-1 text-sm text-[#7A837D]">{today}</p>
        <h1 className="text-2xl font-semibold text-[#172B27]">
          {title}
        </h1>
      </div>

      {showAddTransaction && (
        <button
          onClick={onAddTransaction}
          className="shrink-0 rounded-xl bg-[#172B27] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#29443B]"
        >
          + Add transaction
        </button>
      )}
    </header>
  );
}
