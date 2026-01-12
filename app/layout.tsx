import "./globals.css";
import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import ErrorBoundary from "@/components/error-boundary";
import { logger } from "@/lib/logging";

// Initialize logging
logger.info("Application starting", {
  version: process.env.npm_package_version || "1.0.0",
  environment: process.env.NODE_ENV,
  timestamp: new Date().toISOString(),
});

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "RTVL Sigurnost | Phishing Edukacija",
  description:
    "Možete li prepoznati phishing napad? Testirajte svoju sposobnost prepoznavanja phishing napada uz interaktivni test namijenjen zaposlenicima Radio Televizije Lukavac.",
  keywords: [
    "phishing",
    "sigurnost",
    "test",
    "edukacija",
    "cyber sigurnost",
    "RTVL",
    "Radio Televizija Lukavac",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hr" suppressHydrationWarning>
      <body
        className={`${roboto.className} min-h-screen flex flex-col bg-white`}
        suppressHydrationWarning
      >
        <ThemeProvider>
          <ErrorBoundary>
            {/* Skip to content link for accessibility */}
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-google-blue focus:text-white focus:rounded-lg focus:outline-none"
            >
              Preskoči na sadržaj
            </a>
            <Navbar />
            <main id="main-content" className="flex-1" role="main">
              {children}
            </main>
            <Footer />
            <Toaster />
          </ErrorBoundary>
        </ThemeProvider>
      </body>
    </html>
  );
}
