import React from "react";
import Editor from "@monaco-editor/react";
import { useStore } from "../store/useStore";
import { Code, Copy, Download, Check } from "lucide-react";

export const CodeEditor = () => {
  const { svgCode, setSvgCode } = useStore();
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(svgCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([svgCode], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "animated-icon.svg";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-[450px] border-l border-[var(--color-border)] bg-[var(--color-card-bg)] flex flex-col transition-colors duration-300">
      <div className="h-14 border-b border-[var(--color-border)] flex items-center px-6 justify-between bg-[var(--color-card-bg)] sticky top-0 z-10 transition-colors duration-300">
        <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-text)]">
          <Code size={16} className="text-[var(--color-primary)]" />
          Source Code
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-primary)] hover:bg-[var(--color-surface)] rounded-md transition-all"
            title="Copy Code"
          >
            {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
          </button>
          <button
            onClick={handleDownload}
            className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-primary)] hover:bg-[var(--color-surface)] rounded-md transition-all"
            title="Download SVG"
          >
            <Download size={16} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden m-4 border border-[var(--color-border)] rounded-lg relative group transition-colors duration-300">
        <Editor
          height="100%"
          defaultLanguage="xml"
          theme="vs-dark"
          value={svgCode}
          onChange={(value) => setSvgCode(value || "")}
          options={{
            minimap: { enabled: false },
            fontSize: 13,
            lineNumbers: "on",
            scrollBeyondLastLine: false,
            automaticLayout: true,
            padding: { top: 16 },
            backgroundColor: "#1e1e1e",
            fontFamily: "JetBrains Mono, monospace",
            renderLineHighlight: "none",
            scrollbar: {
              vertical: "hidden",
              horizontal: "hidden"
            }
          }}
        />
      </div>
    </div>
  );
};
