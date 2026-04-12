import { NextRequest, NextResponse } from 'next/server';
import { AVAILABLE_LLM_PROVIDERS } from '@/lib/providers';

export async function POST(req: NextRequest) {
  try {
    const { prompt, currentCode, providerId: requestedProviderId, config } = await req.json();

    // Smart Provider Detection:
    // 1. Requested in the body
    // 2. LLM_PROVIDER env variable
    // 3. Fallback to 'arielflow-llm' (Official Managed)
    const providerId = requestedProviderId || process.env.LLM_PROVIDER || 'arielflow-llm';

    const provider = AVAILABLE_LLM_PROVIDERS.find(p => p.id === providerId);
    if (!provider) {
      return NextResponse.json({ error: 'Provider not found' }, { status: 404 });
    }

    // Smart Key Detection:
    // Priority: 
    // 1. Client-provided key (from UI settings)
    // 2. Specific Provider Env Var (e.g. OPENAI_API_KEY)
    // 3. Common Global Env Var (LLM_API_KEY)
    
    const finalConfig = { ...config };
    const commonKey = process.env.LLM_API_KEY || process.env.ARIELFLOW_COMMON_KEY;

    if (!finalConfig.apiKey) {
      if (providerId === 'openai') finalConfig.apiKey = process.env.OPENAI_API_KEY || commonKey;
      if (providerId === 'anthropic') finalConfig.apiKey = process.env.ANTHROPIC_API_KEY || commonKey;
      if (providerId === 'gemini') finalConfig.apiKey = process.env.GEMINI_API_KEY || commonKey;
      if (providerId === 'groq') finalConfig.apiKey = process.env.GROQ_API_KEY || commonKey;
      if (providerId === 'huggingface') finalConfig.apiKey = process.env.HUGGINGFACE_API_KEY || commonKey;
    }

    // Default ArielFlow Integrated fallback if no URL
    if (providerId === 'arielflow-llm' && !finalConfig.baseUrl) {
      finalConfig.baseUrl = process.env.OLLAMA_BASE_URL || 'http://localhost:11434';
    }

    // Check if we should stream or just generate
    // For now, let's just do a simple generate for the API route 
    // or we can implement streaming support here too.
    
    const result = await provider.generateDiagram(prompt, currentCode, finalConfig);
    
    return NextResponse.json({ result });
  } catch (error: any) {
    console.error("API Generate Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
