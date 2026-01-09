"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button
        variant="outline"
        size="icon"
        className="fixed bottom-6 right-6 z-50 h-12 w-12 rounded-full border-0 bg-white/80 shadow-lg backdrop-blur-xl transition-all duration-200 hover:bg-white hover:shadow-xl dark:bg-gray-800/80 dark:hover:bg-gray-800"
      >
        <span className="sr-only">Učitavanje teme</span>
      </Button>
    );
  }

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="fixed bottom-6 right-6 z-50 h-12 w-12 rounded-full border-0 bg-white/80 shadow-lg backdrop-blur-xl transition-all duration-200 hover:bg-white hover:shadow-xl dark:bg-gray-800/80 dark:hover:bg-gray-800"
    >
      <Sun className="h-5 w-5 rotate-0 scale-100 text-amber-500 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-5 w-5 rotate-90 scale-0 text-blue-400 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Promijeni temu</span>
    </Button>
  );
}
