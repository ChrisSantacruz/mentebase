"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { themeLabels } from "@/lib/accessibility";
import { cn } from "@/lib/utils";

export function ThemeToggle({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const baseClass = cn(
    "group/toggle inline-flex items-center justify-center rounded-full",
    "border border-transparent bg-transparent text-ink-secondary",
    "transition-[transform,background-color,border-color,color]",
    "duration-[var(--duration-fast)] ease-[var(--ease-editorial)]",
    "hover:border-border hover:bg-accent-soft hover:text-accent",
    "focus-ring active:scale-[0.95]",
    compact ? "h-9 w-9" : "gap-2 px-3.5 py-2 text-body-sm",
    className,
  );

  if (!mounted) {
    return (
      <span
        className={cn(baseClass, "opacity-0")}
        aria-hidden="true"
      />
    );
  }

  const isDark = resolvedTheme === "dark";
  const toggle = () => setTheme(isDark ? "light" : "dark");
  const label = isDark ? themeLabels.light : themeLabels.dark;

  return (
    <button
      type="button"
      onClick={toggle}
      data-button
      className={baseClass}
      aria-label={`Cambiar a ${label}`}
      title={`Cambiar a ${label}`}
    >
      <span className="transition-transform duration-[var(--duration-normal)] ease-[var(--ease-editorial)] group-hover/toggle:rotate-[18deg]">
        {isDark ? <SunIcon /> : <MoonIcon />}
      </span>
      {!compact && <span>{label}</span>}
    </button>
  );
}

function SunIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
    </svg>
  );
}
