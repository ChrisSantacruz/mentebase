import type { SectionSpacingKey } from "@/lib/tokens";
import { cn } from "@/lib/utils";

const sectionPaddingClass: Record<SectionSpacingKey, string> = {
  hero: "py-section-hero",
  episode: "py-section-episode",
  categories: "py-section-categories",
  contentHub: "py-section-hub",
  libraryPreview: "py-section-library",
  about: "py-section-about",
  personality: "py-section-personality",
  cta: "py-section-cta",
  footer: "py-section-footer",
};

const variantClass = {
  default: "bg-canvas text-ink-primary",
  muted: "bg-surface-muted text-ink-primary",
  inverse: "bg-inverse text-inverse-foreground",
} as const;

export type SectionVariant = keyof typeof variantClass;

export interface SectionProps {
  children: React.ReactNode;
  /** Maps to Premiumization section rhythm — adjacent sections use different keys */
  spacing: SectionSpacingKey;
  variant?: SectionVariant;
  className?: string;
  id?: string;
  "aria-label"?: string;
}

/**
 * Vertical section shell with theme surface and governed padding rhythm.
 */
export function Section({
  children,
  spacing,
  variant = "default",
  className,
  id,
  "aria-label": ariaLabel,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn(
        "w-full",
        variantClass[variant],
        sectionPaddingClass[spacing],
        className,
      )}
    >
      {children}
    </section>
  );
}
