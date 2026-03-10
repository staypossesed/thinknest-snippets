type ButtonSize = "sm" | "md" | "lg";

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg"
};

interface ButtonSizesProps {
  children: React.ReactNode;
  size?: ButtonSize;
  onClick?: () => void;
}

export function ButtonSizes({ children, size = "md", onClick }: ButtonSizesProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-lg bg-purple-600 ${sizeClasses[size]} text-white hover:bg-purple-500`}
    >
      {children}
    </button>
  );
}
