"use client";
import React, { useState, useEffect } from "react";
import { Settings, User, Server, Zap, Crown, LogOut, Shield, ChevronRight } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import Mermaid from "@/components/Mermaid";
import Logo from "@/components/Logo";
import { TransformWrapper, TransformComponent, ReactZoomPanPinchRef } from "react-zoom-pan-pinch";

import { INITIAL_CHART, TEMPLATES } from "./data";
import ViewSwitcher from "@/components/editor/ViewSwitcher";
import Sidebar from "@/components/editor/Sidebar";
import ActionToolbar from "@/components/editor/ActionToolbar";
import AIChatbox from "@/components/editor/AIChatbox";
import TemplateSidebar from "@/components/editor/TemplateSidebar";
import { AVAILABLE_LLM_PROVIDERS } from "@/lib/providers";

export default function EditorPage() {
  const [isLoggedIn] = useState(false); // Mock auth state for demo
  const [activeMode, setActiveMode] = useState("GRAPH");
  const [mdViewMode, setMdViewMode] = useState("BLUEPRINT"); // BLUEPRINT vs SOURCE
  const [chartCode, setChartCode] = useState("");
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isChartReady, setIsChartReady] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const transformComponentRef = React.useRef<ReactZoomPanPinchRef>(null);

  const isEmpty = !chartCode || chartCode.trim() === "";

  const handleStartDemo = () => setChartCode(INITIAL_CHART);

  // Reset chart readiness only when code changes to allow re-centering
  useEffect(() => {
    setIsChartReady(false);
  }, [chartCode]);

  // Ensure centering happens when switching back to GRAPH mode
  useEffect(() => {
    if (activeMode === "GRAPH" && !isChartReady && !isEmpty) {
      const timer = setTimeout(() => {
        transformComponentRef.current?.centerView(1, 200);
        setIsChartReady(true);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [activeMode, isChartReady, chartCode, isEmpty]);

  const handleZoomIn = () => transformComponentRef.current?.zoomIn();
  const handleZoomOut = () => transformComponentRef.current?.zoomOut();
  const handleReset = () => {
    if (transformComponentRef.current) {
      transformComponentRef.current.resetTransform(0);
      setTimeout(() => transformComponentRef.current?.centerView(1, 0), 10);
    }
  };

  const handleSendMessage = async (message: string) => {
    setIsGenerating(true);
    try {
      // Load current settings
      const savedSettings = localStorage.getItem('arielflow_settings');
      const settings = savedSettings ? JSON.parse(savedSettings) : {};
      
      const providerId = settings.llmProvider || 'arielflow-llm';
      
      const config = {
        ollama_url: settings.configs?.ollama_url,
        ollama_model: settings.configs?.ollama_model,
        openai_api_key: settings.configs?.openai_api_key,
        // The API route will prefer these if they exist
        apiKey: settings.configs?.openai_api_key || settings.configs?.anthropic_api_key || settings.configs?.gemini_api_key || settings.configs?.groq_api_key || settings.configs?.huggingface_api_key,
        model: settings.configs?.ollama_model || settings.configs?.openai_model || settings.configs?.anthropic_model || settings.configs?.gemini_model || settings.configs?.groq_model || settings.configs?.huggingface_model
      };

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: message,
          currentCode: chartCode,
          providerId,
          config
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate diagram');
      }

      const { result } = await response.json();
      setChartCode(result);
    } catch (error: any) {
      console.error("Failed to generate diagram:", error);
      // In a real app we'd show a toast here
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 text-foreground flex flex-col overflow-hidden">

      
      {/* Top Toolbar */}
      <header className="h-[52px] border-b border-foreground/10 flex items-center justify-between px-6 glass relative z-50 shrink-0">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-lg font-outfit font-black tracking-tighter text-foreground">
              Ariel<span className="text-accent">Flow</span>
            </span>
          </Link>
          {!isEmpty && <div className="h-4 w-[1px] bg-foreground/10" />}
          <div className="flex flex-col">
            {!isEmpty && (
              <span className="text-[10px] font-black tracking-widest text-muted uppercase leading-none animate-in fade-in duration-700">
                {isLoggedIn ? "Untitled_Project_01" : "Demo_Project"}
              </span>
            )}
            {!isLoggedIn && !isEmpty && (
              <span className="text-[8px] font-black tracking-widest text-accent uppercase mt-1 animate-pulse">● Guest_Session / Unsynced</span>
            )}
          </div>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 hidden md:block">
          {!isEmpty && <ViewSwitcher activeMode={activeMode} setActiveMode={setActiveMode} />}
        </div>

        <div className="flex items-center gap-4 relative">
          <ThemeToggle />
          <Link 
            href="/settings"
            className="p-2 border border-foreground/10 rounded-lg hover:bg-foreground/5 text-muted hover:text-foreground glass cursor-pointer flex items-center justify-center transition-all hover:scale-105 active:scale-95"
            title="Sovereign Settings Console"
          >
            <Settings className="w-4 h-4" />
          </Link>
          
          <div className="relative">
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="w-8 h-8 rounded-full bg-accent/20 border border-accent/20 flex items-center justify-center overflow-hidden hover:bg-accent/30 hover:border-accent/40 transition-all cursor-pointer group"
            >
              <User className="w-4 h-4 text-accent group-hover:scale-110 transition-transform" />
            </button>

            {isProfileOpen && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setIsProfileOpen(false)}
                />
                <div className="absolute right-0 mt-3 w-72 bg-background/80 backdrop-blur-2xl border border-foreground/10 rounded-[2rem] p-6 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] z-50 animate-in fade-in slide-in-from-top-4 duration-500 overflow-hidden">
                  {/* Decorative background glow */}
                  <div className="absolute -top-12 -right-12 w-32 h-32 bg-accent/20 rounded-full blur-[60px] -z-10" />
                  
                  <div className="flex items-center gap-5 mb-8 relative">
                    <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center relative overflow-hidden group/avatar">
                      <User className="w-7 h-7 text-accent" />
                      <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover/avatar:opacity-100 transition-opacity" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-foreground uppercase tracking-widest leading-none">
                        {isLoggedIn ? "Master_Architect" : "Guest_Architect"}
                      </h4>
                      <div className="flex items-center gap-2 mt-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${isLoggedIn ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                        <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">{isLoggedIn ? "Identity_Layer_1" : "Playground_Node"}</span>
                      </div>
                    </div>
                  </div>
                  
                  <nav className="space-y-1.5">
                    {[
                      { label: "Identity Profile", icon: User, href: "/profile" },
                      { label: "Console Settings", icon: Settings, href: "/settings" },
                      { label: "Data Sovereignty", icon: Shield, href: "/settings?tab=privacy" }
                    ].map((item, i) => (
                      <button 
                        key={i}
                        className="w-full text-left px-4 py-3 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] text-muted hover:text-foreground hover:bg-foreground/5 transition-all flex items-center justify-between group"
                      >
                        <span className="flex items-center gap-4">
                          <item.icon className="w-4 h-4 text-muted/40 group-hover:text-accent transition-colors" />
                          {item.label}
                        </span>
                        <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0" />
                      </button>
                    ))}
                  </nav>

                  {!isLoggedIn ? (
                    <div className="mt-8 pt-6 border-t border-foreground/10">
                      <button className="w-full py-4 bg-accent text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] shadow-xl shadow-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all relative overflow-hidden group">
                        <span className="relative z-10 flex items-center justify-center gap-3">
                          <Zap className="w-4 h-4" />
                          Authenticate
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer" />
                      </button>
                      <p className="text-[8px] text-center text-muted-foreground/60 mt-4 uppercase tracking-[0.2em] font-medium leading-relaxed">
                        Authorize to enable <br /> decentralized cloud sync
                      </p>
                    </div>
                  ) : (
                    <div className="mt-8 pt-6 border-t border-foreground/10">
                      <button className="w-full py-4 bg-foreground/5 hover:bg-red-500/10 hover:text-red-500 border border-transparent hover:border-red-500/20 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-3 group">
                        <LogOut className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        Disconnect
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Canvas Area */}
      <main className="flex-1 relative overflow-hidden flex items-stretch">

        <div className="flex-1 relative overflow-hidden flex flex-col">
          
          {/* GRAPH VIEW PANEL */}
          <div className={`absolute inset-0 transition-opacity duration-1000 ${activeMode === "GRAPH" ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
            {isEmpty ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-50 animate-in fade-in zoom-in-95 duration-1000 -translate-y-[50px]">
                {/* Architectural Grid Background for empty state */}
                <div className="absolute inset-0 -z-10 opacity-[0.03] pointer-events-none" 
                  style={{ backgroundImage: 'radial-gradient(circle, var(--foreground) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                
                <div className="w-20 h-20 rounded-full bg-accent/5 border border-accent/10 flex items-center justify-center mb-6 relative">
                   <div className="absolute inset-0 rounded-full bg-accent/10 animate-ping opacity-20" />
                   <Logo className="w-10 h-10 opacity-40 shadow-2xl shadow-accent/20" />
                </div>

                {isLoggedIn ? (
                  <>
                    <h2 className="text-4xl md:text-5xl font-outfit font-black tracking-tight text-foreground mb-3">
                      Architect your <span className="text-accent italic text-5xl md:text-6xl">Vision.</span>
                    </h2>
                    <p className="max-w-md text-muted leading-relaxed font-semibold">
                      Your private workspace is ready. Use the <strong className="text-foreground">Chatbox below</strong> to start generating your logic flows with AI.
                    </p>
                  </>
                ) : (
                  <div className="max-w-2xl w-full flex flex-col items-center">
                    <h2 className="text-4xl md:text-6xl font-outfit font-black tracking-tighter text-foreground mb-4">
                      Plan with <span className="text-accent italic">Authority.</span>
                    </h2>
                    
                    <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-8 opacity-60">
                       {[
                         { t: "Private AI", d: "Local-first" },
                         { t: "Dual-Orchestration", d: "Graph + MD" },
                         { t: "Zero Lock-in", d: "Clean Blueprints" }
                       ].map((f, i) => (
                         <div key={i} className="flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-accent" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-foreground">{f.t}</span>
                            <span className="text-[9px] font-bold text-muted uppercase tracking-tight">{f.d}</span>
                         </div>
                       ))}
                    </div>

                    <div className="flex flex-col items-center gap-4">
                       <p className="max-w-md text-sm font-semibold text-muted leading-relaxed">
                         Your private workspace is ready. Use the <strong className="text-foreground">Chatbox below</strong> to start generating your logic flows, explore features, or see a live demo with AI.
                       </p>
                    </div>
                  </div>
                )}

                <div className="mt-8 flex flex-col items-center gap-4 opacity-40">
                   <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent" />
                   <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground italic">Awaiting AI Instruction</span>
                </div>
              </div>
            ) : (
              <TransformWrapper
                initialScale={1}
                minScale={0.1}
                maxScale={5}
                ref={transformComponentRef}
              >
                <div className="w-full h-full cursor-grab active:cursor-grabbing relative overflow-hidden">
                  <TransformComponent 
                    wrapperClass="!w-full !h-full"
                    contentClass="flex items-center justify-center min-w-full min-h-full"
                  >
                    <div className={`p-20 transition-opacity duration-700 ${isChartReady ? 'opacity-100' : 'opacity-0'}`}>
                      <Mermaid 
                        chart={chartCode} 
                        onReady={() => {
                          // Only center if it hasn't been set yet for current code AND we are in GRAPH mode
                          if (!isChartReady && activeMode === "GRAPH") {
                            // Small timeout to ensure SVG is in DOM and layout is stable
                            setTimeout(() => {
                              transformComponentRef.current?.centerView(1, 0);
                              setIsChartReady(true);
                            }, 50);
                          }
                        }} 
                      />
                    </div>
                  </TransformComponent>
                </div>
              </TransformWrapper>
            )}
          </div>

          {/* EDITOR VIEW PANEL */}
          <div className={`absolute inset-0 transition-all duration-500 overflow-hidden ${activeMode === "EDITOR" ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none translate-y-4 shadow-xl'}`}>
            <div className="h-full flex flex-col items-center justify-start p-6 pt-5">
              <div className="w-full max-w-6xl mb-3 shrink-0 flex justify-between items-center">
                <h2 className="text-[10px] font-black tracking-[0.3em] text-muted uppercase">Logic_Registry / Blueprint_Editor</h2>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  <span className="text-[9px] font-bold text-accent uppercase tracking-widest">Live Sync Active</span>
                </div>
              </div>

              <div className="w-full max-w-6xl bg-background/50 border border-foreground/10 rounded-[2.5rem] glass relative shadow-2xl flex overflow-hidden min-h-[50vh] max-h-[69vh] shrink-0">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
                
                <div className="w-72 border-r border-foreground/10 bg-foreground/[0.02] flex flex-col p-8 overflow-y-auto overflow-x-hidden">
                  <TemplateSidebar templates={TEMPLATES} activeCode={chartCode} onSelect={setChartCode} />
                </div>

                <div className="flex-1 flex flex-col p-10 relative">
                  <div className="flex justify-between items-center mb-6 text-muted/40 border-b border-foreground/5 pb-6">
                    <span className="text-[10px] font-black tracking-widest uppercase">architecture_flow.mermaid</span>
                    <span className="text-[9px]">{chartCode.split('\n').length} LINES</span>
                  </div>

                  <div className="flex-1 flex gap-6 overflow-hidden">
                    <div className="hidden sm:flex flex-col text-right font-mono text-[10px] text-muted/20 select-none pt-1">
                      {Array.from({ length: 40 }).map((_, i) => (
                        <div key={i} className="h-6 leading-6">{i + 1}</div>
                      ))}
                    </div>
                    <textarea
                      value={chartCode}
                      onChange={(e) => setChartCode(e.target.value)}
                      className="flex-1 bg-transparent border-none outline-none font-mono text-sm text-foreground/80 placeholder:text-muted/20 resize-none pt-1 leading-6 selection:bg-accent/20"
                      spellCheck={false}
                      placeholder="Start typing your Mermaid logic..."
                    />
                  </div>

                  <div className="mt-8 pt-6 border-t border-foreground/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-emerald-500/50 shadow-[0_0_8px_rgba(16,185,129,0.3)]" />
                      <span className="text-[8px] font-black text-muted-foreground uppercase tracking-widest">Syntax Validated</span>
                    </div>
                    <span className="text-[8px] font-black text-muted/30 uppercase tracking-widest">UTF-8 / LF / Mermaid_JS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* MD VIEW PANEL */}
          <div className={`absolute inset-0 transition-all duration-500 overflow-auto scrollbar-none ${activeMode === "MD" ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none translate-y-4 shadow-xl'} flex flex-col items-center p-8 pt-5 pb-48`}>
             <div className="mb-6 bg-foreground/5 p-1 rounded-xl border border-foreground/10 flex gap-1 glass shadow-sm">
                <button 
                  onClick={() => setMdViewMode("BLUEPRINT")}
                  className={`px-4 py-1.5 rounded-lg text-[10px] font-black tracking-widest transition-all ${mdViewMode === "BLUEPRINT" ? "bg-foreground text-background shadow-md scale-105" : "text-muted hover:bg-foreground/5"}`}
                >
                  BLUEPRINT
                </button>
                <button 
                  onClick={() => setMdViewMode("SOURCE")}
                  className={`px-4 py-1.5 rounded-lg text-[10px] font-black tracking-widest transition-all ${mdViewMode === "SOURCE" ? "bg-foreground text-background shadow-md scale-105" : "text-muted hover:bg-foreground/5"}`}
                >
                  SOURCE
                </button>
              </div>

              <div className="w-full max-w-3xl bg-background/50 border border-foreground/10 rounded-[2rem] p-12 glass relative shadow-2xl flex flex-col h-fit">
                <div className="absolute top-8 right-12 text-[10px] font-mono text-muted/30 uppercase tracking-[0.3em]">Blueprint_v1.0</div>
                
                {mdViewMode === "BLUEPRINT" ? (
                  <div className="prose dark:prose-invert max-w-none">
                    <h1 className="text-4xl font-black font-outfit tracking-tighter mb-8 text-foreground uppercase border-b border-foreground/10 pb-4">Untitled Project 01</h1>
                    <p className="text-muted-foreground text-lg leading-relaxed italic">
                      This project encapsulates a sovereign AI workflow designed for privacy-first data processing.
                    </p>
                    
                    <div className="my-12 p-8 border border-foreground/10 rounded-3xl bg-foreground/[0.01] glass-no-border not-prose overflow-hidden flex flex-col items-center justify-center">
                      <div className="w-full overflow-x-auto overflow-y-hidden py-4 flex justify-center">
                        <div className="min-w-fit flex justify-center scale-90 sm:scale-100 origin-center">
                          <Mermaid chart={chartCode} />
                        </div>
                      </div>
                      <p className="text-center text-[10px] text-muted uppercase tracking-[0.4em] mt-8 opacity-40">Section 1.1: Logical Architecture Flow</p>
                    </div>

                    <h3 className="font-outfit font-bold text-foreground">Strategic Objectives</h3>
                    <ul>
                      <li>Maintain zero-leakage data sovereignty</li>
                      <li>Standardize architectural blueprints in Markdown</li>
                      <li>Enable AI-verified execution paths</li>
                    </ul>
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col h-full font-mono text-sm">
                    <div className="flex justify-between items-center mb-4 text-muted border-b border-foreground/5 pb-4">
                      <span className="text-[10px] font-black tracking-widest">RAW_BLUEPRINT.MD</span>
                      <span className="text-[9px]">425 BYTES</span>
                    </div>
                    <pre className="text-muted whitespace-pre-wrap flex-1 bg-foreground/[0.02] p-6 rounded-2xl border border-foreground/5 leading-relaxed">
{`# Untitled Project 01

This project encapsulates a private AI workflow designed for privacy-first data processing.

\`\`\`mermaid
${chartCode}
\`\`\`

### Strategic Objectives
- Maintain zero-leakage data privacy
- Standardize architectural blueprints in Markdown
- Enable AI-verified execution paths`}
                    </pre>
                  </div>
                )}
              </div>
          </div>
        </div>

        {!isEmpty && (
          <>
            <Sidebar isLoggedIn={isLoggedIn} />
            <ActionToolbar onReset={handleReset} onZoomIn={handleZoomIn} onZoomOut={handleZoomOut} isLoggedIn={isLoggedIn} />
          </>
        )}
        <AIChatbox isLoggedIn={isLoggedIn} onSendMessage={handleSendMessage} isGenerating={isGenerating} />

        {/* Status Indicators */}
        {!isEmpty && (
          <div className="absolute bottom-6 left-6 font-mono text-[9px] text-muted-foreground uppercase tracking-widest leading-loose transition-all duration-700">
            ACTIVE: 0X4F2E <br />
            RENDER: 12MS
          </div>
        )}
      </main>

      <style jsx global>{`
        /* Hide layout Navbar/Footer when on editor page */
        nav.fixed, footer { display: none !important; }
        main { padding-top: 0 !important; }
      `}</style>
    </div>
  );
}
