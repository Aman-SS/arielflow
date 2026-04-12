import { LLMProvider, StorageProvider } from "./types";
import { OllamaProvider } from "./ollama";
import { OpenAIProvider } from "./openai";
import { GroqProvider } from "./groq";
import { AnthropicProvider } from "./anthropic";
import { GeminiProvider } from "./gemini";
import { HuggingFaceProvider } from "./huggingface";

// Default implementation uses official integrated endpoint
export const ArielFlowLLM: LLMProvider = {
  ...OllamaProvider,
  id: 'arielflow-llm',
  name: 'ArielFlow Integrated',
};

export const AVAILABLE_LLM_PROVIDERS: LLMProvider[] = [
  ArielFlowLLM,
  OllamaProvider,
  { ...GroqProvider, name: 'Groq (Llama 3 / Mixtral)' },
  { ...HuggingFaceProvider, name: 'Hugging Face (Open Models)' },
  OpenAIProvider,
  AnthropicProvider,
  GeminiProvider
];

export const ArielFlowStorage: StorageProvider = {
  id: 'arielflow-storage',
  name: 'ArielFlow Cloud (Supabase)',
  saveProject: async (id, name, code, config) => {
    console.log("Saving to integrated storage...", { id, name });
  },
  getProject: async (id, config) => {
    return { name: "Sample Integrated Project", code: "" };
  },
  listProjects: async (config) => {
    return [];
  }
};

export const AVAILABLE_STORAGE_PROVIDERS: StorageProvider[] = [
  ArielFlowStorage,
  {
    id: 'local-browser',
    name: 'Local Browser (LocalStorage)',
    saveProject: async () => {},
    getProject: async () => ({ name: '', code: '' }),
    listProjects: async () => []
  },
  {
    id: 'supabase-custom',
    name: 'Supabase (Private Cloud)',
    saveProject: async () => {},
    getProject: async () => ({ name: '', code: '' }),
    listProjects: async () => []
  },
  {
    id: 'neon-postgres',
    name: 'Neon (Serverless Postgres)',
    saveProject: async () => {},
    getProject: async () => ({ name: '', code: '' }),
    listProjects: async () => []
  },
  {
    id: 'appwrite-db',
    name: 'Appwrite (Self-Hosted/Cloud)',
    saveProject: async () => {},
    getProject: async () => ({ name: '', code: '' }),
    listProjects: async () => []
  },
  {
    id: 'mongodb-atlas',
    name: 'MongoDB Atlas',
    saveProject: async () => {},
    getProject: async () => ({ name: '', code: '' }),
    listProjects: async () => []
  },
  {
    id: 'firebase-firestore',
    name: 'Firebase / Firestore',
    saveProject: async () => {},
    getProject: async () => ({ name: '', code: '' }),
    listProjects: async () => []
  }
];
