const numberFmt = new Intl.NumberFormat("es-ES");
const dateFmt = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function formatNumber(n: number): string {
  return numberFmt.format(n);
}

/** "8 de junio de 2026" from an ISO date string. */
export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return dateFmt.format(d);
}

/** Compact reproductions label, e.g. "22 reproducciones". */
export function formatViews(n?: number): string | null {
  if (n == null) return null;
  return `${numberFmt.format(n)} ${n === 1 ? "reproducción" : "reproducciones"}`;
}
