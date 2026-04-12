import { LLMConfig, LLMProvider } from "./types";

export const OllamaProvider: LLMProvider = {
  id: 'ollama-custom',
  name: 'Ollama (Local/Cloud)',
  generateDiagram: async (prompt: string, currentCode: string, config: LLMConfig): Promise<string> => {
    const baseUrl = config.baseUrl || 'http://localhost:11434';
    const model = config.model || 'llama3';
    
    const systemPrompt = `You are an expert Mermaid.js architect. 
Your task is to generate or update a Mermaid diagram based on the user's request.
ONLY return the Mermaid code block content. Do not include markdown backticks.
Current Code:
${currentCode}`;

    try {
      const response = await fetch(`${baseUrl}/api/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: model,
          prompt: prompt,
          system: systemPrompt,
          stream: false,
        }),
      });

      if (!response.ok) {
        throw new Error(`Ollama error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.response.trim();
    } catch (error) {
      console.error("Ollama Generation Error:", error);
      throw error;
    }
  },
  
  streamDiagram: async (prompt: string, currentCode: string, config: LLMConfig, onDelta: (delta: string) => void): Promise<void> => {
    const baseUrl = config.baseUrl || 'http://localhost:11434';
    const model = config.model || 'llama3';
    
    const systemPrompt = `You are an expert Mermaid.js architect. 
Your task is to generate or update a Mermaid diagram based on the user's request.
ONLY return the Mermaid code block content. Do not include markdown backticks.
Current Code:
${currentCode}`;

    const response = await fetch(`${baseUrl}/api/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: model,
        prompt: prompt,
        system: systemPrompt,
        stream: true,
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama error: ${response.statusText}`);
    }

    const reader = response.body?.getReader();
    if (!reader) return;

    const decoder = new TextDecoder();
    let fullResponse = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      
      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split('\n');
      
      for (const line of lines) {
        if (!line.trim()) continue;
        try {
          const json = JSON.parse(line);
          if (json.response) {
            fullResponse += json.response;
            onDelta(fullResponse);
          }
        } catch (e) {
          console.error("Error parsing Ollama stream chunk", e);
        }
      }
    }
  }
};
