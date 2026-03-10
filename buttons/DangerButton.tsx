interface DangerButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

export function DangerButton({ children, onClick }: DangerButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-lg bg-red-500/20 px-4 py-2 text-red-400 hover:bg-red-500/30"
    >
      {children}
    </button>
  );
}
