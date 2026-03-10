interface LoadingButtonProps {
  children: React.ReactNode;
  loading?: boolean;
  onClick?: () => void;
}

export function LoadingButton({ children, loading, onClick }: LoadingButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="rounded-lg bg-purple-600 px-4 py-2 text-white disabled:opacity-70"
    >
      {loading ? (
        <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
      ) : (
        children
      )}
    </button>
  );
}
