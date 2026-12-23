import type { Metadata } from "next";
import "./globals.css";
import { TuteProvider } from "@/components/TuteProvider";
import { LanguageProvider } from "@/components/LanguageProvider";

const TITLE = "Matías Oviedo - Desarrollador · Software & agentes de IA";
const DESCRIPTION =
  "Desarrollador de software y agentes de IA con Python, TypeScript y AWS. Proyectos en producción, código abierto y evals reales.";

export const metadata: Metadata = {
  metadataBase: new URL("https://matiasoviedo.com.ar"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://matiasoviedo.com.ar",
    siteName: "Matías Oviedo",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    locale: "es_AR",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // El atributo data-theme lo controla ThemeToggle en tiempo de ejecución
    // (leyendo localStorage / prefers-color-scheme). Arranca en "light" acá
    // para que no haya parpadeo raro en el primer render del server.
    <html lang="es" data-theme="light">
      <body>
        <LanguageProvider>
          <TuteProvider>{children}</TuteProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
