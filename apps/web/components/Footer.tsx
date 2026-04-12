"use client";
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="py-20 border-t border-foreground/10 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-[300px] bg-accent/5 blur-[120px] -z-10" />
      
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-start gap-12">
        <div className="space-y-4">
          <div className="font-outfit text-2xl font-extrabold text-foreground">
            Ariel<span className="text-accent">Flow</span>
          </div>
          <p className="text-muted text-sm max-w-xs">
            © 2024 ArielFlow. Built for the Infinite Syntax. High-performance planning for independent teams.
          </p>
        </div>
        
        <div className="flex gap-20">
          <div className="space-y-6">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground">Navigation</h4>
            <div className="flex flex-col gap-3">
              <Link href="/" className="text-sm text-muted hover:text-accent transition-colors">Home</Link>
              <Link href="/blogs" className="text-sm text-muted hover:text-accent transition-colors">Community</Link>
              <Link href="/docs" className="text-sm text-muted hover:text-accent transition-colors">Docs</Link>
              <Link href="https://github.com/Aman-SS/arielflow" className="text-sm text-muted hover:text-accent transition-colors">Source (GitHub)</Link>
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground">Legal</h4>
            <div className="flex flex-col gap-3">
              <Link href="/privacy" className="text-sm text-muted hover:text-accent transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="text-sm text-muted hover:text-accent transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
