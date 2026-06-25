"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { useScrollPosition } from "@/hooks/use-scroll-position";
import { Container } from "@/components/layout/container";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/shared/button";
import { cn } from "@/lib/utils";

function NavLink({
  href,
  label,
  onNavigate,
}: {
  href: string;
  label: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={cn(
        "relative text-body-sm transition-colors duration-[var(--duration-fast)]",
        "focus-ring rounded-sm py-1",
        "after:absolute after:bottom-0 after:left-0 after:h-px after:w-full",
        "after:origin-center after:scale-x-0 after:bg-accent",
        "after:transition-transform after:duration-[var(--duration-fast)]",
        "hover:after:scale-x-100",
        isActive
          ? "font-medium text-ink-primary after:scale-x-100"
          : "text-ink-secondary hover:text-ink-primary",
      )}
    >
      {label}
    </Link>
  );
}

function SubscribeButton({ className }: { className?: string }) {
  return (
    <Button
      href={SITE.youtube}
      external
      size="sm"
      className={className}
    >
      Suscribirse
    </Button>
  );
}

function SearchTrigger() {
  return (
    <button
      type="button"
      data-button
      className={cn(
        "hidden items-center gap-2 rounded-md px-3 py-1.5",
        "text-body-sm text-ink-secondary",
        "transition-colors duration-[var(--duration-fast)]",
        "hover:bg-surface-muted hover:text-ink-primary",
        "focus-ring md:inline-flex",
      )}
      aria-label="Buscar — disponible próximamente"
      aria-disabled="true"
      tabIndex={-1}
    >
      <span>Buscar</span>
      <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-caption text-ink-tertiary">
        ⌘K
      </kbd>
    </button>
  );
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

function MobileDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[var(--z-overlay)] lg:hidden">
      <button
        type="button"
        className="absolute inset-0 bg-inverse/40 backdrop-blur-sm"
        aria-label="Cerrar menú"
        onClick={onClose}
        tabIndex={-1}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        className={cn(
          "absolute right-0 top-0 flex h-full w-[min(100%,20rem)] flex-col",
          "border-l border-border bg-canvas p-6 shadow-lg",
          "outline-none",
        )}
      >
        <div className="mb-8 flex items-center justify-between">
          <span className="font-display text-heading-sm text-ink-primary">
            {SITE.name}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="text-body-sm text-ink-secondary hover:text-ink-primary focus-ring rounded-sm p-1"
            aria-label="Cerrar"
          >
            Cerrar
          </button>
        </div>

        <nav className="flex flex-col gap-6" aria-label="Principal">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.href} {...link} onNavigate={onClose} />
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-4 pt-8">
          <ThemeToggle />
          <SubscribeButton className="w-full text-center" />
        </div>
      </div>
    </div>
  );
}

export function Navbar() {
  const { isScrolled, hasShadow } = useScrollPosition();
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-[var(--z-sticky)] w-full",
          "border-b transition-[background-color,box-shadow,border-color]",
          "duration-[var(--duration-fast)]",
          isScrolled
            ? "border-border bg-canvas/95"
            : "border-transparent bg-canvas/90",
          hasShadow && "shadow-sm",
          "backdrop-blur-xl",
        )}
      >
        <Container>
          <div className="flex h-16 items-center justify-between gap-6">
            <Link
              href="/"
              className="font-display text-heading-sm text-ink-primary focus-ring shrink-0 rounded-sm"
            >
              {SITE.name}
            </Link>

            <nav
              aria-label="Principal"
              className="hidden items-center gap-8 lg:flex"
            >
              {NAV_LINKS.map((link) => (
                <NavLink key={link.href} {...link} />
              ))}
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <ThemeToggle compact className="hidden sm:inline-flex" />
              <SubscribeButton className="hidden sm:inline-flex" />
              <button
                type="button"
                className={cn(
                  "inline-flex items-center justify-center rounded-md p-2",
                  "text-ink-secondary hover:text-ink-primary",
                  "focus-ring lg:hidden",
                )}
                aria-label="Abrir menú"
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                onClick={() => setMobileOpen(true)}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden
                >
                  <path d="M3 6h14M3 10h14M3 14h14" />
                </svg>
              </button>
            </div>
          </div>
        </Container>
      </header>

      <div id="mobile-nav-drawer">
        <MobileDrawer open={mobileOpen} onClose={closeMobile} />
      </div>
    </>
  );
}
