"use client";
import React from "react";
import { ChevronRight, MessageSquare } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  const sidebar = [
    { title: "DOCUMENTATION", items: [
      { name: "Introduction", href: "/docs" },
      { name: "Quick Start", href: "/docs/quick-start" },
      { name: "Core Concepts", href: "/docs/concepts" }
    ]},
    { title: "INTEGRATIONS", items: [
      { name: "Next.js Adapter", href: "/docs/nextjs" },
      { name: "Mermaid Syntax", href: "/docs/mermaid" },
      { name: "React Components", href: "/docs/react" }
    ]},
    { title: "RESOURCES", items: [
      { name: "API Reference", href: "/docs/api" },
      { name: "Changelog", href: "/docs/changelog" },
      { name: "Contributing", href: "/docs/contributing" }
    ]},
  ];

  return (
    <div className="flex flex-col lg:flex-row min-h-screen text-foreground">
      {/* Sidebar */}
      <aside className="w-full lg:w-72 border-r border-foreground/10 px-8 py-10 shrink-0 lg:sticky lg:top-[var(--header-height)] lg:h-[calc(100vh-var(--header-height))] overflow-y-auto hidden lg:block text-foreground">
        <div className="space-y-10">
          {sidebar.map(section => (
            <div key={section.title} className="space-y-4">
              <h4 className="text-[10px] font-black tracking-[0.2em] text-muted uppercase">{section.title}</h4>
              <ul className="space-y-2">
                {section.items.map(item => (
                  <li key={item.name}>
                    <Link 
                      href={item.href}
                      className={`text-sm block py-1 transition-colors hover:text-accent ${pathname === item.href ? 'text-accent font-bold' : 'text-muted hover:text-foreground'}`}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 px-6 lg:px-16 py-12 max-w-5xl mx-auto min-w-0">
        <div className="flex items-center gap-2 text-xs text-muted mb-8">
          <span>Docs</span> <ChevronRight className="w-3 h-3" /> <span className="text-foreground">Page</span>
        </div>
        
        <article className="prose dark:prose-invert prose-indigo max-w-none text-foreground prose-headings:text-foreground prose-p:text-foreground/90 prose-strong:text-foreground prose-li:text-foreground/90 prose-code:text-accent">
          {children}
        </article>
      </main>

      {/* Right TOC Sidebar */}
      <aside className="w-72 px-8 py-10 sticky top-[var(--header-height)] h-[calc(100vh-var(--header-height))] overflow-y-auto hidden xl:block shrink-0">
        <div className="space-y-10">
          <div className="space-y-6">
            <h4 className="text-[10px] font-black tracking-[0.2em] text-foreground uppercase">On This Page</h4>
            <ul className="space-y-4 text-xs font-medium border-l border-foreground/10">
              {["Overview", "Pre-requisites", "Installation", "Configuration"].map((item, i) => (
                <li key={item} className={`pl-4 border-l-2 -ml-[1px] transition-all hover:text-accent ${i === 0 ? 'border-accent text-accent' : 'border-transparent text-muted'}`}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="p-6 rounded-2xl bg-foreground/[0.03] border border-foreground/10 space-y-4">
            <h4 className="font-bold text-sm text-foreground">Need help?</h4>
            <p className="text-xs text-muted leading-relaxed">Join our community Discord for technical support.</p>
            <button className="flex items-center gap-2 text-accent text-xs font-bold hover:gap-3 transition-all">
              <MessageSquare className="w-4 h-4" /> Join Discord ↗
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
