import "./globals.css";
import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "PhishShield | Kviz o phishing napadima",
  description:
    "Testirajte svoju sposobnost prepoznavanja phishing napada i naučite kako se zaštititi od online prijetnji uz interaktivne lekcije i kvizove.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hr" suppressHydrationWarning>
      <body
        className="min-h-screen flex flex-col font-sans"
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* Skip to content link for accessibility */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-lg focus:outline-none"
          >
            Preskoči na sadržaj
          </a>
          <Navbar />
          <main id="main-content" className="flex-1 pt-20" role="main">
            {children}
          </main>
          <footer className="py-12 glass mt-auto border-t" role="contentinfo">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                {/* Brand Section */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="rounded-lg bg-primary p-1.5 text-primary-foreground">
                      <Shield className="h-5 w-5" />
                    </div>
                    <span className="text-lg font-semibold text-gradient">PhishShield</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Platforma za edukaciju o phishing napadima i kibernetičkoj sigurnosti.
                  </p>
                </div>
                
                {/* Quick Links */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold uppercase tracking-wider">Brzi linkovi</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li><a href="/quiz" className="hover:text-primary transition-colors">Kviz</a></li>
                    <li><a href="/learn" className="hover:text-primary transition-colors">Nauči</a></li>
                    <li><a href="/leaderboard" className="hover:text-primary transition-colors">Ljestvica</a></li>
                  </ul>
                </div>
                
                {/* Info */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold uppercase tracking-wider">O projektu</h3>
                  <p className="text-sm text-muted-foreground">
                    Besplatna obrazovna platforma dizajnirana za poboljšanje svijesti o online sigurnosti.
                  </p>
                </div>
              </div>
              
              <div className="pt-6 border-t border-border text-center">
                <p className="text-sm text-muted-foreground">
                  © {new Date().getFullYear()} PhishShield. Sva prava pridržana.
                </p>
              </div>
            </div>
          </footer>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
