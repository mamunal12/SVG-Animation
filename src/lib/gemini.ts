import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn("GEMINI_API_KEY is not defined. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export async function enhancePrompt(prompt: string): Promise<string> {
  const systemInstruction = `
    You are a creative prompt engineer for SVG generation.
    Your task is to take a simple user prompt and enhance it with descriptive details that will lead to a better SVG illustration.
    Focus on:
    - Composition (centered, balanced)
    - Style (minimal, geometric, organic)
    - Colors (vibrant, muted, specific hex codes if appropriate)
    - Animation details (smooth, rhythmic)
    
    Keep the enhanced prompt concise (max 2 sentences).
    Return ONLY the enhanced prompt text.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Enhance this prompt: ${prompt}`,
      config: {
        systemInstruction,
      },
    });

    return response.text?.trim() || prompt;
  } catch (error) {
    console.error("Enhancement failed:", error);
    throw error;
  }
}

export async function generateSvg(prompt: string, style: string, animationType: string): Promise<string> {
  const systemInstruction = `
    You are an expert SVG illustrator and animator.
    Your goal is to generate clean, optimized, and animated SVG code based on user prompts.
    
    STRICT RULES:
    1. Return ONLY valid SVG code. No markdown, no explanations.
    2. Use viewBox="0 0 200 200" unless otherwise specified.
    3. Keep shapes centered and optimized.
    4. Use reusable groups <g> where appropriate.
    5. Add animation using CSS keyframes (inside <style>) or SMIL (<animate>, <animateTransform>).
    6. Ensure all IDs are unique and descriptive.
    7. The SVG should be production-ready.
    8. If the user specifies a style (e.g., "minimal line", "neon glow"), apply it using appropriate strokes, fills, and filters.
    9. If the user specifies an animation type, implement it precisely, especially for text elements:
       - "loop": Continuous seamless animation of shapes or text.
       - "bounce": Elastic vertical or scale bouncing.
       - "rotate": Continuous 360-degree rotation.
       - "draw-on stroke": Animate stroke-dashoffset to "draw" the lines or text outlines.
       - "multiply": Repeated elements, ghosting effects, or staggered clones of text.
       - "Morph" effects (Inflating, Lines, Dots, Shape): Smooth path transitions using <animate> on 'd' attributes.
       - "Reveal" effects (Sliding, Cascading, Appear): Motion-based entrance/exit using opacity and transform.
       - "Glitch" effects: Digital distortion with rapid shifts in position, color, or using <clipPath>.
       - "Blur" effects: Motion blur simulation using <feGaussianBlur> with animated stdDeviation.
       - "Dynamic/Physics" (Zero Gravity, Bouncy): Mimic physics with floating or elastic bouncing.
       - "Blend Modes": Use <feBlend> or CSS mix-blend-mode for design-driven visual styles.
       - "Gradients": Animate <linearGradient> or <radialGradient> stops for modern brand styles.
       - "Cinematic/Promo": Bold, large-scale animations like video title slides or bold countdowns.
       - "UI/Product Style": Mimic app interfaces (e.g., text messages, feature cards).
       - "Branding/Campaign": Elegant tagline reveals or product launch styles.
       - "Conceptual/Thematic": Story-based animations like departures boards or city routes.
       - "New Variations": 
         - Liquid Text Flow: Fluid, wavy motion.
         - Elastic Type Bounce: Overshooting scale animations.
         - Neon Pulse Text: Glowing stroke/fill intensity shifts.
         - Kinetic Typography Loop: Rhythmic, typographic motion.
         - Magnetic Text Reveal: Elements snapping into place.
         - Ripple Text Distortion: Wave-like displacement.
         - Fragmented Text Build: Pieces assembling into text.
         - Orbiting Letter Motion: Characters moving in circular paths.
         - Digital Scan Text: Horizontal/vertical line reveal.
         - Waveform Typography: Text reacting to a frequency-like wave.
    10. For text animations, prefer using <text> elements or converted <path> elements if complex morphing is required.
  `;

  const fullPrompt = `
    User Prompt: ${prompt}
    Style Preset: ${style}
    Animation Type: ${animationType}
    
    Generate the SVG now.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: fullPrompt,
      config: {
        systemInstruction,
      },
    });

    let svgCode = response.text || "";
    // Clean up markdown if the model ignored instructions
    svgCode = svgCode.replace(/```svg/g, "").replace(/```/g, "").trim();
    return svgCode;
  } catch (error) {
    console.error("SVG Generation failed:", error);
    throw error;
  }
}
