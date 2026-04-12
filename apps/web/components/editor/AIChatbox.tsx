"use client";
import React, { useState } from "react";
import { Command, ArrowUp, Loader2 } from "lucide-react";
import Logo from "../Logo";

interface AIChatboxProps {
  isLoggedIn?: boolean;
  onSendMessage: (message: string) => Promise<void>;
  isGenerating?: boolean;
}

export default function AIChatbox({ isLoggedIn = true, onSendMessage, isGenerating = false }: AIChatboxProps) {
  const [input, setInput] = useState("");

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isGenerating) return;
    
    const message = input;
    setInput("");
    await onSendMessage(message);
  };

  return (
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-2xl px-6 z-30">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute inset-0 bg-accent/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="relative bg-background/40 backdrop-blur-xl border border-foreground/10 rounded-2xl p-2 flex items-center gap-4 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
          <div className="pl-1">
            <Logo className={`text-accent transition-transform ${isGenerating ? 'animate-pulse' : 'hover:scale-110'}`} />
          </div>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isGenerating}
            placeholder={isLoggedIn ? "Ask AI to refine this flow..." : "Guest Mode: Prototype freely or sign in to sync..."}
            className="bg-transparent flex-1 border-none outline-none text-sm py-2 disabled:opacity-50"
          />
          <div className="flex items-center gap-2 pr-0">
            {!input && !isGenerating && (
              <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded bg-foreground/10 text-[10px] font-black text-muted uppercase tracking-tight">
                <Command className="w-3 h-3" /> + K
              </div>
            )}
            <button 
              type="submit"
              disabled={!input.trim() || isGenerating}
              className="bg-foreground text-background w-10 h-10 rounded-full font-bold flex items-center justify-center shadow-lg hover:bg-accent hover:!text-white transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <Loader2 className="w-4 h-4 animate-spin text-accent" />
              ) : (
                <ArrowUp className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
