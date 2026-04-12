"use client";
import React, { useState, useEffect } from "react";
import { X, Shield, Database, Cpu, Lock, Save, Globe, ChevronDown } from "lucide-react";
import { AVAILABLE_LLM_PROVIDERS, AVAILABLE_STORAGE_PROVIDERS } from "@/lib/providers";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const [activeTab, setActiveTab] = useState<'llm' | 'storage'>('llm');
  const [llmProvider, setLlmProvider] = useState('arielflow-llm');
  const [storageProvider, setStorageProvider] = useState('arielflow-storage');
  const [configs, setConfigs] = useState<any>({});
  const [isLlmDropdownOpen, setIsLlmDropdownOpen] = useState(false);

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
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[5000] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative w-full max-w-2xl bg-background border border-foreground/10 rounded-[2.5rem] shadow-2xl overflow-visible glass flex flex-col h-[85vh] max-h-[900px]">
        {/* Header */}
        <div className="p-8 border-b border-foreground/10 flex justify-between items-center shrink-0">
          <div>
            <h2 className="text-2xl font-outfit font-black tracking-tight text-foreground">Sovereign Settings</h2>
            <p className="text-xs text-muted font-bold uppercase tracking-widest mt-1">Configure your AI & Storage Architecture</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-foreground/5 rounded-full transition-colors text-muted hover:text-foreground">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Tabs */}
          <div className="w-48 border-r border-foreground/10 p-6 flex flex-col gap-3 shrink-0">
            <button 
              onClick={() => setActiveTab('llm')}
              className={`p-4 rounded-2xl flex items-center gap-3 transition-all ${activeTab === 'llm' ? 'bg-accent text-white dark:bg-accent/20 dark:text-accent font-bold shadow-lg shadow-accent/10' : 'text-muted hover:bg-foreground/5'}`}
            >
              <Cpu className="w-4 h-4" /> <span className="text-sm">AI Engine</span>
            </button>
            <button 
              onClick={() => setActiveTab('storage')}
              className={`p-4 rounded-2xl flex items-center gap-3 transition-all ${activeTab === 'storage' ? 'bg-accent text-white dark:bg-accent/20 dark:text-accent font-bold shadow-lg shadow-accent/10' : 'text-muted hover:bg-foreground/5'}`}
            >
              <Database className="w-4 h-4" /> <span className="text-sm">Storage</span>
            </button>
          </div>

          {/* Configuration Panel */}
          <div className="flex-1 p-10 overflow-y-auto scrollbar-none">
            {activeTab === 'llm' ? (
              <div className="space-y-8">
                <div className="space-y-6">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted">ArielFlow AI Engine</label>
                  <div className="relative">
                    <button 
                      onClick={() => setIsLlmDropdownOpen(!isLlmDropdownOpen)}
                      className="w-full bg-foreground/[0.03] border border-foreground/10 rounded-2xl p-5 text-sm font-bold flex items-center justify-between hover:bg-foreground/[0.05] transition-all glass group shadow-sm"
                    >
                      <span className="flex items-center gap-4">
                        <Cpu className="w-5 h-5 text-accent group-hover:scale-110 transition-transform" />
                        {AVAILABLE_LLM_PROVIDERS.find(p => p.id === llmProvider)?.name}
                      </span>
                      <div className={`transition-transform duration-300 ${isLlmDropdownOpen ? 'rotate-180' : ''}`}>
                         <ChevronDown className="w-5 h-5 opacity-50" />
                      </div>
                    </button>

                    {isLlmDropdownOpen && (
                      <div className="absolute top-full left-0 right-0 mt-3 bg-background/95 backdrop-blur-2xl border border-foreground/10 rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] z-[6000] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="p-3 max-h-[350px] overflow-y-auto scrollbar-none">
                          {/* Open Source Section */}
                          <div className="px-5 py-3 text-[9px] font-black text-accent uppercase tracking-[0.4em] opacity-80">Open Architecture</div>
                          {AVAILABLE_LLM_PROVIDERS.filter(p => !['openai', 'anthropic', 'gemini'].includes(p.id)).map(p => (
                            <button 
                              key={p.id}
                              onClick={() => {
                                setLlmProvider(p.id);
                                setIsLlmDropdownOpen(false);
                              }}
                              className={`w-full text-left px-5 py-4 rounded-xl text-xs font-bold transition-all flex items-center justify-between group ${llmProvider === p.id ? 'bg-accent/10 text-accent font-black' : 'hover:bg-foreground/5 text-muted hover:text-foreground'}`}
                            >
                              {p.name}
                              {llmProvider === p.id && <Shield className="w-4 h-4 animate-pulse" />}
                            </button>
                          ))}

                          <div className="h-px bg-foreground/10 my-4" />

                          {/* Closed Source Section */}
                          <div className="px-5 py-3 text-[9px] font-black text-muted uppercase tracking-[0.4em] opacity-80">Global Monoliths</div>
                          {AVAILABLE_LLM_PROVIDERS.filter(p => ['openai', 'anthropic', 'gemini'].includes(p.id)).map(p => (
                            <button 
                              key={p.id}
                              onClick={() => {
                                setLlmProvider(p.id);
                                setIsLlmDropdownOpen(false);
                              }}
                              className={`w-full text-left px-5 py-4 rounded-xl text-xs font-bold transition-all flex items-center justify-between group ${llmProvider === p.id ? 'bg-accent/10 text-accent font-black' : 'hover:bg-foreground/5 text-muted hover:text-foreground'}`}
                            >
                              {p.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="h-4" /> {/* Extra spacing */}

                {isLlmDropdownOpen && <div className="fixed inset-0 z-[5999]" onClick={() => setIsLlmDropdownOpen(false)} />}

                {llmProvider && (
                  <div className="space-y-8 pt-10 border-t border-foreground/10 animate-in fade-in slide-in-from-top-4 duration-500">
                    <div className="flex items-center gap-4 p-4 bg-accent/5 rounded-2xl border border-accent/10">
                       <Shield className="w-5 h-5 text-accent" />
                       <span className="text-[10px] font-black text-accent uppercase tracking-[0.2em] leading-none">Logic Module: {AVAILABLE_LLM_PROVIDERS.find(p => p.id === llmProvider)?.name}</span>
                    </div>

                    {llmProvider === 'arielflow-llm' ? (
                      <div className="p-8 bg-accent/5 border border-accent/10 rounded-3xl flex flex-col items-center justify-center text-center space-y-3 animate-in fade-in zoom-in-95 duration-500">
                        <Shield className="w-6 h-6 text-accent animate-pulse" />
                        <div className="space-y-1">
                          <h4 className="text-xs font-black text-foreground uppercase tracking-widest">Managed Architectural Engine</h4>
                          <p className="text-[8px] text-muted font-bold uppercase tracking-widest opacity-60">Provisioned & Secured by ArielFlow</p>
                        </div>
                        <p className="text-[10px] text-muted-foreground/80 leading-relaxed">
                          This engine is officially managed. No manual configuration required.
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className="space-y-4">
                          <label className="text-[10px] font-black uppercase tracking-widest text-muted">API Endpoint / Base URL</label>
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
                            className="w-full bg-foreground/5 border border-foreground/10 rounded-xl p-3 text-sm focus:border-accent outline-none"
                          />
                        </div>
                        
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-muted">Target Model</label>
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
                              className="w-full bg-foreground/5 border border-foreground/10 rounded-xl p-3 text-sm focus:border-accent outline-none"
                            />
                        </div>

                        {!['arielflow-llm', 'ollama-custom'].includes(llmProvider) && (
                          <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-muted">Authentication Key</label>
                            <div className="relative">
                              <input 
                                type="password" 
                                value={configs[`${llmProvider}_api_key`] || ''}
                                onChange={(e) => setConfigs({ ...configs, [`${llmProvider}_api_key`]: e.target.value })}
                                placeholder="Set key for persistent access..."
                                className="w-full bg-foreground/5 border border-foreground/10 rounded-xl p-3 text-sm focus:border-accent outline-none pr-10"
                              />
                              <Lock className="w-4 h-4 text-muted absolute right-4 top-1/2 -translate-y-1/2" />
                            </div>
                            <p className="text-[9px] text-muted-foreground italic">Note: These keys are saved locally in your browser and used securely via server-side proxy.</p>
                            <p className="text-[8px] text-accent/60 italic mt-1 font-bold uppercase tracking-widest">System also supports LLM_API_KEY as common fallback.</p>
                          </div>
                        )}
                      </>
                    )}
                  </div>

                )}
              </div>
            ) : (
              <div className="space-y-8">
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted">Select Provider</label>
                  <div className="grid gap-3">
                    {AVAILABLE_STORAGE_PROVIDERS.map(p => (
                      <button 
                        key={p.id}
                        onClick={() => setStorageProvider(p.id)}
                        className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${storageProvider === p.id ? 'border-accent bg-accent/5 ring-1 ring-accent' : 'border-foreground/10 hover:border-foreground/20 hover:bg-foreground/10'}`}
                      >
                        <span className="text-sm font-bold">{p.name}</span>
                        {p.id.includes('arielflow') && <Shield className="w-3 h-3 text-accent" />}
                      </button>
                    ))}
                  </div>
                </div>

                {storageProvider !== 'arielflow-storage' && storageProvider !== 'local-browser' && (
                  <div className="space-y-4 pt-6 border-t border-foreground/10 animate-in fade-in slide-in-from-top-4 duration-500">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-muted">
                        {storageProvider === 'mongodb-atlas' || storageProvider === 'neon-postgres' ? 'Connection URI' : 'Endpoint URL'}
                       </label>
                       <input 
                         type="text" 
                         value={configs[`${storageProvider}_url`] || ''}
                         onChange={(e) => setConfigs({ ...configs, [`${storageProvider}_url`]: e.target.value })}
                         placeholder="https://..."
                         className="w-full bg-foreground/5 border border-foreground/10 rounded-xl p-3 text-sm focus:border-accent outline-none"
                       />
                    </div>
                    {storageProvider !== 'neon-postgres' && storageProvider !== 'mongodb-atlas' && (
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted">API / Private Key</label>
                        <input 
                          type="password" 
                          value={configs[`${storageProvider}_key`] || ''}
                          onChange={(e) => setConfigs({ ...configs, [`${storageProvider}_key`]: e.target.value })}
                          placeholder="Secret key..."
                          className="w-full bg-foreground/5 border border-foreground/10 rounded-xl p-3 text-sm focus:border-accent outline-none"
                        />
                      </div>
                    )}
                    {(storageProvider === 'appwrite-db' || storageProvider === 'firebase-firestore') && (
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted">Project ID</label>
                        <input 
                          type="text" 
                          value={configs[`${storageProvider}_project_id`] || ''}
                          onChange={(e) => setConfigs({ ...configs, [`${storageProvider}_project_id`]: e.target.value })}
                          placeholder="Project identifier..."
                          className="w-full bg-foreground/5 border border-foreground/10 rounded-xl p-3 text-sm focus:border-accent outline-none"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-8 border-t border-foreground/10 flex justify-between items-center bg-foreground/[0.02]">
          <div className="flex gap-2 items-center text-accent">
            <Globe className="w-4 h-4 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest">Sovereign Mode: Local-Preferred</span>
          </div>
          <button 
            onClick={handleSave}
            className="btn-primary px-8 py-3 rounded-xl font-bold flex items-center gap-2"
          >
            <Save className="w-4 h-4" /> Save Configuration
          </button>
        </div>
      </div>
    </div>
  );
}
