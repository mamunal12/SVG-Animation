import React from "react";
import { useStore } from "../store/useStore";
import { Sparkles, Play, Palette, ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import { generateSvg, enhancePrompt } from "../lib/gemini";

const STYLES = [
  "minimal line",
  "flat icon",
  "vector art",
  "pixel art",
  "neon glow",
  "hand-drawn",
  "3D illusion",
  "glassmorphism",
  "cyberpunk",
];

const ANIMATIONS = [
  "loop",
  "bounce",
  "rotate",
  "draw-on stroke",
  "multiply",
  "Morph: Inflating Text",
  "Morph: Lines To Text",
  "Morph: Dots To Text",
  "Morph: Shape To Text",
  "Sliding Text Reveal",
  "Sliding Title Reveal [Apple Event]",
  "Cascading Text",
  "Appear",
  "Stretch",
  "Squeeze",
  "Glitch 01: Text Reveal",
  "Glitch 02: Text Reveal",
  "Text Mirror Effect",
  "Blur: Text Scroller",
  "Zero Gravity: Bouncy Words",
  "Bouncy Period",
  "New Blend Modes: Type Blend",
  "New Blend Modes: Color And Text",
  "New Blend Modes: Overlay Poster",
  "New Blend Modes: Mode Showcase",
  "Gradients: Animated List",
  "Gradients: Logo Reveal",
  "Video Title Slide",
  "Motion Design: Looped Text",
  "Countdown: Bold",
  "Wow: Rotate and Scale",
  "Animated Text Messages",
  "The Vault: Card Features",
  "Feature List [Apple Event]",
  "The Edit: Tagline [White]",
  "The Edit: Tagline [Dark]",
  "The Edit: Product Launch",
  "Save The Date",
  "The Route: Cities",
  "The Route: Departures Board",
  "The Route: Logo Reveal",
  "Liquid Text Flow",
  "Elastic Type Bounce",
  "Neon Pulse Text",
  "Kinetic Typography Loop",
  "Magnetic Text Reveal",
  "Ripple Text Distortion",
  "Fragmented Text Build",
  "Orbiting Letter Motion",
  "Digital Scan Text",
  "Waveform Typography",
];

export const Sidebar = () => {
  const { 
    prompt, setPrompt, 
    style, setStyle, 
    animationType, setAnimationType,
    isGenerating, setIsGenerating,
    setSvgCode, addToHistory
  } = useStore();

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    try {
      const svg = await generateSvg(prompt, style, animationType);
      if (svg) {
        setSvgCode(svg);
        addToHistory(svg);
      }
    } catch (error) {
      console.error("Generation failed:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEnhance = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    try {
      const enhanced = await enhancePrompt(prompt);
      if (enhanced) {
        setPrompt(enhanced);
      }
    } catch (error) {
      console.error("Enhancement failed:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-80 border-r border-[var(--color-border)] bg-[var(--color-surface)] p-6 flex flex-col gap-8 overflow-y-auto relative">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-[var(--color-text)]">
            Prompt
          </label>
          <button 
            onClick={handleEnhance}
            disabled={isGenerating || !prompt.trim()}
            className="text-xs font-medium text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] disabled:text-gray-400 transition-colors flex items-center gap-1"
          >
            <Sparkles size={14} />
            Enhance
          </button>
        </div>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your animation..."
          className="basic-input w-full h-32 resize-none"
        />
      </div>

      <div className="space-y-4">
        <label className="text-sm font-semibold text-[var(--color-text)]">
          Style Preset
        </label>
        <div className="grid grid-cols-2 gap-2">
          {STYLES.map((s) => (
            <button
              key={s}
              onClick={() => setStyle(s)}
              className={`text-center px-2 py-2 rounded-md text-xs font-medium transition-all border ${
                style === s 
                  ? "border-[var(--color-primary)] text-[var(--color-primary)] bg-[var(--color-primary)]/5" 
                  : "border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-gray-300 hover:bg-[var(--color-card-bg)] bg-[var(--color-card-bg)]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <label className="text-sm font-semibold text-[var(--color-text)]">
          Animation Type
        </label>
        <div className="relative">
          <select
            value={animationType}
            onChange={(e) => setAnimationType(e.target.value)}
            className="basic-input w-full appearance-none cursor-pointer pr-10"
          >
            {ANIMATIONS.map((a) => (
              <option key={a} value={a}>
                {a.charAt(0).toUpperCase() + a.slice(1)}
              </option>
            ))}
          </select>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
            <ChevronDown size={16} />
          </div>
        </div>
      </div>

      <button
        onClick={handleGenerate}
        disabled={isGenerating || !prompt.trim()}
        className="basic-button-primary w-full py-3 mt-auto"
      >
        {isGenerating ? "Generating..." : "Generate SVG"}
      </button>
    </div>
  );
};
