"use client";
import React from "react";
import { History, Layers, MousePointer2, ZoomIn, ZoomOut, Lock } from "lucide-react";

interface ActionToolbarProps {
  onReset: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  isLoggedIn?: boolean;
}

export default function ActionToolbar({ onReset, onZoomIn, onZoomOut, isLoggedIn = true }: ActionToolbarProps) {
  const tools = [
    { icon: <History className="w-4 h-4" />, label: "History", locked: !isLoggedIn },
    { icon: <Layers className="w-4 h-4" />, label: "Layers", locked: !isLoggedIn },
    { icon: <MousePointer2 className="w-4 h-4" />, label: "Reset View", action: onReset },
    { icon: <ZoomIn className="w-4 h-4" />, label: "Zoom In", action: onZoomIn },
    { icon: <ZoomOut className="w-4 h-4" />, label: "Zoom Out", action: onZoomOut },
  ];

  return (
    <aside className="absolute right-6 top-1/2 -translate-y-1/2 glass border-foreground/10 rounded-full p-1.5 flex flex-col gap-1.5 shadow-2xl z-20">
      {tools.map((tool) => (
        <button 
          key={tool.label}
          onClick={tool.locked ? undefined : tool.action}
          className={`w-10 h-10 flex items-center justify-center rounded-full transition-all group relative
            ${tool.locked ? 'text-foreground/40 cursor-not-allowed' : 'text-foreground/80 hover:text-foreground hover:bg-foreground/10 cursor-pointer'}`}
        >
          {tool.locked ? (
            <div className="relative">
              <div className="opacity-70">{tool.icon}</div>
              <Lock className="w-3 h-3 absolute -top-1.5 -right-1.5 text-accent" />
            </div>
          ) : tool.icon}
          <span className="absolute right-full mr-4 px-2 py-1 rounded bg-foreground text-background text-[8px] font-black opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none uppercase tracking-widest">
            {tool.locked ? `LOCKED: ${tool.label}` : tool.label}
          </span>
        </button>
      ))}
    </aside>
  );
}
