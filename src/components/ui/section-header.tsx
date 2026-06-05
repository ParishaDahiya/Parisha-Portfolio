import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  label,
  title,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <RevealOnScroll className={cn("text-center mb-16", className)}>
      <p className="text-sm font-medium text-primary uppercase tracking-widest mb-3">
        {label}
      </p>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
        {title.split(" ").length > 2 ? (
          <>
            {title.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="gradient-text">{title.split(" ").slice(-1)}</span>
          </>
        ) : (
          <span className="gradient-text">{title}</span>
        )}
      </h2>
      {description && (
        <p className="text-muted max-w-2xl mx-auto text-lg">{description}</p>
      )}
    </RevealOnScroll>
  );
}
