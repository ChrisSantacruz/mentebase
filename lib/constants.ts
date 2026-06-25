import { CHANNEL_HANDLE, CHANNEL_URL } from "./catalog";

export const SITE = {
  name: "MenteBase",
  tagline: "Psicología cotidiana, en dos voces",
  handle: CHANNEL_HANDLE,
  youtube: CHANNEL_URL,
  copyright: `© ${new Date().getFullYear()} MenteBase`,
} as const;

export const NAV_LINKS = [
  { href: "#temas", label: "Temas" },
  { href: "#test", label: "Test" },
  { href: "#episodios", label: "Episodios" },
  { href: "#dos-voces", label: "Sobre" },
] as const;

export const FOOTER_LINKS = [
  { href: "#temas", label: "Temas" },
  { href: "#test", label: "Test" },
  { href: "#episodios", label: "Episodios" },
  { href: "#dos-voces", label: "Sobre" },
  { href: CHANNEL_URL, label: "YouTube", external: true },
] as const;
