import { LLMConfig, LLMProvider } from "./types";

export const AnthropicProvider: LLMProvider = {
  id: 'anthropic',
  name: 'Anthropic (Claude)',
  generateDiagram: async (prompt: string, currentCode: string, config: LLMConfig): Promise<string> => {
    const apiKey = config.apiKey;
    const model = config.model || 'claude-3-5-sonnet-20240620';
    
    if (!apiKey) throw new Error("Anthropic API Key is required");

    const systemPrompt = `You are an expert Mermaid.js architect. 
Your task is to generate or update a Mermaid diagram based on the user's request.
ONLY return the Mermaid code block content. Do not include markdown backticks.
Current Code:
${currentCode}`;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'dangerously-allow-browser': 'true' // Note: This is usually for client-side SDKs, but we're doing fetch
      },
      body: JSON.stringify({
        model: model,
        system: systemPrompt,
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 4096,
        temperature: 0.2,
      }),
    });

    if (!response.ok) {
      throw new Error(`Anthropic error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.content[0].text.trim();
  },
  
  streamDiagram: async (prompt: string, currentCode: string, config: LLMConfig, onDelta: (delta: string) => void): Promise<void> => {
    const apiKey = config.apiKey;
    const model = config.model || 'claude-3-5-sonnet-20240620';
    
    if (!apiKey) throw new Error("Anthropic API Key is required");

    const systemPrompt = `You are an expert Mermaid.js architect. 
Your task is to generate or update a Mermaid diagram based on the user's request.
ONLY return the Mermaid code block content. Do not include markdown backticks.
Current Code:
${currentCode}`;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: model,
        system: systemPrompt,
        messages: [{ role: 'user', content: prompt }],
        stream: true,
        max_tokens: 4096,
        temperature: 0.2,
      }),
    });

    if (!response.ok) {
      throw new Error(`Anthropic error: ${response.statusText}`);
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
        if (!line.startsWith('data: ')) continue;
        const dataStr = line.slice(6);
        
        try {
          const json = JSON.parse(dataStr);
          if (json.type === 'content_block_delta' && json.delta?.text) {
            fullResponse += json.delta.text;
            onDelta(fullResponse);
          }
        } catch (e) {
          // Ignore parse errors
        }
      }
    }
  }
};
