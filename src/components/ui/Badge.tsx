interface BadgeProps {
  label: string;
  className?: string;
}

export function Badge({ label, className = "" }: BadgeProps) {
  return (
    <span
      className={`bg-white/90 backdrop-blur-sm px-3 py-1 rounded-sm text-xs font-semibold tracking-wider uppercase text-charcoal ${className}`}
    >
      {label}
    </span>
  );
}
