import { create } from "zustand";

interface SvgState {
  svgCode: string;
  prompt: string;
  style: string;
  animationType: string;
  isGenerating: boolean;
  theme: "light" | "dark";
  history: string[];
  setSvgCode: (code: string) => void;
  setPrompt: (prompt: string) => void;
  setStyle: (style: string) => void;
  setAnimationType: (type: string) => void;
  setIsGenerating: (isGenerating: boolean) => void;
  toggleTheme: () => void;
  addToHistory: (code: string) => void;
}

export const useStore = create<SvgState>((set) => ({
  svgCode: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <circle cx="100" cy="100" r="40" fill="#3b82f6">
    <animate attributeName="r" values="40;50;40" dur="2s" repeatCount="indefinite" />
  </circle>
</svg>`,
  prompt: "",
  style: "minimal line",
  animationType: "loop",
  isGenerating: false,
  theme: "light",
  history: [],
  setSvgCode: (code) => set({ svgCode: code }),
  setPrompt: (prompt) => set({ prompt }),
  setStyle: (style) => set({ style }),
  setAnimationType: (type) => set({ animationType: type }),
  setIsGenerating: (isGenerating) => set({ isGenerating }),
  toggleTheme: () => set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
  addToHistory: (code) => set((state) => ({ history: [code, ...state.history].slice(0, 10) })),
}));
