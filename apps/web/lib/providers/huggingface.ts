import { LLMConfig, LLMProvider } from "./types";

export const HuggingFaceProvider: LLMProvider = {
  id: 'huggingface',
  name: 'Hugging Face (Inference API)',
  generateDiagram: async (prompt: string, currentCode: string, config: LLMConfig): Promise<string> => {
    const apiKey = config.apiKey;
    const model = config.model || 'meta-llama/Meta-Llama-3-70B-Instruct';
    
    if (!apiKey) throw new Error("Hugging Face API Token is required");

    const systemPrompt = `You are an expert Mermaid.js architect. 
Your task is to generate or update a Mermaid diagram based on the user's request.
ONLY return the Mermaid code block content. Do not include markdown backticks.
Current Code:
${currentCode}`;

    const response = await fetch(`https://api-inference.huggingface.co/models/${model}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        inputs: `<|begin_of_text|><|start_header_id|>system<|end_header_id|>\n\n${systemPrompt}<|eot_id|><|start_header_id|>user<|end_header_id|>\n\n${prompt}<|eot_id|><|start_header_id|>assistant<|end_header_id|>\n\n`,
        parameters: {
          max_new_tokens: 1024,
          temperature: 0.2,
          return_full_text: false,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Hugging Face error: ${response.statusText}`);
    }

    const data = await response.json();
    // HF response format varies by model type, but for text-generation/chat-completion:
    return data[0]?.generated_text?.trim() || data.generated_text?.trim() || "";
  }
};
