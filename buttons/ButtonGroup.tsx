interface ButtonGroupProps {
  children: React.ReactNode;
}

export function ButtonGroup({ children }: ButtonGroupProps) {
  return (
    <div className="flex gap-2" role="group">
      {children}
    </div>
  );
}
