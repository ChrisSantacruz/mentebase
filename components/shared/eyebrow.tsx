import { cn } from "@/lib/utils";

export interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
  as?: "p" | "span";
}

/**
 * Editorial section label — sentence case only, never uppercase via CSS.
 * Signature: restrained tracking, secondary ink, no pill/chip (anti-SaaS).
 */
export function Eyebrow({ children, className, as: Tag = "p" }: EyebrowProps) {
  return (
    <Tag
      className={cn(
        "text-label font-sans font-medium text-ink-secondary",
        "tracking-normal normal-case",
        "mb-4",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
