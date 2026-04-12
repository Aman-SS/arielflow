"use client";
import React from "react";
import { LayoutGrid, Box, Code, FileText, Lock } from "lucide-react";

export default function Sidebar({ isLoggedIn = true }: { isLoggedIn?: boolean }) {
  const tools = [
    { icon: <LayoutGrid className="w-4 h-4" />, name: "SPACE", active: true },
    { icon: <Box className="w-4 h-4" />, name: "NODES" },
    { icon: <Code className="w-4 h-4" />, name: "LOGIC" },
    { icon: <FileText className="w-4 h-4" />, name: "FILES", locked: !isLoggedIn }
  ];

  return (
    <aside className="absolute left-6 top-1/2 -translate-y-1/2 glass border-foreground/10 rounded-full p-1.5 flex flex-col gap-1.5 shadow-2xl z-20">
      {tools.map((tool) => (
        <button 
          key={tool.name} 
          className={`w-10 h-10 flex items-center justify-center rounded-full transition-all group relative cursor-pointer 
            ${tool.active 
              ? 'bg-accent text-white dark:bg-accent/20 dark:text-accent shadow-xl dark:shadow-[0_0_15px_var(--accent-glow)] scale-110' 
              : 'text-foreground/80 hover:text-foreground hover:bg-foreground/10'
            }`}
        >
          {tool.locked ? (
            <div className="relative">
              <div className="opacity-70">{tool.icon}</div>
              <Lock className="w-3 h-3 absolute -top-1.5 -right-1.5 text-accent" />
            </div>
          ) : tool.icon}
        </button>
      ))}
    </aside>
  );
}
