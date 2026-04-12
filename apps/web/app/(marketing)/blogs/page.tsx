"use client";
import Image from "next/image";
import { MessageSquare, Heart, Search, ArrowRight } from "lucide-react";

export default function BlogsPage() {
  const blogs = [
    {
      id: 1,
      title: "Scaling Multi-region Database Synchronization via Mermaid",
      author: "Erik Jensen",
      date: "2h ago",
      description: "Exploring the architectural limitations of synchronous replication in geo-distributed systems using flow visualization.",
      image: "/blog-server.png",
      tags: ["Infrastructure", "Flow"],
      likes: 124,
      comments: 38,
      featured: true
    },
    {
      id: 2,
      title: "Auth0 Integration Logic",
      author: "Sarah Chen",
      date: "5h ago",
      description: "A complete sequence diagram for complex OAuth2 flows in serverless environments.",
      image: "/blog-network.png",
      tags: ["Security", "Flow"],
      likes: 89,
      comments: 12,
      featured: false
    },
    {
      id: 3,
      title: "State Machine Patterns",
      author: "Marc Volkov",
      date: "1d ago",
      description: "Implementing robust state machines for high-frequency trading platforms.",
      image: "/blog-code.png",
      tags: ["Logic"],
      likes: 210,
      comments: 45,
      featured: false
    },
    {
       id: 4,
       title: "Kubernetes Node Logic",
       author: "Lina K.",
       date: "2d ago",
       description: "Visualizing pod lifecycle transitions through Mermaid state charts.",
       image: "/blog-server.png",
       tags: ["Infrastructure"],
       likes: 156,
       comments: 29,
       featured: false
    }
  ];

  return (
    <div className="py-20 animate-in fade-in duration-700">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <p className="text-accent text-xs font-bold tracking-[0.2em] uppercase">COMMUNITY INSIGHTS</p>
          <h1 className="text-5xl md:text-6xl font-outfit font-extrabold text-foreground">
            Infinite <span className="text-accent">Syntax</span> Shared.
          </h1>
          <p className="text-muted text-lg mb-8">
            Explore complex logic systems, architectural diagrams, and procedural flows crafted by the ArielFlow collective.
          </p>
          <button className="btn-primary px-8 py-3 rounded-lg text-sm font-bold">
            CREATE & SHARE YOUR FLOW
          </button>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12 border-b border-foreground/10 pb-12">
          <div className="flex gap-3 flex-wrap justify-center">
            {["All Flows", "Microservices", "Logic Nets", "User Journeys"].map((filter, i) => (
              <button key={filter} className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${i === 0 ? 'bg-accent/10 text-accent ring-1 ring-accent' : 'text-muted hover:text-foreground'}`}>
                {filter}
              </button>
            ))}
          </div>
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input 
              type="text" 
              placeholder="Search directory..." 
              className="w-full pl-12 pr-4 py-3 rounded-xl glass-no-border border border-foreground/10 bg-foreground/[0.03] text-sm text-foreground outline-none focus:border-accent/40"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {blogs.map(blog => (
            <div key={blog.id} className="group rounded-[2.5rem] overflow-hidden glass-no-border border border-foreground/10 hover:border-accent/20 transition-all duration-500">
              <div className="relative h-64 overflow-hidden">
                <Image 
                  src={blog.image} 
                  alt={blog.title} 
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                {blog.featured && (
                  <div className="btn-primary absolute top-6 right-6 text-[10px] font-black px-3 py-1 rounded shadow-none hover:scale-100">
                    FEATURED FLOW
                  </div>
                )}
              </div>
              <div className="p-10 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/20" />
                  <span className="text-xs text-muted font-medium">{blog.author} • {blog.date}</span>
                </div>
                <h3 className="text-2xl font-outfit font-bold group-hover:text-accent transition-colors">
                  {blog.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed line-clamp-2">
                  {blog.description}
                </p>
                <div className="flex justify-between items-center pt-4">
                  <div className="flex gap-2">
                    {blog.tags.map(tag => (
                      <span key={tag} className="text-[10px] uppercase font-bold text-muted bg-foreground/5 px-2.5 py-1 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-6 text-sm text-muted">
                    <span className="flex items-center gap-2 hover:text-accent"><Heart className="w-4 h-4" /> {blog.likes}</span>
                    <span className="flex items-center gap-2 hover:text-accent"><MessageSquare className="w-4 h-4" /> {blog.comments}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button className="px-10 py-4 rounded-xl border border-foreground/10 text-muted font-bold hover:text-accent hover:border-accent/40 transition-all flex items-center gap-2 mx-auto">
            LOAD MORE SEQUENCES <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
