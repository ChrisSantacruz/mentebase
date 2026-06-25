import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Mascota MenteBase — the lila blob with the field helmet.
 * Brand signature (Duo / Octocat tier), not decoration. Used with restraint.
 */
const POSES = {
  meditando: {
    src: "/mascota/mentebase-meditando.png",
    /** Source asset is ~square. */
    width: 820,
    height: 820,
    defaultAlt: "Mascota de MenteBase meditando",
  },
  saludo: {
    src: "/mascota/mentebase-saludo.png",
    width: 940,
    height: 1040,
    defaultAlt: "Mascota de MenteBase saludando",
  },
} as const;

export type MascotPose = keyof typeof POSES;

export interface MascotProps {
  pose?: MascotPose;
  /** Rendered width in px (height keeps aspect ratio). */
  size?: number;
  priority?: boolean;
  className?: string;
  /** Pass empty string when purely decorative beside descriptive text. */
  alt?: string;
}

export function Mascot({
  pose = "meditando",
  size = 360,
  priority = false,
  className,
  alt,
}: MascotProps) {
  const p = POSES[pose];
  const height = Math.round((p.height / p.width) * size);

  return (
    <Image
      src={p.src}
      alt={alt ?? p.defaultAlt}
      width={size}
      height={height}
      priority={priority}
      sizes={`${size}px`}
      data-full-opacity
      className={cn("h-auto w-full select-none", className)}
    />
  );
}
