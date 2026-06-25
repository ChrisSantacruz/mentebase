import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "inverse";
type ButtonSize = "sm" | "md" | "lg";

const sizeClass: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-body-sm gap-1.5",
  md: "px-6 py-3 text-body-md gap-2",
  lg: "px-7 py-3.5 text-body-md gap-2",
};

/** Base — shared by every variant. Sheen + spring press live here. */
const baseClass = cn(
  "group/btn relative inline-flex select-none items-center justify-center overflow-hidden",
  "rounded-full font-medium whitespace-nowrap isolate",
  "transition-[transform,box-shadow,background-color,border-color,color]",
  "duration-[var(--duration-fast)] ease-[var(--ease-editorial)]",
  "focus-ring active:scale-[0.97]",
);

const variantClass: Record<ButtonVariant, string> = {
  primary: cn(
    "text-white",
    "bg-[linear-gradient(135deg,var(--accent),var(--accent-hover))]",
    "shadow-[0_10px_28px_-8px_rgba(124,58,237,0.55),inset_0_1px_0_0_rgba(255,255,255,0.18)]",
    "hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-8px_rgba(124,58,237,0.65),inset_0_1px_0_0_rgba(255,255,255,0.25)]",
  ),
  secondary: cn(
    "text-ink-primary",
    "border border-border bg-surface/70 backdrop-blur-sm",
    "shadow-[0_2px_10px_-4px_rgba(45,32,64,0.12)]",
    "hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent hover:bg-accent-soft",
  ),
  inverse: cn(
    "text-inverse",
    "bg-[linear-gradient(135deg,#ffffff,#efeafe)]",
    "shadow-[0_10px_28px_-10px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.6)]",
    "hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-10px_rgba(0,0,0,0.5)]",
  ),
};

/** Diagonal light sweep on hover — the "magic". */
function Sheen() {
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-0 -translate-x-[120%]",
        "bg-[linear-gradient(110deg,transparent_30%,rgba(255,255,255,0.45)_50%,transparent_70%)]",
        "transition-transform duration-700 ease-[var(--ease-editorial)]",
        "group-hover/btn:translate-x-[120%] motion-reduce:hidden",
      )}
    />
  );
}

interface CommonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  /** Trailing icon, animates on hover */
  icon?: React.ReactNode;
}

type ButtonAsButton = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  href: string;
  external?: boolean;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function Inner({
  children,
  icon,
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <>
      <Sheen />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
        {icon && (
          <span
            aria-hidden
            className="transition-transform duration-[var(--duration-fast)] group-hover/btn:translate-x-0.5"
          >
            {icon}
          </span>
        )}
      </span>
    </>
  );
}

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "lg",
    className,
    icon,
  } = props;

  const classes = cn(baseClass, sizeClass[size], variantClass[variant], className);

  if ("href" in props && props.href !== undefined) {
    const { href, external } = props;
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          data-button
          className={classes}
        >
          <Inner icon={icon}>{children}</Inner>
        </a>
      );
    }
    return (
      <Link href={href} data-button className={classes}>
        <Inner icon={icon}>{children}</Inner>
      </Link>
    );
  }

  const {
    children: _c,
    variant: _v,
    size: _s,
    className: _cn,
    icon: _i,
    ...rest
  } = props as ButtonAsButton;

  return (
    <button {...rest} data-button className={classes}>
      <Inner icon={icon}>{children}</Inner>
    </button>
  );
}
