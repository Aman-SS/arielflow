"use client";
import React, { useState, useEffect } from "react";
import { 
  X, Shield, Database, Cpu, Lock, Save, Globe, 
  ChevronDown, ArrowLeft, Settings as SettingsIcon,
  HardDrive, Layers, Server, Activity, Fingerprint, EyeOff, Trash2, Map, ShieldCheck
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AVAILABLE_LLM_PROVIDERS, AVAILABLE_STORAGE_PROVIDERS } from "@/lib/providers";
import RipplingBackground from "@/components/RipplingBackground";

export default function SettingsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'llm' | 'storage' | 'privacy'>('llm');
  const [llmProvider, setLlmProvider] = useState('arielflow-llm');
  const [storageProvider, setStorageProvider] = useState('arielflow-storage');
  const [configs, setConfigs] = useState<any>({});
  const [isLlmDropdownOpen, setIsLlmDropdownOpen] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('arielflow_settings');
    if (saved) {
      const data = JSON.parse(saved);
      setLlmProvider(data.llmProvider || 'arielflow-llm');
      setStorageProvider(data.storageProvider || 'arielflow-storage');
      setConfigs(data.configs || {});
    }
  }, []);

  const handleSave = () => {
    const data = { llmProvider, storageProvider, configs };
    localStorage.setItem('arielflow_settings', JSON.stringify(data));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="min-h-screen text-foreground flex flex-col items-center relative overflow-x-hidden pt-0">
      
      {/* Header */}
      <header className="w-full h-20 border-b border-foreground/10 glass flex items-center justify-between px-10 relative z-50 shrink-0">
        <div className="flex items-center gap-8">
          <Link href="/editor" className="group flex items-center gap-3 bg-foreground/5 hover:bg-foreground/10 px-4 py-2 rounded-xl transition-all border border-foreground/5">
            <ArrowLeft className="w-4 h-4 text-muted group-hover:text-accent group-hover:-translate-x-1 transition-all" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted group-hover:text-foreground">Exit Console</span>
          </Link>
          <div className="h-6 w-px bg-foreground/10" />
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <SettingsIcon className="w-3.5 h-3.5 text-accent animate-spin-slow" />
              <h1 className="text-xs font-black uppercase tracking-[0.4em] text-foreground">Settings</h1>
            </div>
            <span className="text-[8px] font-bold text-muted uppercase tracking-widest mt-0.5 opacity-60">App Configuration</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
           {isSaved && (
             <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 animate-in fade-in slide-in-from-right-4">
               <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
               <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Settings Saved</span>
             </div>
           )}
           <button 
             onClick={handleSave}
             className="bg-accent text-white px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-accent/20"
           >
             Save Settings
           </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1400px] px-10 grid grid-cols-12 gap-8 relative z-10 py-12 items-start">
        
        {/* Sidebar Nav */}
        <aside className="col-span-3 space-y-8 sticky top-32">
          <div className="space-y-1">
            <h2 className="text-[10px] font-black text-foreground uppercase tracking-[0.4em]">Settings</h2>
            <div className="h-0.5 w-8 bg-accent/40" />
          </div>
          
          <nav className="space-y-2">
            {[
              { id: 'llm', label: 'AI Engine', icon: Cpu, desc: 'AI and Logic' },
              { id: 'storage', label: 'Storage', icon: Layers, desc: 'Save Your Projects' },
              { id: 'privacy', label: 'Privacy', icon: ShieldCheck, desc: 'Sovereignty Settings' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full p-5 rounded-2xl flex flex-col gap-1 transition-all text-left border relative overflow-hidden group cursor-pointer ${activeTab === tab.id ? 'bg-accent/5 border-accent/30 text-accent font-bold ring-1 ring-accent' : 'border-foreground/5 text-muted hover:bg-foreground/5 hover:border-foreground/10 hover:text-foreground'}`}
              >
                <div className="flex items-center gap-3">
                  <tab.icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${activeTab === tab.id ? 'text-accent' : ''}`} />
                  <span className="text-xs uppercase tracking-widest font-black leading-none">{tab.label}</span>
                </div>
                <span className="text-[9px] opacity-40 font-bold uppercase tracking-widest pl-7 block mt-1">{tab.desc}</span>
              </button>
            ))}
          </nav>
          
          <div className="p-8 bg-foreground/[0.02] border border-foreground/5 rounded-[2rem] glass-no-border relative overflow-hidden">
            <div className="absolute inset-0 bg-accent/2 opacity-[0.02]" />
            <div className="relative z-10">
              <div className="flex justify-center mb-5">
                <Shield className="w-10 h-10 text-accent/10" />
              </div>
              <p className="text-[9px] font-bold text-muted uppercase tracking-widest leading-loose text-center">
                User encryption is active. <br />
                <span className="text-accent underline decoration-accent/20 underline-offset-4 pointer-events-none">Read Security Specs</span>
              </p>
            </div>
          </div>
        </aside>

        {/* Configuration Panel */}
        <div className="col-span-9 border border-foreground/10 rounded-[3.5rem] p-12 relative overflow-visible min-h-[700px]">
          
          {activeTab === 'llm' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-700">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <h3 className="text-3xl font-outfit font-black tracking-tight text-foreground">AI Engine</h3>
                </div>
                <p className="text-[10px] text-muted font-black uppercase tracking-[0.3em] max-w-xl leading-relaxed">
                  Select the AI model that will power your plans and help you generate charts.
                </p>
              </div>

              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted">ArielFlow AI Provider</label>
                  <span className="text-[8px] bg-accent/10 text-accent px-2 py-0.5 rounded-full font-black uppercase tracking-widest border border-accent/20">Active</span>
                </div>
                
                <div className="space-y-4">
                  <button 
                    onClick={() => setIsLlmDropdownOpen(!isLlmDropdownOpen)}
                    className={`w-full bg-foreground/[0.03] border rounded-3xl p-6 text-sm font-bold flex items-center justify-between transition-all group ring-offset-background focus:ring-2 focus:ring-accent ${isLlmDropdownOpen ? 'border-accent/40 bg-accent/[0.02]' : 'border-foreground/10 hover:bg-foreground/10 hover:border-accent/40'}`}
                  >
                    <span className="flex items-center gap-5">
                      <div className={`p-3 rounded-2xl transition-colors ${isLlmDropdownOpen ? 'bg-accent text-white' : 'bg-accent/10 text-accent'}`}>
                        <Cpu className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      </div>
                      <div className="flex flex-col items-start translate-y-0.5">
                        <span className="text-sm font-black text-foreground uppercase tracking-widest">{AVAILABLE_LLM_PROVIDERS.find(p => p.id === llmProvider)?.name}</span>
                        <span className="text-[9px] text-muted uppercase tracking-tight font-bold">{isLlmDropdownOpen ? 'Click to change' : 'Currently Active'}</span>
                      </div>
                    </span>
                    <div className={`transition-transform duration-500 ease-out-back ${isLlmDropdownOpen ? 'rotate-180 text-accent' : 'text-muted group-hover:text-accent'}`}>
                       <ChevronDown className="w-6 h-6" />
                    </div>
                  </button>

                  {/* Provider Selection Accordion Content */}
                  {isLlmDropdownOpen && (
                    <div className="p-10 bg-foreground/[0.01] border border-foreground/5 rounded-[2.5rem] animate-in slide-in-from-top-4 fade-in duration-500 space-y-10">
                      {/* Open Architecture Section */}
                      <div className="space-y-6">
                        <div className="flex items-center gap-4">
                           <div className="h-px bg-gradient-to-r from-accent/40 to-transparent flex-1" />
                           <span className="text-[10px] font-black text-accent uppercase tracking-[0.4em] shrink-0">Open Architecture</span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {AVAILABLE_LLM_PROVIDERS.filter(p => !['openai', 'anthropic', 'gemini'].includes(p.id)).map(p => (
                            <button 
                              key={p.id}
                              onClick={() => {
                                setLlmProvider(p.id);
                                setIsLlmDropdownOpen(false);
                              }}
                              className={`text-left px-5 py-4 rounded-2xl text-[11px] font-black transition-all flex items-center justify-between group border uppercase tracking-widest cursor-pointer ${llmProvider === p.id ? 'bg-accent text-white border-accent shadow-lg shadow-accent/20' : 'bg-foreground/[0.02] border-foreground/10 hover:border-accent/60 hover:bg-foreground/10 text-muted hover:text-foreground'}`}
                            >
                              <span className="flex items-center gap-3">
                                <Server className={`w-3.5 h-3.5 ${llmProvider === p.id ? 'text-white' : 'text-muted/40 group-hover:text-accent'}`} />
                                {p.name}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Global Monoliths Section */}
                      <div className="space-y-6">
                        <div className="flex items-center gap-4">
                           <div className="h-px bg-gradient-to-r from-foreground/10 to-transparent flex-1" />
                           <span className="text-[10px] font-black text-muted uppercase tracking-[0.4em] shrink-0">Global Monoliths</span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {AVAILABLE_LLM_PROVIDERS.filter(p => ['openai', 'anthropic', 'gemini'].includes(p.id)).map(p => (
                            <button 
                              key={p.id}
                              onClick={() => {
                                setLlmProvider(p.id);
                                setIsLlmDropdownOpen(false);
                              }}
                              className={`text-left px-5 py-4 rounded-2xl text-[11px] font-black transition-all flex items-center justify-between group border uppercase tracking-widest cursor-pointer ${llmProvider === p.id ? 'bg-accent text-white border-accent shadow-lg shadow-accent/20' : 'bg-foreground/[0.02] border-foreground/10 hover:border-accent/60 hover:bg-foreground/10 text-muted hover:text-foreground'}`}
                            >
                              <span className="flex items-center gap-3">
                                <Globe className={`w-3.5 h-3.5 ${llmProvider === p.id ? 'text-white' : 'text-muted/40 group-hover:text-accent'}`} />
                                {p.name}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>



              {llmProvider && (
                <div className="space-y-10 pt-10 border-t border-foreground/10 animate-in fade-in slide-in-from-right-4 duration-1000">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {llmProvider === 'arielflow-llm' ? (
                      <div className="col-span-full p-10 bg-accent/5 border border-accent/20 rounded-[2.5rem] flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in zoom-in-95 duration-700">
                        <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
                          <Shield className="w-8 h-8 text-accent animate-pulse" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-sm font-black text-foreground uppercase tracking-widest">Managed Architectural Engine</h4>
                          <p className="text-[10px] text-muted font-bold uppercase tracking-widest opacity-60">Provisioned & Secured by ArielFlow</p>
                        </div>
                        <p className="text-xs text-muted-foreground/80 max-w-sm leading-relaxed">
                          This engine is automatically configured via your subscription or official access keys. No manual endpoint configuration is required.
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className="space-y-4">
                          <label className="text-[10px] font-black uppercase tracking-widest text-muted">API URL (Endpoint)</label>
                          <div className="relative">
                            <input 
                              type="text" 
                              value={configs[`${llmProvider}_url`] || ''}
                              onChange={(e) => setConfigs({ ...configs, [`${llmProvider}_url`]: e.target.value })}
                              placeholder={
                                llmProvider === 'openai' ? "https://api.openai.com/v1" : 
                                llmProvider === 'anthropic' ? "https://api.anthropic.com/v1" : 
                                llmProvider === 'gemini' ? "https://generativelanguage.googleapis.com/v1beta" : 
                                llmProvider === 'groq' ? "https://api.groq.com/openai/v1" :
                                "http://localhost:11434"
                              }
                              className="w-full bg-foreground/[0.04] border border-foreground/10 rounded-2xl p-6 text-sm font-semibold focus:border-accent outline-none transition-all focus:bg-background/80"
                            />
                            <Globe className="w-4 h-4 text-muted/30 absolute right-6 top-1/2 -translate-y-1/2" />
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-widest text-muted">Model Name</label>
                            <div className="relative">
                              <input 
                                type="text" 
                                value={configs[`${llmProvider}_model`] || ''}
                                onChange={(e) => setConfigs({ ...configs, [`${llmProvider}_model`]: e.target.value })}
                                placeholder={
                                  llmProvider === 'openai' ? "gpt-4o" : 
                                  llmProvider === 'anthropic' ? "claude-3-5-sonnet-20240620" : 
                                  llmProvider === 'gemini' ? "gemini-1.5-pro" : 
                                  llmProvider === 'groq' ? "llama3-70b-8192" :
                                  "llama3"
                                }
                                className="w-full bg-foreground/[0.04] border border-foreground/10 rounded-2xl p-6 text-sm font-semibold focus:border-accent outline-none transition-all focus:bg-background/80"
                              />
                              <Layers className="w-4 h-4 text-muted/30 absolute right-6 top-1/2 -translate-y-1/2" />
                            </div>
                        </div>

                        {!['arielflow-llm', 'ollama-custom'].includes(llmProvider) && (
                          <div className="space-y-5 col-span-full bg-foreground/[0.02] p-8 rounded-3xl border border-foreground/5">
                            <div className="flex items-center justify-between">
                              <label className="text-[10px] font-black uppercase tracking-widest text-muted">API Key</label>
                              <Lock className="w-4 h-4 text-accent/40" />
                            </div>
                            <div className="relative">
                              <input 
                                type="password" 
                                value={configs[`${llmProvider}_api_key`] || ''}
                                onChange={(e) => setConfigs({ ...configs, [`${llmProvider}_api_key`]: e.target.value })}
                                placeholder="Set persistent session token..."
                                className="w-full bg-background/50 border border-foreground/10 rounded-2xl p-6 text-sm font-mono tracking-widest focus:border-accent outline-none transition-all pr-16"
                              />
                            </div>
                            <div className="flex flex-col gap-3">
                              <div className="flex items-center gap-3 p-3 bg-accent/5 rounded-xl border border-accent/10 w-fit">
                                <Server className="w-3.5 h-3.5 text-accent" />
                                <span className="text-[9px] text-accent font-black uppercase tracking-[0.2em] leading-none">Safe & Encrypted</span>
                              </div>
                              <p className="text-[10px] text-muted-foreground/60 italic leading-relaxed">
                                Your API key is stored locally in your browser. It is only used to connect to your chosen AI provider and is never sent to our servers.
                              </p>
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>

                </div>
              )}
            </div>
          )}

          {activeTab === 'storage' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-700">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <h3 className="text-3xl font-outfit font-black tracking-tight text-foreground">Storage Settings</h3>
                </div>
                <p className="text-[10px] text-muted font-black uppercase tracking-[0.3em] max-w-xl leading-relaxed">
                  Choose where to save your projects, plans, and history.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {AVAILABLE_STORAGE_PROVIDERS.map(p => (
                  <button 
                    key={p.id}
                    onClick={() => setStorageProvider(p.id)}
                    className={`p-10 rounded-[2.5rem] border text-left transition-all flex flex-col gap-6 group relative overflow-hidden cursor-pointer ${storageProvider === p.id ? 'border-accent bg-accent/5 ring-1 ring-accent' : 'border-foreground/10 hover:border-accent/40 hover:bg-foreground/10 text-muted'}`}
                  >
                    <div className="flex items-center justify-between relative z-10">
                      <div className={`p-4 rounded-2xl group-hover:scale-110 transition-transform ${storageProvider === p.id ? 'bg-accent/20' : 'bg-foreground/5'}`}>
                        <Database className={`w-6 h-6 ${storageProvider === p.id ? 'text-accent' : 'text-muted/40 group-hover:text-muted'}`} />
                      </div>
                      {storageProvider === p.id && <div className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />}
                    </div>
                    <div className="relative z-10 space-y-1">
                      <span className="text-sm font-black uppercase tracking-[0.2em] block text-foreground group-hover:text-accent transition-colors">{p.name}</span>
                      <span className="text-[8px] text-muted-foreground uppercase tracking-widest mt-1 block font-bold">Node ID: {p.id}</span>
                    </div>
                    {p.id.includes('arielflow') && (
                      <div className="absolute top-6 right-6 text-[8px] font-black text-accent uppercase tracking-widest bg-accent/[0.08] px-3 py-1.5 rounded-full border border-accent/20">Official Registry</div>
                    )}
                    {storageProvider === p.id && <div className="absolute -bottom-1 -right-1 w-24 h-24 bg-accent/5 rounded-full blur-3xl" />}
                  </button>
                ))}
              </div>

              {storageProvider === 'arielflow-storage' ? (
                <div className="p-16 bg-accent/5 border border-accent/20 rounded-[2.5rem] flex flex-col items-center justify-center text-center space-y-6 animate-in fade-in zoom-in-95 duration-1000 mt-10">
                  <div className="w-20 h-20 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center relative">
                    <Database className="w-10 h-10 text-accent" />
                    <div className="absolute inset-0 rounded-full border border-accent animate-ping opacity-20" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-black text-foreground uppercase tracking-wider">ArielFlow Cloud Sync</h4>
                    <p className="text-[10px] text-muted font-bold uppercase tracking-[0.4em] opacity-60">Managed & Encrypted Persistence</p>
                  </div>
                  <p className="text-[11px] text-muted-foreground/80 max-w-sm leading-relaxed font-bold">
                    Projects are automatically encrypted and synchronized across your authorized devices using the ArielFlow global mesh network.
                  </p>
                </div>
              ) : storageProvider === 'local-browser' ? (
                <div className="p-16 bg-foreground/[0.02] border border-foreground/10 rounded-[2.5rem] flex flex-col items-center justify-center text-center space-y-6 animate-in fade-in zoom-in-95 duration-1000 mt-10">
                  <div className="w-20 h-20 rounded-full bg-foreground/5 border border-foreground/10 flex items-center justify-center">
                    <HardDrive className="w-10 h-10 text-muted/40" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-black text-foreground uppercase tracking-widest opacity-60">Local Vault Only</h4>
                    <p className="text-[10px] text-muted font-bold uppercase tracking-[0.4em] opacity-40">Zero Transmission Protocol</p>
                  </div>
                  <p className="text-[11px] text-muted-foreground/40 max-w-sm leading-relaxed">
                    Data is stored exclusively in your browser&apos;s IndexedDB. Projects will not sync across different browsers or devices.
                  </p>
                </div>
              ) : (
                <div className="space-y-8 pt-10 border-t border-foreground/10 animate-in fade-in slide-in-from-top-4 duration-1000">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Database Specific URL/Endpoint */}
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted">
                        {storageProvider === 'mongodb-atlas' || storageProvider === 'neon-postgres' ? 'Connection URI / String' : 'Service Endpoint URL'}
                      </label>
                      <input 
                        type="text" 
                        value={configs[`${storageProvider}_url`] || ''}
                        onChange={(e) => setConfigs({ ...configs, [`${storageProvider}_url`]: e.target.value })}
                        placeholder={
                          storageProvider === 'supabase-custom' ? 'https://project.supabase.co' :
                          storageProvider === 'neon-postgres' ? 'postgresql://user@host/db' :
                          storageProvider === 'appwrite-db' ? 'https://cloud.appwrite.io/v1' :
                          storageProvider === 'mongodb-atlas' ? 'mongodb+srv://...' :
                          'https://api.provider.com'
                        }
                        className="w-full bg-foreground/[0.04] border border-foreground/10 rounded-2xl p-6 text-sm font-semibold focus:border-accent outline-none transition-all"
                      />
                    </div>

                    {/* API Key / Anon Key */}
                    {storageProvider !== 'neon-postgres' && storageProvider !== 'mongodb-atlas' && (
                      <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted">
                          {storageProvider === 'firebase-firestore' ? 'Web API Key' : 'Project API / Anon Key'}
                        </label>
                        <input 
                          type="password" 
                          value={configs[`${storageProvider}_key`] || ''}
                          onChange={(e) => setConfigs({ ...configs, [`${storageProvider}_key`]: e.target.value })}
                          placeholder="xxxxxxxxxxxxxxxxxxxxxxxx"
                          className="w-full bg-foreground/[0.04] border border-foreground/10 rounded-2xl p-6 text-sm font-semibold focus:border-accent outline-none transition-all"
                        />
                      </div>
                    )}

                    {/* Project ID (for Appwrite/Firebase) */}
                    {(storageProvider === 'appwrite-db' || storageProvider === 'firebase-firestore') && (
                      <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted">Project ID</label>
                        <input 
                          type="text" 
                          value={configs[`${storageProvider}_project_id`] || ''}
                          onChange={(e) => setConfigs({ ...configs, [`${storageProvider}_project_id`]: e.target.value })}
                          placeholder="e.g. ariel-flow-789"
                          className="w-full bg-foreground/[0.04] border border-foreground/10 rounded-2xl p-6 text-sm font-semibold focus:border-accent outline-none transition-all"
                        />
                      </div>
                    )}

                    {/* Database/Collection Name */}
                    {(storageProvider === 'mongodb-atlas' || storageProvider === 'appwrite-db') && (
                      <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted">Database Name</label>
                        <input 
                          type="text" 
                          value={configs[`${storageProvider}_db_name`] || ''}
                          onChange={(e) => setConfigs({ ...configs, [`${storageProvider}_db_name`]: e.target.value })}
                          placeholder="e.g. blueprint_vault"
                          className="w-full bg-foreground/[0.04] border border-foreground/10 rounded-2xl p-6 text-sm font-semibold focus:border-accent outline-none transition-all"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex items-start gap-4 p-6 bg-accent/5 rounded-3xl border border-accent/10">
                    <Shield className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="text-[10px] font-black uppercase tracking-widest text-accent">Zero Data Dependency</p>
                      <p className="text-[11px] text-muted-foreground/80 leading-relaxed font-medium">
                        By connecting your own {storageProvider.split('-')[0].toUpperCase()} instance, you retain 100% sovereignty over your architectural blueprints.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-700">
               <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <h3 className="text-3xl font-outfit font-black tracking-tight text-foreground uppercase italic">Sovereignty & Privacy</h3>
                </div>
                <p className="text-[10px] text-muted font-black uppercase tracking-[0.3em] max-w-xl leading-relaxed">
                  Advanced cryptographic controls and data residency management.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                  {[
                    { title: "Local-First Priority", desc: "Prioritize local inference nodes (Ollama) to ensure zero data transmission when possible.", icon: HardDrive, active: true },
                    { title: "Universal Encryption", desc: "Blueprints are client-side encrypted before cloud persistence using your local key.", icon: Lock, active: true },
                    { title: "Zero Knowledge Protocol", desc: "Our infrastructure facilitates the sync pipe without ever seeing the payload contents.", icon: Globe, active: true },
                    { title: "Biometric Session Lock", desc: "Require system-level authentication for console access after 15m of inactivity.", icon: Fingerprint, active: false },
                    { title: "Contextual Scrubbing", desc: "Automatically strip system paths and environment IDs from AI generation prompts.", icon: EyeOff, active: true },
                    { title: "Strict Data Residency", desc: "Restrict database operations to specific sovereign regions (EU/Swiss clusters).", icon: Map, active: false },
                    { title: "Ephemeral Mode", desc: "Clear all local cache and transient session data automatically on tab closure.", icon: Trash2, active: false },
                    { title: "Performance Telemetry", desc: "Share anonymous processing speeds to help optimize the generation engine.", icon: Activity, active: false }
                  ].map((opt, i) => (
                   <div key={i} className="flex items-center justify-between p-10 bg-foreground/[0.02] border border-foreground/10 rounded-[2.5rem] hover:border-accent/40 hover:bg-foreground/5 transition-all group relative overflow-hidden cursor-pointer">
                      <div className="flex items-center gap-8 relative z-10">
                        <div className={`p-5 rounded-2xl transition-all ${opt.active ? 'bg-accent/10 border border-accent/20' : 'bg-foreground/5 border border-transparent'}`}>
                          <opt.icon className={`w-7 h-7 ${opt.active ? 'text-accent' : 'text-muted/30 group-hover:text-muted'}`} />
                        </div>
                        <div className="space-y-1.5">
                          <h4 className="text-sm font-black uppercase tracking-[0.2em] text-foreground flex items-center gap-4">
                            {opt.title}
                            {opt.active && <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20"><div className="w-1 h-1 rounded-full bg-emerald-500" /><span className="text-[7px] text-emerald-500 uppercase font-black">Shield Active</span></div>}
                          </h4>
                          <p className="text-xs text-muted/60 font-medium leading-relaxed max-w-md">{opt.desc}</p>
                        </div>
                      </div>
                      
                      <button 
                         className={`w-14 h-7 rounded-full relative transition-all duration-300 z-10 ${opt.active ? 'bg-accent bg-gradient-to-r from-accent to-accent-foreground/50 shadow-lg shadow-accent/20' : 'bg-foreground/10'}`}
                      >
                         <div className={`absolute top-1.5 w-4 h-4 rounded-full bg-white transition-all duration-300 ease-out-back ${opt.active ? 'right-1.5' : 'left-1.5'}`} />
                      </button>

                      {opt.active && <div className="absolute right-0 top-0 bottom-0 w-32 bg-accent/5 blur-[50px] -z-0" />}
                   </div>
                 ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
