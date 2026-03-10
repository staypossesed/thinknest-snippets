interface OutlineButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

export function OutlineButton({ children, onClick }: OutlineButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-lg border border-white/20 px-4 py-2 text-white hover:bg-white/10"
    >
      {children}
    </button>
  );
}
