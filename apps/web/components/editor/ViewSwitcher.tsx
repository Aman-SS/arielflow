"use client";
import React from "react";

interface ViewSwitcherProps {
  activeMode: string;
  setActiveMode: (mode: string) => void;
}

export default function ViewSwitcher({ activeMode, setActiveMode }: ViewSwitcherProps) {
  const modes = ["GRAPH", "EDITOR", "MD"];
  
  return (
    <div className="bg-foreground/5 rounded-full p-1 border border-foreground/10 flex items-center gap-1.5 glass">
      {modes.map((mode) => (
        <button
          key={mode}
          onClick={() => setActiveMode(mode)}
          className={`px-5 py-1.5 rounded-full text-[9px] font-black tracking-widest transition-all cursor-pointer 
            ${activeMode === mode 
              ? 'bg-accent text-white dark:bg-accent/20 dark:text-accent shadow-sm dark:shadow-[0_0_15px_var(--accent-glow)] scale-105' 
              : 'text-muted hover:text-foreground hover:bg-foreground/5'
            }`}
        >
          {mode}
        </button>
      ))}
    </div>
  );
}
