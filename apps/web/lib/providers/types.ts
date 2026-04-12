export interface LLMMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface LLMConfig {
  apiKey?: string;
  baseUrl?: string;
  model?: string;
}

export interface LLMProvider {
  id: string;
  name: string;
  generateDiagram: (prompt: string, currentCode: string, config: LLMConfig) => Promise<string>;
  streamDiagram?: (prompt: string, currentCode: string, config: LLMConfig, onDelta: (delta: string) => void) => Promise<void>;
}

export interface StorageConfig {
  url?: string;
  anonKey?: string;
  database?: string;
  region?: string;
  projectId?: string;
}

export interface StorageProvider {
  id: string;
  name: string;
  saveProject: (id: string, name: string, code: string, config: StorageConfig) => Promise<void>;
  getProject: (id: string, config: StorageConfig) => Promise<{ name: string, code: string }>;
  listProjects: (config: StorageConfig) => Promise<Array<{ id: string, name: string }>>;
}

export type ProviderType = 'llm' | 'storage';
