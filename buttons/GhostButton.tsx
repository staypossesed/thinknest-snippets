interface GhostButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

export function GhostButton({ children, onClick }: GhostButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-lg px-4 py-2 text-gray-400 hover:bg-white/5 hover:text-white"
    >
      {children}
    </button>
  );
}
