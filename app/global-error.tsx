"use client";

/**
 * Global error boundary. Also serves as an explicit replacement for Next's
 * built-in global-error, which Turbopack dev can fail to register in the React
 * Client Manifest. Must render its own <html>/<body>.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="es">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f7f6f3",
          color: "#1c1c1e",
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif",
        }}
      >
        <main style={{ maxWidth: "32rem", padding: "2rem", textAlign: "center" }}>
          <p
            style={{
              fontSize: "0.8rem",
              letterSpacing: "0.04em",
              color: "#75757a",
              marginBottom: "0.75rem",
            }}
          >
            MenteBase
          </p>
          <h1
            style={{
              fontSize: "1.75rem",
              fontWeight: 600,
              lineHeight: 1.2,
              marginBottom: "1rem",
            }}
          >
            Algo se salió de la conversación
          </h1>
          <p style={{ color: "#5a5a5e", lineHeight: 1.6, marginBottom: "2rem" }}>
            Ocurrió un error inesperado. Vuelve a intentarlo en un momento.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              border: "none",
              borderRadius: "0.5rem",
              background: "#5748c6",
              color: "#fff",
              padding: "0.75rem 1.5rem",
              fontSize: "0.95rem",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Reintentar
          </button>
        </main>
      </body>
    </html>
  );
}
