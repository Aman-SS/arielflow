import { LLMConfig, LLMProvider } from "./types";

export const OpenAIProvider: LLMProvider = {
  id: 'openai',
  name: 'OpenAI (GPT-4o)',
  generateDiagram: async (prompt: string, currentCode: string, config: LLMConfig): Promise<string> => {
    const apiKey = config.apiKey;
    const model = config.model || 'gpt-4o';
    
    if (!apiKey) throw new Error("OpenAI API Key is required");

    const systemPrompt = `You are an expert Mermaid.js architect. 
Your task is to generate or update a Mermaid diagram based on the user's request.
ONLY return the Mermaid code block content. Do not include markdown backticks.
Current Code:
${currentCode}`;

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: prompt }
          ],
          temperature: 0.2,
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.choices[0].message.content.trim();
    } catch (error) {
      console.error("OpenAI Generation Error:", error);
      throw error;
    }
  },
  
  streamDiagram: async (prompt: string, currentCode: string, config: LLMConfig, onDelta: (delta: string) => void): Promise<void> => {
    const apiKey = config.apiKey;
    const model = config.model || 'gpt-4o';
    
    if (!apiKey) throw new Error("OpenAI API Key is required");

    const systemPrompt = `You are an expert Mermaid.js architect. 
Your task is to generate or update a Mermaid diagram based on the user's request.
ONLY return the Mermaid code block content. Do not include markdown backticks.
Current Code:
${currentCode}`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: prompt }
        ],
        stream: true,
        temperature: 0.2,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI error: ${response.statusText}`);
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
        const data = line.slice(6);
        if (data === '[DONE]') break;
        
        try {
          const json = JSON.parse(data);
          const delta = json.choices[0].delta?.content;
          if (delta) {
            fullResponse += delta;
            onDelta(fullResponse);
          }
        } catch (e) {
          // Ignore parse errors for partial chunks
        }
      }
    }
  }
};
