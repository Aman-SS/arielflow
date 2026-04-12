import React from "react";
import { Info, AlertCircle, CheckCircle2, Lightbulb } from "lucide-react";

export function Callout({ children, type = "info", title }: { children: React.ReactNode; type?: "info" | "warning" | "success" | "tip"; title?: string }) {
  const styles = {
    info: "bg-blue-500/10 dark:bg-blue-500/5 border-blue-500/30 dark:border-blue-500/20 text-blue-700 dark:text-blue-400",
    warning: "bg-yellow-500/10 dark:bg-yellow-500/5 border-yellow-500/30 dark:border-yellow-500/20 text-yellow-700 dark:text-yellow-400",
    success: "bg-emerald-500/10 dark:bg-emerald-500/5 border-emerald-500/30 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400",
    tip: "bg-accent/10 dark:bg-accent/5 border-accent/30 dark:border-accent/20 text-accent",
  };

  const icons = {
    info: <Info className="w-5 h-5 transition-transform" />,
    warning: <AlertCircle className="w-5 h-5 transition-transform" />,
    success: <CheckCircle2 className="w-5 h-5 transition-transform" />,
    tip: <Lightbulb className="w-5 h-5 transition-transform" />,
  };

  return (
    <div className={`p-6 rounded-2xl border flex gap-4 my-8 items-start line-height-relaxed not-prose ${styles[type]}`}>
      <div className="shrink-0 mt-0.5">{icons[type]}</div>
      <div className="space-y-1">
        {title && <strong className="block text-sm font-black uppercase tracking-widest mb-1">{title}</strong>}
        <div className="text-sm font-medium dark:font-normal leading-relaxed text-inherit">{children}</div>
      </div>
    </div>
  );
}

export function Step({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return (
    <div className="relative pl-12 pb-12 border-l border-foreground/10 last:pb-0 last:border-0 ml-4 group not-prose">
      <div className="absolute left-[-16px] top-0 w-8 h-8 rounded-full bg-background border border-foreground/10 flex items-center justify-center text-xs font-bold text-muted group-hover:border-accent group-hover:text-accent transition-all">
        {number}
      </div>
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-foreground mt-0">{title}</h3>
        <div className="text-foreground/80 leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

export function CodeBlock({ code, language }: { code: string, language?: string }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-foreground/10 bg-foreground/[0.02] my-8 shadow-xl not-prose">
       <div className="flex justify-between items-center px-6 py-4 border-b border-foreground/10 bg-foreground/[0.03]">
          <div className="flex gap-1.5">
             <div className="w-2.5 h-2.5 rounded-full bg-red-500/30" />
             <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/30" />
             <div className="w-2.5 h-2.5 rounded-full bg-green-500/30" />
          </div>
          <span className="text-[10px] font-black tracking-widest text-muted uppercase">{language || "Code"}</span>
       </div>
       <pre className="p-8 text-sm overflow-x-auto text-foreground/80 font-mono leading-relaxed">
          <code>{code}</code>
       </pre>
    </div>
  );
}
