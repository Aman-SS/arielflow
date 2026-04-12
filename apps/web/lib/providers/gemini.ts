import { LLMConfig, LLMProvider } from "./types";

export const GeminiProvider: LLMProvider = {
  id: 'gemini',
  name: 'Google Gemini',
  generateDiagram: async (prompt: string, currentCode: string, config: LLMConfig): Promise<string> => {
    const apiKey = config.apiKey;
    const model = config.model || 'gemini-1.5-pro';
    
    if (!apiKey) throw new Error("Gemini API Key is required");

    const systemPrompt = `You are an expert Mermaid.js architect. 
Your task is to generate or update a Mermaid diagram based on the user's request.
ONLY return the Mermaid code block content. Do not include markdown backticks.
Current Code:
${currentCode}`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          { role: 'user', parts: [{ text: systemPrompt + "\n\nUser Request: " + prompt }] }
        ],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 4096,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Gemini error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.candidates[0].content.parts[0].text.trim();
  },
  
  streamDiagram: async (prompt: string, currentCode: string, config: LLMConfig, onDelta: (delta: string) => void): Promise<void> => {
    const apiKey = config.apiKey;
    const model = config.model || 'gemini-1.5-pro';
    
    if (!apiKey) throw new Error("Gemini API Key is required");

    const systemPrompt = `You are an expert Mermaid.js architect. 
Your task is to generate or update a Mermaid diagram based on the user's request.
ONLY return the Mermaid code block content. Do not include markdown backticks.
Current Code:
${currentCode}`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          { role: 'user', parts: [{ text: systemPrompt + "\n\nUser Request: " + prompt }] }
        ],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 4096,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Gemini error: ${response.statusText}`);
    }

    const reader = response.body?.getReader();
    if (!reader) return;

    const decoder = new TextDecoder();
    let fullResponse = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      
      const chunk = decoder.decode(value, { stream: true });
      // Google's stream is a JSON array of objects
      try {
        // This is a bit simplified, usually you'd need a more robust JSON stream parser
        const parts = chunk.split('\r\n');
        for (const part of parts) {
            if (!part.trim() || part.trim() === '[' || part.trim() === ']') continue;
            const cleanedPart = part.replace(/^,/, '').trim();
            if (!cleanedPart) continue;
            
            const json = JSON.parse(cleanedPart);
            if (json.candidates?.[0]?.content?.parts?.[0]?.text) {
                fullResponse += json.candidates[0].content.parts[0].text;
                onDelta(fullResponse);
            }
        }
      } catch (e) {
        // Ignore parse errors for partial chunks
      }
    }
  }
};
