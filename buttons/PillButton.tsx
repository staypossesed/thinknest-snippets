interface PillButtonProps {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}

export function PillButton({ children, active, onClick }: PillButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm transition-colors ${
        active ? "bg-purple-500/20 text-purple-300" : "text-gray-400 hover:bg-white/10 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}
