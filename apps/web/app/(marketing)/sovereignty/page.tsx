"use client";
import React, { useState } from "react";
import { 
  Shield, Server, Zap, Database, Activity, 
  Settings, RefreshCw, Cpu, HardDrive, 
  ExternalLink, CheckCircle2, AlertCircle, Lock,
  Fingerprint, EyeOff, Map, Trash2, ShieldCheck
} from "lucide-react";

export default function SovereigntyDashboard() {
  const [activeProvider, setActiveProvider] = useState("ArielFlow");

  const providers = [
    {
      id: "ArielFlow",
      name: "ArielFlow Integrated",
      icon: <Server className="w-6 h-6" />,
      tag: "MANAGED ENGINE",
      description: "Provisioned and secured by ArielFlow. Zero configuration, high performance logic.",
      status: "Connected",
      stats: { latency: "8ms", throughput: "128 tokens/s", storage: "Managed Mesh" },
      color: "text-accent"
    },
    {
      id: "Sovereign",
      name: "Sovereign Gateway (Ollama)",
      icon: <Cpu className="w-6 h-6" />,
      tag: "AIR-GAPPED",
      description: "Local execution on your hardware. 100% data remains on your physical node.",
      status: "Idle",
      stats: { latency: "12ms", throughput: "45 tokens/s", storage: "Local Host" },
      color: "text-indigo-600 dark:text-indigo-400"
    },
    {
      id: "Hybrid",
      name: "Private Data Sync",
      icon: <Database className="w-6 h-6" />,
      tag: "ENCRYPTED",
      description: "Secure your blueprints in your own Supabase, Neon, or MongoDB instance.",
      status: "Disconnected",
      stats: { latency: "145ms", throughput: "N/A", storage: "Private DB Cluster" },
      color: "text-muted"
    }
  ];

  const controls = [
    { title: "Local-First Priority", desc: "Prioritize local inference nodes (Ollama) to ensure zero data transmission.", icon: HardDrive, active: true },
    { title: "Universal Encryption", desc: "Blueprints are client-side encrypted before cloud persistence using your local key.", icon: Lock, active: true },
    { title: "Biometric Session Lock", desc: "Require system-level authentication for console access after 15m of inactivity.", icon: Fingerprint, active: false },
    { title: "Contextual Scrubbing", desc: "Automatically strip system paths and environment IDs from AI generation prompts.", icon: EyeOff, active: true },
    { title: "Strict Data Residency", desc: "Restrict database operations to specific sovereign regions (EU/Swiss clusters).", icon: Map, active: false },
    { title: "Ephemeral Mode", desc: "Clear all local cache and transient session data automatically on tab closure.", icon: Trash2, active: false }
  ];

  return (
    <div className="py-20 animate-in fade-in duration-700 bg-background relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-accent transition-all">
               <ShieldCheck className="w-5 h-5" />
               <p className="text-xs font-black tracking-[0.4em] uppercase">Security Architecture</p>
            </div>
            <h1 className="text-6xl font-outfit font-black text-foreground tracking-tighter uppercase italic">
              Sovereignty <span className="text-muted/40">&</span> <br />
              <span className="text-foreground">Privacy Console</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl font-medium leading-relaxed">
              Monitor and manage your data boundaries. Toggle between managed architectural engines and local private sync nodes.
            </p>
          </div>
          <div className="flex gap-4">
            <button className="px-8 py-4 rounded-2xl border border-foreground/10 bg-foreground/[0.03] text-[10px] font-black tracking-widest flex items-center gap-3 hover:bg-foreground/5 transition-all text-foreground uppercase">
               <RefreshCw className="w-4 h-4" /> REFRESH NODE
            </button>
            <button className="bg-accent text-white px-8 py-4 rounded-2xl text-[10px] font-black tracking-widest flex items-center gap-3 uppercase shadow-xl shadow-accent/20 hover:scale-[1.02] transition-all">
               <Settings className="w-4 h-4" /> GLOBAL_CONFIG
            </button>
          </div>
        </header>

        {/* Status Overview cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
           <div className="p-10 rounded-[2.5rem] bg-foreground/[0.02] border border-foreground/10 space-y-6 group hover:border-accent/30 transition-all cursor-pointer">
              <div className="flex justify-between items-center">
                 <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
                    <Shield className="w-7 h-7" />
                 </div>
                 <span className="text-[10px] font-black tracking-[0.2em] text-accent bg-accent/10 px-4 py-1.5 rounded-full uppercase border border-accent/20">SECURED</span>
              </div>
              <div>
                 <h4 className="text-[10px] font-black text-muted uppercase tracking-[0.3em] mb-1">Protection Layer</h4>
                 <p className="text-3xl font-outfit font-black text-foreground uppercase mt-2">Fully Localized</p>
              </div>
           </div>

           <div className="p-10 rounded-[2.5rem] bg-foreground/[0.02] border border-foreground/10 space-y-6 group hover:border-indigo-400/40 transition-all cursor-pointer">
              <div className="flex justify-between items-center">
                 <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                    <Activity className="w-7 h-7" />
                 </div>
                 <span className="text-[10px] font-black tracking-[0.2em] text-emerald-600 dark:text-emerald-400 bg-emerald-400/10 px-4 py-1.5 rounded-full uppercase border border-emerald-500/20">OPTIMAL</span>
              </div>
              <div>
                 <h4 className="text-[10px] font-black text-muted uppercase tracking-[0.3em] mb-1">Engine Latency</h4>
                 <p className="text-3xl font-outfit font-black text-foreground uppercase mt-2">8ms <span className="text-xs font-black text-muted/40 uppercase tracking-widest ml-1">mesh</span></p>
              </div>
           </div>

           <div className="p-10 rounded-[2.5rem] bg-foreground/[0.02] border border-foreground/10 space-y-6 group hover:border-foreground/20 transition-all cursor-pointer">
              <div className="flex justify-between items-center">
                 <div className="w-14 h-14 rounded-2xl bg-foreground/5 flex items-center justify-center text-foreground">
                    <Lock className="w-7 h-7" />
                 </div>
                 <span className="text-[10px] font-black tracking-[0.2em] text-muted bg-foreground/10 px-4 py-1.5 rounded-full uppercase border border-foreground/10">STRICT</span>
              </div>
              <div>
                 <h4 className="text-[10px] font-black text-muted uppercase tracking-[0.3em] mb-1">Cipher Protocol</h4>
                 <p className="text-3xl font-outfit font-black text-foreground uppercase mt-2">AES-256-GCM</p>
              </div>
           </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-20">
           <div className="lg:col-span-8 space-y-16">
              <div className="space-y-10">
                <div className="space-y-4">
                  <h2 className="text-3xl font-outfit font-black uppercase tracking-tight italic">Active Adapters</h2>
                  <div className="h-1 w-12 bg-accent/40" />
                </div>
                <div className="grid gap-6">
                  {providers.map(p => (
                    <div 
                      key={p.id}
                      onClick={() => setActiveProvider(p.id)}
                      className={`p-10 rounded-[2.5rem] border transition-all flex flex-col md:flex-row gap-8 items-center cursor-pointer relative overflow-hidden ${
                        activeProvider === p.id 
                          ? 'border-accent bg-accent/5 ring-1 ring-accent' 
                          : 'border-foreground/10 hover:border-accent/40 hover:bg-foreground/[0.02] text-muted'
                      }`}
                    >
                        <div className={`w-20 h-20 rounded-3xl flex items-center justify-center transition-all ${
                          activeProvider === p.id ? 'bg-accent text-white scale-110' : 'bg-foreground/5 text-muted'
                        }`}>
                          {p.icon}
                        </div>
                      <div className="flex-1 space-y-3 text-center md:text-left relative z-10">
                          <div className="flex flex-wrap justify-center md:justify-start items-center gap-5">
                            <h3 className="text-2xl font-black text-foreground uppercase tracking-tight">{p.name}</h3>
                            <span className="text-[10px] font-black tracking-[0.2em] bg-foreground/5 px-4 py-1.5 rounded-full text-muted uppercase border border-foreground/10">{p.tag}</span>
                          </div>
                          <p className={`text-sm leading-relaxed max-w-lg font-medium ${activeProvider === p.id ? 'text-foreground/80' : 'text-muted-foreground'}`}>{p.description}</p>
                      </div>
                      <div className="flex flex-col items-end gap-5 shrink-0 relative z-10">
                          {p.status === "Connected" ? (
                            <span className="flex items-center gap-3 text-xs font-black text-emerald-500 uppercase tracking-widest"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> ACTIVE</span>
                          ) : p.status === "Idle" ? (
                            <span className="flex items-center gap-3 text-xs font-black text-amber-500 uppercase tracking-widest"><RefreshCw className="w-3.5 h-3.5 animate-spin-slow" /> STAGING</span>
                          ) : (
                            <span className="flex items-center gap-3 text-xs font-black text-muted-foreground uppercase tracking-widest"><AlertCircle className="w-4 h-4" /> DISCONNECTED</span>
                          )}
                          <button className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${activeProvider === p.id ? 'bg-accent text-white' : 'bg-foreground/5 text-muted'}`}>
                            {activeProvider === p.id ? "PRIMARY_NODE" : "SELECT_ADAPTER"}
                          </button>
                      </div>
                      {activeProvider === p.id && <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-accent/5 rounded-full blur-[60px]" />}
                    </div>
                  ))}
                </div>
              </div>

              {/* Advanced Controls from Settings */}
              <div className="space-y-10">
                <div className="space-y-4">
                  <h2 className="text-3xl font-outfit font-black uppercase tracking-tight italic">Sovereignty Controls</h2>
                  <div className="h-1 w-12 bg-accent/40" />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {controls.map((opt, i) => (
                    <div key={i} className="p-8 bg-foreground/[0.02] border border-foreground/10 rounded-[2rem] hover:border-accent/30 transition-all group flex flex-col gap-6 cursor-pointer relative overflow-hidden">
                       <div className="flex items-center justify-between relative z-10">
                          <div className={`p-4 rounded-xl ${opt.active ? 'bg-accent/10 text-accent' : 'bg-foreground/5 text-muted'}`}>
                             <opt.icon className="w-6 h-6" />
                          </div>
                          <div className={`w-12 h-6 rounded-full relative transition-all duration-300 ${opt.active ? 'bg-accent' : 'bg-foreground/10'}`}>
                             <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${opt.active ? 'right-1' : 'left-1'}`} />
                          </div>
                       </div>
                       <div className="space-y-1 relative z-10">
                          <h4 className="text-xs font-black text-foreground uppercase tracking-widest flex items-center gap-3">
                             {opt.title}
                             {opt.active && <ShieldCheck className="w-3.5 h-3.5 text-accent" />}
                          </h4>
                          <p className="text-[11px] text-muted-foreground/60 font-medium leading-relaxed">{opt.desc}</p>
                       </div>
                       {opt.active && <div className="absolute top-0 right-0 w-24 h-24 bg-accent/[0.03] blur-3xl" />}
                    </div>
                  ))}
                </div>
              </div>
           </div>

           {/* Metrics Sidebar */}
           <div className="lg:col-span-4 space-y-10">
              <h2 className="text-3xl font-outfit font-black uppercase tracking-tight italic">Live Metrics</h2>
              <div className="p-10 rounded-[2.5rem] glass-no-border border border-foreground/10 space-y-12">
                 {/* Latency meter */}
                 <div className="space-y-5">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.3em]">
                       <span className="text-muted inline-flex items-center gap-3"><Zap className="w-4 h-4 text-accent" /> Node latency</span>
                       <span className="text-accent">{providers.find(p => p.id === activeProvider)?.stats.latency}</span>
                    </div>
                    <div className="h-2 rounded-full bg-foreground/5 overflow-hidden p-[2px]">
                       <div className="h-full bg-accent rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(var(--accent-rgb),0.5)]" style={{ width: activeProvider === "ArielFlow" ? '12%' : activeProvider === "Sovereign" ? '22%' : '85%' }} />
                    </div>
                 </div>

                 {/* Throughput */}
                 <div className="space-y-5">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.3em]">
                       <span className="text-muted inline-flex items-center gap-3"><Cpu className="w-4 h-4 text-accent" /> Throughput</span>
                       <span className="text-foreground">{providers.find(p => p.id === activeProvider)?.stats.throughput}</span>
                    </div>
                    <div className="flex gap-1.5 h-12 items-end">
                       {[0.2, 0.4, 0.3, 0.8, 0.5, 0.9, 0.4, 0.6, 0.5, 0.7, 0.8].map((v, i) => (
                         <div key={i} className="flex-1 bg-accent/10 rounded-t-lg relative group overflow-hidden">
                            <div className="absolute bottom-0 left-0 w-full bg-accent opacity-60 transition-all duration-1000" style={{ height: activeProvider === "Hybrid" ? "2px" : `${v * 100}%` }} />
                         </div>
                       ))}
                    </div>
                 </div>

                 {/* Encryption Standard */}
                 <div className="space-y-5">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.3em]">
                       <span className="text-muted inline-flex items-center gap-3"><Lock className="w-4 h-4 text-accent" /> Encryption</span>
                    </div>
                    <div className="p-5 rounded-2xl border border-foreground/10 bg-foreground/[0.04] flex items-center justify-between group cursor-pointer hover:border-accent/40 transition-colors">
                       <span className="text-xs font-black text-foreground tracking-widest">AES-256-GCM / 1.0</span>
                       <ExternalLink className="w-4 h-4 text-muted group-hover:text-accent transition-colors" />
                    </div>
                 </div>
              </div>

              {/* Security Audit Log mini */}
              <div className="p-10 rounded-[3rem] bg-accent/5 border border-accent/20 space-y-8 relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 blur-3xl -z-10" />
                 <h4 className="text-[11px] font-black tracking-[0.4em] text-accent uppercase flex items-center gap-3">
                   <Shield className="w-4 h-4" /> 
                   Security_Audit_Logs
                 </h4>
                 <div className="space-y-5">
                    {[
                      { t: "Gateway Auth", d: "Handshake verified for ArielFlow Mesh", time: "28ms ago" },
                      { t: "Logic Provision", d: "Injected MANAGED_ENGINE context", time: "4s ago" },
                      { t: "Identity Node", d: "Secured via Master_Architect protocol", time: "1h ago" }
                    ].map((log, i) => (
                      <div key={i} className="text-[11px] leading-tight pb-5 border-b border-foreground/5 border-dashed last:border-0 last:pb-0">
                         <div className="flex justify-between mb-2">
                            <span className="font-black text-foreground uppercase tracking-widest">{log.t}</span>
                            <span className="text-muted text-[9px] font-bold uppercase">{log.time}</span>
                         </div>
                         <p className="text-muted-foreground/80 font-medium leading-relaxed">{log.d}</p>
                      </div>
                    ))}
                 </div>
                 <button className="w-full py-4 rounded-xl border border-accent/30 text-[10px] font-black text-accent uppercase tracking-[0.3em] hover:bg-accent hover:text-white transition-all shadow-lg shadow-accent/10">
                    ACCESS FULL VAULT →
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
