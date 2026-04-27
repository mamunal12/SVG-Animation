import React from "react";
import { Box, Sun, Moon } from "lucide-react";
import { useStore } from "../store/useStore";

export const TopBar = () => {
  const { theme, toggleTheme } = useStore();

  return (
    <header className="h-16 border-b border-[var(--color-border)] bg-[var(--color-card-bg)] flex items-center px-8 justify-between shrink-0 relative z-50 transition-colors duration-300">
      <div className="flex items-center gap-12">
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="w-8 h-8 bg-[var(--color-primary)] rounded-md flex items-center justify-center text-white transition-all">
            <Box size={18} />
          </div>
          <h1 className="font-bold text-lg tracking-tight text-[var(--color-text)]">
            SVG <span className="text-[var(--color-primary)]">Animator</span>
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-md border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface)] transition-all"
          title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
        >
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        <div className="w-8 h-8 rounded-full border border-[var(--color-border)] flex items-center justify-center cursor-pointer hover:border-[var(--color-primary)] transition-all overflow-hidden">
          <img 
            src="https://picsum.photos/seed/user/100/100" 
            alt="User" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </header>
  );
};
