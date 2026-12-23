interface SidebarProps {
  activePage: string;
  onPageChange: (page: string) => void;
}

const navigation = [
  { label: "Overview", icon: "◫" },
  { label: "Transactions", icon: "⇄" },
  { label: "Analytics", icon: "▥" },
  { label: "Budgets", icon: "◷" },
];

export default function Sidebar({
  activePage,
  onPageChange,
}: SidebarProps) {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-[#172B27] px-5 py-7 lg:flex">
      <div className="mb-12 flex items-center gap-3 px-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#B5C9B8] font-semibold text-[#172B27]">
          ST
        </div>
        <span className="text-xl font-semibold tracking-wide text-[#F5F3ED]">
          SpendTrack
        </span>
      </div>

      <p className="mb-4 px-3 text-xs font-medium uppercase tracking-widest text-[#82958B]">
        Workspace
      </p>

      <nav className="space-y-1">
        {navigation.map((item) => {
          const isActive = activePage === item.label;

          return (
            <button
              key={item.label}
              onClick={() => onPageChange(item.label)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition ${
                isActive
                  ? "bg-[#30473E] font-medium text-[#F5F3ED]"
                  : "text-[#B5C2BA] hover:bg-[#263D34] hover:text-white"
              }`}
            >
              <span className="w-5 text-center text-base">
                {item.icon}
              </span>
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-[#35483F] pt-5">
        <button className="w-full rounded-lg px-3 py-3 text-left text-sm text-[#B5C2BA] transition hover:bg-[#263D34]">
          Settings
        </button>

        <div className="mt-5 flex items-center gap-3 px-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B5C9B8] text-sm font-semibold text-[#172B27]">
            U
          </div>
          <div>
            <p className="text-sm font-medium text-[#F5F3ED]">
              My Account
            </p>
            <p className="text-xs text-[#82958B]">
              Personal workspace
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}