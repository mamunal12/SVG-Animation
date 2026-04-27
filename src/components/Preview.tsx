import React, { useState } from "react";
import { useStore } from "../store/useStore";
import { Maximize2, Minimize2, Grid3X3, Sun, Moon, Share2, Box } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const Preview = () => {
  const { svgCode, isGenerating } = useStore();
  const [bgType, setBgType] = useState<"light" | "dark" | "grid">("grid");
  const [isZoomed, setIsZoomed] = useState(false);

  const bgClasses = {
    light: "bg-white",
    dark: "bg-slate-900",
    grid: "bg-[var(--color-card-bg)] bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] [background-size:20px_20px]",
  };

  return (
    <div className="flex-1 flex flex-col bg-[var(--color-surface)] relative overflow-hidden p-12 transition-colors duration-300">
      <div className="absolute top-8 left-8 flex gap-2 z-10">
        <button
          onClick={() => setBgType("light")}
          className={`p-2 rounded-md border transition-all ${bgType === "light" ? "border-[var(--color-primary)] text-[var(--color-primary)] bg-[var(--color-card-bg)] shadow-sm" : "border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] bg-[var(--color-card-bg)]"}`}
        >
          <Sun size={16} />
        </button>
        <button
          onClick={() => setBgType("dark")}
          className={`p-2 rounded-md border transition-all ${bgType === "dark" ? "border-[var(--color-primary)] text-[var(--color-primary)] bg-[var(--color-card-bg)] shadow-sm" : "border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] bg-[var(--color-card-bg)]"}`}
        >
          <Moon size={16} />
        </button>
        <button
          onClick={() => setBgType("grid")}
          className={`p-2 rounded-md border transition-all ${bgType === "grid" ? "border-[var(--color-primary)] text-[var(--color-primary)] bg-[var(--color-card-bg)] shadow-sm" : "border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] bg-[var(--color-card-bg)]"}`}
        >
          <Grid3X3 size={16} />
        </button>
      </div>

      <div className="absolute top-8 right-8 z-10">
        <button
          onClick={() => setIsZoomed(!isZoomed)}
          className="p-2 rounded-md border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] bg-[var(--color-card-bg)] shadow-sm transition-all"
        >
          {isZoomed ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
        </button>
      </div>

      <div className={`flex-1 flex items-center justify-center transition-all duration-700 border border-[var(--color-border)] rounded-xl relative overflow-hidden shadow-sm ${bgClasses[bgType]}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={isGenerating ? "loading" : "content"}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className={`relative flex items-center justify-center transition-all duration-700 ${isZoomed ? "w-full h-full" : "w-[450px] h-[450px]"}`}
          >
            {isGenerating && (
              <div className="absolute inset-0 flex items-center justify-center bg-[var(--color-card-bg)]/80 backdrop-blur-sm z-20">
                <div className="flex flex-col items-center gap-4">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-10 h-10 border-4 border-[var(--color-primary)] border-t-transparent rounded-full"
                  />
                  <span className="text-sm font-medium text-[var(--color-text)]">Generating SVG...</span>
                </div>
              </div>
            )}
            <div 
              className="w-full h-full flex items-center justify-center p-12"
              dangerouslySetInnerHTML={{ __html: svgCode }}
            />
          </motion.div>
        </AnimatePresence>
      </div>
      
      <div className="mt-8 flex items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full border border-[var(--color-border)] p-0.5 bg-[var(--color-card-bg)] overflow-hidden">
            <img src="https://picsum.photos/seed/avatar/50/50" alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[var(--color-text)]">Untitled Project</p>
            <p className="text-xs text-[var(--color-text-muted)]">Last edited 2 mins ago</p>
          </div>
        </div>
        <div className="flex gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase text-[var(--color-text-muted)] font-bold tracking-wider">Format</span>
            <span className="text-sm text-[var(--color-text)] font-medium">SVG 1.1</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase text-[var(--color-text-muted)] font-bold tracking-wider">Vector</span>
            <span className="text-sm text-[var(--color-primary)] font-medium">Optimized</span>
          </div>
        </div>
      </div>
    </div>
  );
};
