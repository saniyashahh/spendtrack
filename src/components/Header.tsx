
interface HeaderProps {
  title: string;
  onAddTransaction: () => void;
}

export default function Header({ title, onAddTransaction }: HeaderProps) {
  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="mb-8 flex items-center justify-between">
      <div>
        <p className="mb-1 text-sm text-[#7A837D]">{today}</p>
        <h1 className="text-2xl font-semibold text-[#172B27]">
          {title}
        </h1>
      </div>

      <button
        onClick={onAddTransaction}
        className="rounded-lg bg-[#172B27] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#29443B]"
      >
        + Add transaction
      </button>
    </header>
  );
}
