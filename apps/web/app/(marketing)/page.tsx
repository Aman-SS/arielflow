"use client";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, Check, Zap, Shield, Database,
  Terminal, Layout, Cpu, FileText, Lock,
  Layers, Code, MessageSquare, ExternalLink
} from "lucide-react";
import Logo from "@/components/Logo";

export default function Home() {
  return (
    <div className="flex flex-col gap-32 pb-32 animate-in fade-in duration-700">

      {/* 1. HERO SECTION: Purpose & Banner */}
      <section className="relative pt-20 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto space-y-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold tracking-[0.2em] uppercase">
              <Zap className="w-3 h-3" /> Planned Execution
            </div>

            <h1 className="text-6xl md:text-8xl font-outfit font-extrabold text-foreground tracking-tighter leading-[0.9]">
              Projects should go. <br />
              <span className="text-muted italic">As per Plan.</span>
            </h1>

            <p className="text-xl text-muted leading-relaxed max-w-2xl mx-auto">
              Execution is the ultimate test of a plan. 
              <span className="text-foreground font-semibold"> ArielFlow</span> helps you track every phase of your project through dynamic 
              <span className="text-accent font-bold"> Mermaid</span> flows and <span className="text-accent font-bold">Markdown</span> blueprints—ensuring your real-world progress never drifts from your architectural vision.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/editor" className="btn-primary px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center gap-2">
                Launch Creator <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/docs" className="px-10 py-5 bg-foreground/5 text-foreground rounded-2xl font-bold text-sm hover:bg-foreground/10 transition-all uppercase tracking-widest border border-foreground/10">
                Read Theory
              </Link>
            </div>
          </div>
        </div>

        {/* 4. EDITOR CAPABILITIES (Just below banner as requested) */}
        <div className="container mx-auto px-6 mt-24">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4 space-y-8">
              <h3 className="text-3xl font-outfit font-bold">Fast-Sync <br /><span className="text-muted">Editor Logic.</span></h3>
              <div className="space-y-6">
                {[
                  { i: <Layout />, t: "Visual Node Tracking", d: "Map out your project phases as visual nodes and track execution progress in real-time." },
                  { i: <Cpu />, t: "AI Verification Engine", d: "Compare your current progress against the original plan to identify deviations early." },
                  { i: <FileText />, t: "Export Blueprints", d: "Turn your tracking flows into actionable Markdown blueprints for team synchronization." }
                ].map((feat, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-black transition-all">
                      {feat.i}
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground">{feat.t}</h4>
                      <p className="text-xs text-muted leading-relaxed">{feat.d}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/docs" className="inline-flex items-center gap-2 text-xs font-black tracking-widest text-accent uppercase hover:gap-3 transition-all">
                Explore tracking capabilities <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
            <div className="lg:col-span-8 relative group">
              <div className="absolute inset-0 bg-accent/20 blur-[100px] rounded-full opacity-50" />
              <div className="relative border border-foreground/10 rounded-[2.5rem] overflow-hidden glass shadow-2xl overflow-hidden aspect-video">
                <Image
                  src="/hero-modern.png"
                  alt="Editor Preview"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl glass border border-foreground/10 flex justify-between items-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  <div className="flex gap-3 items-center">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] font-black tracking-widest text-foreground uppercase">Real-time Preview Active</span>
                  </div>
                  <Link href="/editor" className="text-[10px] font-black text-accent uppercase">Open Editor →</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE THREE WAYS (Deployment Models) */}
      <section className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <p className="text-accent text-xs font-bold tracking-[0.2em] uppercase">Privacy Protocols</p>
          <h2 className="text-4xl md:text-5xl font-outfit font-extrabold">Choose your <span className="text-muted">Boundaries.</span></h2>
          <p className="text-muted text-lg">From zero-config cloud to full air-gapped independence. We put you in control of your data and your compute.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {[
            {
              t: "ArielFlow Hosted",
              i: <Zap className="w-6 h-6" />,
              d: "The fastest way to start prototyping. We provide a managed ArielFlow Integrated engine for the 'brain' and Supabase for all your storage needs.",
              l: "/deploy",
              cta: "Join Cloud",
              p: "Perfect for fast iterations."
            },
            {
              t: "Hybrid Private",
              i: <Database className="w-6 h-6" />,
              d: "Unlock all data limitations. Connect the ArielFlow dashboard to your own Sovereign instance or Private Gateway.",
              l: "/sovereignty",
              cta: "Connect Infrastructure",
              p: "No data dependency on us."
            },
            {
              t: "Self-Hosted (OSS)",
              i: <Terminal className="w-6 h-6" />,
              d: "Full privacy. Download the entire core stack from GitHub. Run everything on-premise, air-gapped and secure.",
              l: "https://github.com/Aman-SS/arielflow",
              cta: "View GitHub Source",
              p: "The ultimate sovereignty."
            }
          ].map((way, i) => (
            <div key={way.t} className={`p-10 rounded-[2.5rem] border flex flex-col group transition-all duration-500 ${i === 1 ? 'border-accent bg-accent/[0.02] shadow-[0_0_40px_var(--accent-glow)]' : 'border-foreground/10 glass-no-border hover:border-foreground/20'}`}>
              <div className="mb-8 w-14 h-14 rounded-2xl bg-foreground/5 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                {way.i}
              </div>
              <h3 className="text-2xl font-outfit font-bold mb-3">{way.t}</h3>
              <p className="text-muted text-sm leading-relaxed mb-8 flex-grow">{way.d}</p>
              <div className="space-y-4">
                <p className="text-[10px] font-black tracking-widest text-accent uppercase">{way.p}</p>
                <Link href={way.l} className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${i === 1 ? 'bg-accent text-black' : 'bg-foreground/5 text-foreground hover:bg-foreground/10'}`}>
                  {way.cta} <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/docs" className="block text-center text-[10px] font-black text-muted hover:text-foreground uppercase tracking-wider">
                  Read implementation docs
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. PRICING PREVIEW: The Firebase Model */}
      <section className="bg-foreground/[0.02] border-y border-foreground/10 py-32 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-outfit font-extrabold">Built for the <br /> <span className="text-accent italic">Collective.</span></h2>
              <p className="text-muted text-lg max-w-md leading-relaxed">
                ArielFlow is open-source and community-driven. Choose the level of independence that fits your architectural vision.
              </p>
              <ul className="space-y-4">
                {["100% Open Source Core", "Bring your own Infra (AI/DB)", "Supporter-driven Cloud Sync", "Enterprise-grade Managed Monolith"].map(f => (
                  <li key={f} className="flex items-center gap-3 text-sm font-medium text-foreground">
                    <Check className="w-5 h-5 text-accent" /> {f}
                  </li>
                ))}
              </ul>
              <Link href="/pricing" className="inline-block px-8 py-4 bg-foreground/5 hover:bg-foreground/10 border border-foreground/10 rounded-xl font-bold text-sm transition-all">
                VIEW COMMUNITY TIERS →
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { t: "Independent", d: "OSS / Local", p: "Free Forever" },
                { t: "Supporter", d: "Hybrid Sync", p: "Donation Tier" },
                { t: "Pro / Enterprise", d: "Managed", p: "Scale Model" },
                { t: "Privacy", d: "Personal", p: "100% Owned" }
              ].map((card, i) => (
                <div key={i} className={`p-8 rounded-[2rem] glass border border-foreground/10 flex flex-col justify-between transition-all ${i === 1 ? 'border-accent/40 bg-accent/[0.02]' : 'hover:border-foreground/20'}`}>
                  <div className="space-y-1">
                    <h4 className="text-xs font-black text-muted uppercase tracking-widest">{card.t}</h4>
                    <p className="text-lg font-bold text-foreground">{card.d}</p>
                  </div>
                  <p className="text-xs font-medium text-accent mt-6">{card.p}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="container mx-auto px-6 text-center">
        <div className="p-20 rounded-[3rem] glass border border-accent/20 bg-accent/[0.01] flex flex-col items-center gap-8 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent" />
          <h2 className="text-5xl font-outfit font-black tracking-tight">Ready to architect?</h2>
          <p className="text-muted max-w-sm">Join the independent community and start planning your next great evolution today.</p>
          <div className="flex gap-4">
            <Link href="/editor" className="btn-primary px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2">
              Start Building <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
