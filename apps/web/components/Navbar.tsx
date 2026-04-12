"use client";
import Link from 'next/link';
import { usePathname } from "next/navigation";
import { ThemeToggle } from './ThemeToggle';
import Logo from './Logo';

export default function Navbar() {
  const pathname = usePathname();
  const links = [
    { name: "Privacy", href: "/sovereignty" },
    { name: "Pricing", href: "/pricing" },
    { name: "Community", href: "/blogs" },
    { name: "Docs", href: "/docs" },
  ];

  const isDocs = pathname.startsWith("/docs");
  const isEditor = pathname.startsWith("/editor");

  if (isEditor) return null;

  return (
    <nav className="fixed top-0 left-0 right-0 h-[var(--header-height)] z-[1000] bg-background/80 backdrop-blur-xl border-b border-foreground/10 flex items-center">
      <div className={`${isDocs ? "w-full px-8" : "max-w-7xl mx-auto px-8"} flex justify-between items-center w-full`}>
        <div className="flex items-center gap-10">
          <Link href="/" className="font-outfit text-2xl font-extrabold text-foreground tracking-tighter">
            Ariel<span className="text-accent">Flow</span>
          </Link>
          
          <div className="hidden md:flex gap-2 items-center">
            {links.map((link) => {
              const isActive = pathname.startsWith(link.href);
              return (
                <Link 
                  key={link.name} 
                  href={link.href} 
                  className={`px-4 py-2 rounded-full text-[11px] font-black uppercase tracking-widest transition-all ${
                    isActive 
                      ? 'bg-accent text-white dark:bg-accent/10 dark:text-accent shadow-sm' 
                      : 'text-muted hover:text-foreground hover:bg-foreground/5'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 bg-foreground/5 border border-foreground/10 rounded-lg px-3 py-1.5">
            <input 
              type="text" 
              placeholder="Search docs..." 
              className="bg-transparent border-none text-foreground text-sm outline-none w-[120px]"
            />
            <kbd className="text-[10px] bg-foreground/10 px-1.5 py-0.5 rounded text-muted">⌘ K</kbd>
          </div>
          <ThemeToggle />
          <Link href="/editor" className="btn-primary px-6 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all">
            Launch App
          </Link>
        </div>
      </div>
    </nav>
  );
}
