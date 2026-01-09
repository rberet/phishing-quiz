"use client";

import Link from "next/link";
import {
  Shield,
  LayoutDashboard,
  Trophy,
  BookOpen,
  Menu,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Kviz", href: "/quiz", icon: Shield },
    { name: "Nauči", href: "/learn", icon: BookOpen },
    { name: "Ljestvica", href: "/leaderboard", icon: Trophy },
    { name: "Admin", href: "/admin", icon: LayoutDashboard },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        isScrolled 
          ? "glass py-3 shadow-lg" 
          : "bg-transparent py-5 md:py-6",
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="rounded-xl bg-primary p-2 text-primary-foreground transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/50">
              <Shield className="h-6 w-6" />
            </div>
            <span className="text-xl md:text-2xl font-bold tracking-tight text-gradient">
              PhishShield
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2 lg:gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-4 lg:px-5 py-2.5 text-sm lg:text-base font-medium transition-all duration-200 rounded-xl",
                  pathname === item.href
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-primary hover:bg-accent",
                )}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <item.icon className="h-4 w-4 lg:h-5 lg:w-5" />
                  {item.name}
                </span>
              </Link>
            ))}
            <div className="ml-2 h-8 w-px bg-border" />
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-xl p-2.5 text-muted-foreground hover:bg-accent hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all duration-200"
              aria-label={
                isMobileMenuOpen ? "Zatvori izbornik" : "Otvori izbornik"
              }
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          role="navigation"
          aria-label="Mobilna navigacija"
          className="absolute top-full left-0 w-full glass md:hidden animate-in slide-in-from-top duration-300 p-6 space-y-3 safe-area-inset shadow-xl"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn(
                "flex items-center gap-4 px-5 py-4 rounded-2xl text-base font-semibold transition-all duration-200",
                pathname === item.href
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "hover:bg-accent hover:pl-6",
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
