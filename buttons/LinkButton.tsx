interface LinkButtonProps {
  children: React.ReactNode;
  href: string;
}

export function LinkButton({ children, href }: LinkButtonProps) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-purple-400 underline-offset-4 hover:bg-white/5 hover:text-purple-300 hover:underline"
    >
      {children}
    </a>
  );
}
