"use client";
import { Check, X } from "lucide-react";

export default function PricingPage() {
  const tiers = [
    {
      name: "INDEPENDENT",
      price: "$0",
      description: "For solo architects building their first flow. 100% Local, 100% Yours.",
      features: [
        "Full Local Control",
        "Air-gap Compatible",
        "Zero Data Leakage",
        "Community Support",
      ],
      pros: ["Total Data Privacy", "No Recurring Costs", "Works Offline"],
      cons: ["Manual Infrastructure Setup", "Requires Local Hardware", "No Multi-device Sync"],
      cta: "VIEW ON GITHUB",
      href: "https://github.com/Aman-SS/arielflow",
      featured: false
    },
    {
      name: "SUPPORTER",
      price: "Donation",
      description: "Support the architecture. Bring your own infra, get the full cloud experience.",
      features: [
        "UNLIMITED Flows & Diagrams",
        "Integrated Cloud Sync",
        "Pre-release Blueprint Access",
        "Supporter Badge in Community",
      ],
      pros: ["Support OSS Growth", "No Usage Limits", "Zero Maintainance UI"],
      cta: "BECOME A SUPPORTER",
      featured: true
    },
    {
      name: "PRO / ENTERPRISE",
      price: "Managed",
      description: "For teams requiring industrial-grade reliability and zero-config setup.",
      features: [
        "Managed Ollama & Vectors",
        "SOC2 / HIPAA Compliance",
        "SLA 99.99% Guaranteed",
        "Dedicated Solution Architect",
      ],
      pros: ["Scale on Day One", "Zero Maintenance", "Direct Engineer Access"],
      cta: "CONTACT FOR ENTERPRISE",
      featured: false
    }
  ];

  return (
    <div className="py-20 animate-in fade-in duration-700">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-24 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-[10px] font-black tracking-widest uppercase">
             Community-Driven Architecture
          </div>
          <h1 className="text-5xl md:text-7xl font-outfit font-extrabold text-foreground tracking-tight">
            Built for the <br /> <span className="text-accent italic">Collective.</span>
          </h1>
          <p className="text-muted text-xl max-w-2xl mx-auto">
            ArielFlow is open-source by nature. Choose how you want to interact with the syntax: from air-gapped sovereignty to managed orchestration.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-32 relative z-10">
          {tiers.map((tier) => (
            <div key={tier.name} className={`relative p-10 rounded-[2.5rem] glass border flex flex-col transition-all duration-500 group ${tier.featured ? 'border-accent bg-accent/[0.03] shadow-[0_40px_80px_-15px_rgba(var(--accent-rgb),0.15)] -translate-y-4' : 'border-foreground/10 hover:border-foreground/20'}`}>
              
              {tier.featured && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-white dark:text-black text-[10px] font-black px-6 py-2 rounded-full shadow-[0_10px_20px_rgba(var(--accent-rgb),0.3)] tracking-widest">
                  SUPPORTER EDITION
                </div>
              )}

              <div className="mb-10">
                <h3 className="text-xs font-black tracking-[0.2em] text-muted uppercase mb-4 opacity-70">{tier.name}</h3>
                <div className="text-5xl font-outfit font-extrabold text-foreground flex items-baseline gap-2">
                  {tier.price}
                </div>
                <p className="mt-6 text-sm text-muted leading-relaxed font-medium">{tier.description}</p>
              </div>

              <div className="space-y-8 mb-12 flex-grow">
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black text-foreground uppercase tracking-widest">Core Features</h4>
                  <ul className="space-y-3">
                    {tier.features.map(f => (
                      <li key={f} className="flex items-center gap-3 text-xs text-foreground/80 font-medium">
                        <Check className="w-4 h-4 text-accent shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4 pt-4 border-t border-foreground/5">
                  <h4 className="text-[10px] font-black text-accent uppercase tracking-widest">The Pros</h4>
                  <div className="flex flex-wrap gap-2">
                    {tier.pros.map(p => (
                      <span key={p} className="px-3 py-1 rounded-md bg-accent/5 border border-accent/10 text-[10px] font-bold text-accent">{p}</span>
                    ))}
                  </div>
                </div>

                {tier.cons && (
                  <div className="space-y-4 pt-4 border-t border-foreground/5">
                    <h4 className="text-[10px] font-black text-red-500/60 uppercase tracking-widest">The Trade-offs</h4>
                    <ul className="space-y-3">
                      {tier.cons.map(c => (
                        <li key={c} className="flex items-center gap-3 text-[10px] text-muted font-medium">
                          <X className="w-3.5 h-3.5 text-red-500/40" /> {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <button className={`w-full py-5 rounded-2xl font-black text-xs tracking-widest transition-all uppercase ${tier.featured ? 'bg-accent text-white dark:text-black shadow-lg shadow-accent/20 hover:scale-[1.02]' : 'bg-foreground/5 text-foreground hover:bg-foreground/10 border border-foreground/10'}`}>
                {tier.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Community Trust Section */}
        <div className="max-w-4xl mx-auto p-12 rounded-[3rem] border border-accent/20 bg-accent/[0.01] text-center space-y-8 glass">
           <h2 className="text-3xl font-outfit font-bold">Why the Supporter model?</h2>
           <p className="text-muted leading-relaxed">
             ArielFlow is a community-first node. We believe that privacy tools shouldn't be gated by high-entry costs. By making a small payment, you aren't just buying features—you're funding the compute credits for the next generation of builders and supporting an independent alternative to "Big AI" planning.
           </p>
           <div className="flex justify-center flex-wrap gap-10 pt-6 border-t border-foreground/5">
              <div className="text-center">
                 <p className="text-2xl font-black text-foreground">100%</p>
                 <p className="text-[10px] text-muted uppercase tracking-widest font-bold">Open Source</p>
              </div>
              <div className="text-center">
                 <p className="text-2xl font-black text-foreground">0</p>
                 <p className="text-[10px] text-muted uppercase tracking-widest font-bold">Data Selling</p>
              </div>
              <div className="text-center">
                 <p className="text-2xl font-black text-foreground">Unlimited</p>
                 <p className="text-[10px] text-muted uppercase tracking-widest font-bold">Potential</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
