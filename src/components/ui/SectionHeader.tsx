interface SectionHeaderProps {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  heading,
  subheading,
  align = "center",
  className = "",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center" : "text-left";

  return (
    <div className={`${alignClass} ${className}`}>
      {eyebrow && (
        <span className="text-xs tracking-[0.2em] uppercase text-neutral-500 mb-4 block font-medium">
          {eyebrow}
        </span>
      )}
      <h2 className="font-serif text-4xl text-charcoal">{heading}</h2>
      {subheading && (
        <p className="mt-4 text-neutral-500 text-lg font-light max-w-2xl mx-auto">
          {subheading}
        </p>
      )}
    </div>
  );
}
