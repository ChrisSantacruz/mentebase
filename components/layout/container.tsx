import { cn } from "@/lib/utils";

const sizeClass = {
  /** 1120px — grids, primary content */
  content: "max-w-content",
  /** 580px — long-form reading */
  editorial: "max-w-editorial",
  /** 520px — CTA inner */
  cta: "max-w-cta",
  /** Full bleed within section */
  full: "max-w-none",
} as const;

export type ContainerSize = keyof typeof sizeClass;

export interface ContainerProps {
  children: React.ReactNode;
  size?: ContainerSize;
  className?: string;
  /** Center horizontally within parent */
  center?: boolean;
}

/**
 * Horizontal layout constraint with responsive page margins.
 * Desktop 80px · tablet 40px · mobile 20px (grid system).
 */
export function Container({
  children,
  size = "content",
  className,
  center = true,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "w-full px-5 md:px-10 xl:px-20",
        sizeClass[size],
        center && "mx-auto",
        className,
      )}
    >
      {children}
    </div>
  );
}
