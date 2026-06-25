import Link from "next/link";
import { SITE, FOOTER_LINKS } from "@/lib/constants";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

function FooterLink({
  href,
  label,
  external,
}: {
  href: string;
  label: string;
  external?: boolean;
}) {
  const className = cn(
    "text-body-sm text-ink-secondary hover:text-ink-primary",
    "transition-colors duration-[var(--duration-fast)]",
    "focus-ring rounded-sm",
  );

  if (external) {
    return (
      <a
        href={href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
      >
        {label} ↗
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-elevated py-section-footer">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="shrink-0">
            <Link
              href="/"
              className="font-display text-heading-sm text-ink-primary focus-ring rounded-sm"
            >
              {SITE.name}
            </Link>
            <p className="mt-1 text-body-sm text-ink-secondary">{SITE.tagline}</p>
          </div>

          <nav
            aria-label="Enlaces del sitio"
            className="flex flex-wrap gap-x-6 gap-y-3"
          >
            {FOOTER_LINKS.map((link) => (
              <FooterLink key={link.href} {...link} />
            ))}
          </nav>

          <span className="shrink-0 text-caption text-ink-secondary tabular-nums">
            {SITE.copyright}
          </span>
        </div>
      </Container>
    </footer>
  );
}
