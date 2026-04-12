"use client";
import React, { useEffect, useRef, useState } from "react";
import mermaid from "mermaid";
import { useTheme } from "next-themes";

interface MermaidProps {
  chart: string;
  id?: string;
  className?: string;
  onReady?: () => void;
}

export default function Mermaid({ chart, id = "mermaid-diagram", className = "", onReady }: MermaidProps) {
  const { resolvedTheme } = useTheme();
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const isInitialRender = useRef(true);

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: resolvedTheme === "dark" ? "dark" : "default",
      securityLevel: "loose",
      fontFamily: "Inter, sans-serif",
      themeVariables: {
        darkMode: resolvedTheme === "dark",
        primaryColor: resolvedTheme === "dark" ? "#D136FE" : "#9333ea",
        primaryTextColor: resolvedTheme === "dark" ? "#fff" : "#000",
        primaryBorderColor: resolvedTheme === "dark" ? "#D136FE" : "#9333ea",
        lineColor: resolvedTheme === "dark" ? "#ffffff33" : "#00000033",
        secondaryColor: resolvedTheme === "dark" ? "#1e293b" : "#f1f5f9",
        tertiaryColor: resolvedTheme === "dark" ? "#0f172a" : "#f8fafc",
      }
    });
  }, [resolvedTheme]);

  useEffect(() => {
    const renderChart = async () => {
      if (!chart) {
        setSvg("");
        return;
      }

      try {
        setError(null);
        // Generate a unique ID for each render to avoid conflicts
        const uniqueId = `mermaid-${Math.random().toString(36).substring(2, 9)}`;
        const { svg: renderedSvg } = await mermaid.render(uniqueId, chart);
        setSvg(renderedSvg);
        if (onReady) onReady();
      } catch (err: any) {
        console.error("Mermaid rendering failed:", err);
        setError(err.message || "Failed to render diagram");
        if (onReady) onReady();
      }
    };

    // Small delay to ensure mermaid is initialized
    const timer = setTimeout(() => {
      renderChart();
    }, 100);

    return () => clearTimeout(timer);
  }, [chart, resolvedTheme]);

  if (error) {
    return (
      <div className={`p-4 border border-red-500/20 rounded-xl bg-red-500/5 text-red-500 text-xs font-mono max-w-md mx-auto ${className}`}>
        <p className="font-bold mb-2">Diagram Error:</p>
        <p className="whitespace-pre-wrap">{error}</p>
      </div>
    );
  }

  return (
    <div 
      className={`mermaid-container flex items-center justify-center ${className}`}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
