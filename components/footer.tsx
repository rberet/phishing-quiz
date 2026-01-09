"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-gradient-to-b from-white to-gray-50 border-t border-google-border mt-auto">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link
              href="/"
              className="flex items-center gap-3 w-fit hover:opacity-80 transition-opacity"
            >
              <Image
                src="/logo-footer-retina-1.png"
                alt="RTVL Logo"
                width={150}
                height={50}
                className="h-12 w-auto"
              />
            </Link>
            <p className="text-google-text-secondary text-sm leading-relaxed">
              Edukacijski program za zaposlenike Radio Televizije Lukavac.
              Naučite prepoznati phishing napade.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-google-text-primary font-semibold text-sm mb-4 uppercase tracking-wider">
              Navigacija
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/quiz"
                  className="text-google-text-secondary hover:text-google-blue transition-colors text-sm"
                >
                  Pokreni Test
                </Link>
              </li>
              <li>
                <Link
                  href="/learn"
                  className="text-google-text-secondary hover:text-google-blue transition-colors text-sm"
                >
                  Nauči o Phishingu
                </Link>
              </li>
              <li>
                <Link
                  href="/leaderboard"
                  className="text-google-text-secondary hover:text-google-blue transition-colors text-sm"
                >
                  Ljestvica
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-google-text-primary font-semibold text-sm mb-4 uppercase tracking-wider">
              Resursi
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/learn"
                  className="text-google-text-secondary hover:text-google-blue transition-colors text-sm"
                >
                  Edukativni Sadržaj
                </Link>
              </li>
              <li>
                <a
                  href="https://rberet.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-google-text-secondary hover:text-google-blue transition-colors text-sm"
                >
                  O Redberet
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="text-google-text-secondary hover:text-google-blue transition-colors text-sm"
                >
                  Admin Panel
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-google-text-primary font-semibold text-sm mb-4 uppercase tracking-wider">
              Kontakt
            </h3>
            <div className="space-y-3">
              <p className="text-google-text-secondary text-sm">
                Imate pitanja o sigurnosti?
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="mailto:rberet@rberet.com"
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-google-blue/10 text-google-blue hover:bg-google-blue hover:text-white transition-all"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-google-blue/10 text-google-blue hover:bg-google-blue hover:text-white transition-all"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-google-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-google-text-secondary text-sm text-center md:text-left">
              © {new Date().getFullYear()} RTVL Sigurnost. Razvio{" "}
              <a
                href="https://rberet.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-google-text-primary hover:text-google-blue transition-colors"
              >
                Redberet
              </a>
              .
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="text-google-text-secondary hover:text-google-blue transition-colors text-sm"
              >
                Privatnost
              </Link>
              <Link
                href="/terms"
                className="text-google-text-secondary hover:text-google-blue transition-colors text-sm"
              >
                Uvjeti Korištenja
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
