"use client";
import React from "react";

interface Template {
  name: string;
  code: string;
}

interface TemplateSidebarProps {
  templates: Template[];
  activeCode: string;
  onSelect: (code: string) => void;
}

import { Box, Workflow, Network, Activity } from "lucide-react";

export default function TemplateSidebar({ templates, activeCode, onSelect }: TemplateSidebarProps) {
  const getIcon = (name: string) => {
    if (name.includes("Flow")) return <Workflow className="w-3.5 h-3.5" />;
    if (name.includes("State")) return <Activity className="w-3.5 h-3.5" />;
    if (name.includes("Sequence")) return <Network className="w-3.5 h-3.5" />;
    return <Box className="w-3.5 h-3.5" />;
  };

  return (
    <div className="w-full flex flex-col gap-2 shrink-0">
      <h3 className="text-[10px] font-black tracking-[0.2em] text-muted uppercase mb-4 px-2 opacity-50">Blueprint Templates</h3>
      <div className="space-y-1">
        {templates.map((t) => {
          const isActive = activeCode === t.code;
          return (
            <button
              key={t.name}
              onClick={() => onSelect(t.code)}
              className={`w-full text-left px-4 py-3 rounded-xl text-[11px] font-bold transition-all border flex items-center gap-3 group glass-no-border ${
                isActive 
                  ? "bg-accent/10 border-accent/30 text-accent shadow-[0_0_15px_rgba(var(--accent-rgb),0.1)]" 
                  : "text-foreground/70 hover:text-foreground hover:bg-foreground/5 border-transparent hover:border-foreground/10"
              }`}
            >
              <div className={`${isActive ? "text-accent" : "text-accent/60 group-hover:text-accent"} transition-colors`}>
                {getIcon(t.name)}
              </div>
              {t.name}
              {isActive && (
                <div className="ml-auto w-1 h-1 rounded-full bg-accent animate-pulse" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
