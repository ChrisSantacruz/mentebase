import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import { themeInitScript } from "@/lib/theme-script";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Navbar, Footer } from "@/components/layout";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "MenteBase — Psicología cotidiana, en dos voces",
    template: "%s · MenteBase",
  },
  description:
    "Un espacio de diálogo donde dos voces analizan la vida cotidiana para comprender —no señalar— lo que ocurre en la mente. Psicología clara, sin tecnicismos.",
  applicationName: "MenteBase",
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "MenteBase",
    title: "MenteBase — Psicología cotidiana, en dos voces",
    description:
      "Dos voces analizando la vida cotidiana para comprender lo que ocurre en la mente. 17 conversaciones de psicología, sin tecnicismos.",
    images: [
      {
        url: "/mascota/mentebase-meditando.png",
        width: 820,
        height: 820,
        alt: "Mascota lila de MenteBase",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${fontVariables} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full bg-canvas text-ink-primary font-sans">
        <a href="#main-content" className="skip-link focus-ring">
          Saltar al contenido
        </a>
        <ThemeProvider>
          <Navbar />
          <div id="main-content" className="flex min-h-[calc(100vh-4rem)] flex-col">
            {children}
          </div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
