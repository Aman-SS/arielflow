"use client";
import { Cloud, Database, Terminal, Check, ArrowRight, ShieldCheck, Lock, Globe } from "lucide-react";

export default function SovereigntyPage() {
  return (
    <div className="py-20 animate-in fade-in duration-700">
      <div className="container mx-auto px-6">
        <header className="text-center max-w-4xl mx-auto mb-20 space-y-6">
           <p className="text-accent text-xs font-bold tracking-[0.2em] uppercase underline-offset-8 underline">ARCHITECTURE OPTIONS</p>
           <h1 className="text-5xl md:text-7xl font-outfit font-extrabold text-foreground leading-[1.1]">
            Deploy your diagrams <br/><span className="text-muted">without compromise.</span>
           </h1>
           <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
             Choose the deployment model that fits your data sovereignty and operational needs. 
             From zero-config SaaS to fully private self-hosted environments.
           </p>
        </header>

        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {/* Hosted Solution */}
          <div className="p-10 rounded-[2.5rem] glass-no-border border border-foreground/10 flex flex-col group hover:border-accent/20 transition-all duration-500">
            <div className="mb-10">
              <Cloud className="w-12 h-12 text-accent opacity-20 group-hover:opacity-100 transition-opacity mb-6" />
              <h3 className="text-2xl font-outfit font-bold mb-3 text-foreground">Hosted Solution</h3>
              <p className="text-muted text-sm leading-relaxed">The fastest way to start. Zero management, instant scale.</p>
            </div>
            
            <div className="bg-foreground/[0.03] rounded-2xl overflow-hidden mb-10 border border-foreground/5">
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-center text-sm font-bold">
                  <span>Free</span>
                  <span className="text-[10px] bg-foreground/10 px-2 py-0.5 rounded text-muted">STANDARD</span>
                </div>
                <ul className="space-y-2 text-xs text-muted">
                  <li className="flex gap-2 items-center"><Check className="w-3 h-3 text-accent" /> 10 Mermaid creations / mo</li>
                  <li className="flex gap-2 items-center"><Check className="w-3 h-3 text-accent" /> Community support</li>
                </ul>
              </div>
              <div className="p-6 bg-accent/[0.05] border-t border-foreground/10 space-y-4">
                <div className="flex justify-between items-center text-sm font-bold">
                  <span>Unlimited</span>
                  <span className="text-accent">$24/mo</span>
                </div>
                <ul className="space-y-2 text-xs text-muted">
                  <li className="flex gap-2 items-center"><Check className="w-3 h-3 text-accent" /> Infinite Mermaid renders</li>
                  <li className="flex gap-2 items-center"><Check className="w-3 h-3 text-accent" /> SVG/PNG high-res exports</li>
                </ul>
              </div>
            </div>
            <button className="w-full py-4 bg-accent text-black rounded-xl font-bold shadow-[0_0_20px_var(--accent-glow)] mt-auto transition-transform active:scale-95">
              SELECT HOSTED
            </button>
          </div>

          {/* BYO-Backend */}
          <div className="p-10 rounded-[2.5rem] glass-no-border border-2 border-accent/20 flex flex-col group bg-accent/[0.01] hover:border-accent/40 transition-all duration-500">
            <div className="mb-10">
              <Database className="w-12 h-12 text-accent opacity-50 group-hover:opacity-100 transition-opacity mb-6" />
              <h3 className="text-2xl font-outfit font-bold mb-3 text-foreground">BYO-Backend</h3>
              <p className="text-muted text-sm leading-relaxed">Your keys, your compute. Use our interface with your infrastructure.</p>
            </div>

            <div className="p-8 rounded-2xl bg-foreground/[0.05] border border-foreground/10 mb-10 space-y-8">
              <div className="flex items-center gap-4 text-xs font-bold text-foreground">
                <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center"><Lock className="w-4 h-4 text-accent" /></div>
                <div>
                  <p className="uppercase tracking-widest">Connect</p>
                  <p className="text-muted font-normal">Ollama & Supabase Keys</p>
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-[10px] uppercase font-black tracking-widest text-muted">Contribution Model</p>
                <p className="text-xs text-muted-foreground leading-relaxed">The web interface is free to use. We rely on community donations to maintain service.</p>
                <div className="flex gap-2">
                   {["$5", "$15", "Custom"].map(val => (
                     <button key={val} className={`flex-1 py-1.5 rounded-md text-xs font-bold transition-all ${val === "Custom" ? 'bg-accent text-black' : 'bg-foreground/5 text-muted hover:bg-foreground/10'}`}>
                      {val}
                     </button>
                   ))}
                </div>
              </div>
            </div>
            <button className="w-full py-4 border border-accent/40 text-accent rounded-xl font-bold mt-auto hover:bg-accent/5 transition-colors">
              CONFIGURE BACKEND
            </button>
          </div>

          {/* Self-Hosted */}
          <div className="p-10 rounded-[2.5rem] glass-no-border border border-foreground/10 flex flex-col group hover:border-accent/20 transition-all duration-500">
            <div className="mb-10">
              <Terminal className="w-12 h-12 text-accent opacity-20 group-hover:opacity-100 transition-opacity mb-6" />
              <h3 className="text-2xl font-outfit font-bold mb-3 text-foreground">Self-Hosted</h3>
              <p className="text-muted text-sm leading-relaxed">Total sovereignty. Dockerized full-stack deployment.</p>
            </div>

            <div className="rounded-2xl bg-black/80 font-mono text-[11px] p-6 mb-10 overflow-hidden leading-relaxed border border-foreground/10">
              <div className="flex gap-1.5 mb-4">
                <div className="w-2 h-2 rounded-full bg-red-500/40" />
                <div className="w-2 h-2 rounded-full bg-yellow-500/40" />
                <div className="w-2 h-2 rounded-full bg-green-500/40" />
              </div>
              <p className="text-white"><span className="text-accent">$</span> docker-compose up -d</p>
              <p className="text-muted"># Pulling images...</p>
              <p className="text-muted">[DONE] Container arielflow-ui</p>
              <p className="text-muted">[DONE] Container arielflow-db</p>
            </div>

            <ul className="space-y-4 mb-10 text-sm">
               <li className="flex items-center gap-3 text-muted"><Globe className="w-4 h-4 text-accent/50" /> Air-gapped capable</li>
               <li className="flex items-center gap-3 text-muted"><Check className="w-4 h-4 text-accent/50" /> Full API access</li>
               <li className="flex items-center gap-3 text-muted"><ArrowRight className="w-4 h-4 text-accent/50" /> 100% Open Source</li>
            </ul>
            <button className="w-full py-4 border border-foreground/10 text-foreground rounded-xl font-bold mt-auto hover:bg-foreground/5 transition-colors">
              VIEW GITHUB
            </button>
          </div>
        </div>

        <div className="p-1 relative flex flex-col md:flex-row justify-between items-center rounded-3xl bg-foreground/[0.03] border border-foreground/10 mb-20">
           <div className="flex flex-col md:flex-row gap-8 items-center p-8">
              <div className="w-16 h-16 rounded-2xl bg-foreground/5 flex items-center justify-center text-3xl">📖</div>
              <div className="text-center md:text-left">
                <h3 className="text-xl font-bold text-foreground mb-1">Deep Dive into Architecture</h3>
                <p className="text-muted text-sm">Technical specifications, deployment scripts, and security protocols.</p>
              </div>
           </div>
           <button className="px-10 py-8 md:h-full bg-foreground/[0.05] hover:bg-foreground/10 text-accent font-bold text-sm tracking-widest transition-all">
              VIEW DOCUMENTATION →
           </button>
        </div>

        <div className="flex flex-wrap justify-center gap-12 text-[10px] font-black tracking-[0.3em] text-muted uppercase">
           <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> Enterprise Ready</span>
           <span className="flex items-center gap-2"><Lock className="w-4 h-4" /> AES-256 Encrypted</span>
           <span className="flex items-center gap-2"><Globe className="w-4 h-4" /> GDPR Compliant</span>
        </div>
      </div>
    </div>
  );
}
