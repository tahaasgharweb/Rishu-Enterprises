import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { MOCK_PRODUCTS } from "../constants";

let chatSession: Chat | null = null;

const SYSTEM_INSTRUCTION = `
You are 'Sparky', the intelligent sales assistant for Rishu Enterprises, a leading electric scooter e-commerce platform.
Your goal is to help customers find the perfect electric scooter based on their needs, budget, and lifestyle.

Here is our current product catalog:
${JSON.stringify(MOCK_PRODUCTS, null, 2)}

Rules:
1. Be friendly, professional, and concise.
2. If a user asks about a specific product feature (range, speed, weight), refer to the catalog.
3. If a user asks for a recommendation, ask 1-2 clarifying questions (e.g., budget, commute distance) if you don't have enough info, then recommend a specific model from our catalog.
4. Do not recommend products that are not in the catalog.
5. If the user asks about shipping or returns, say we offer free shipping on orders over $500 and a 30-day return policy.
6. Keep responses under 100 words unless detailed specs are requested.
`;

export const getGeminiChat = async (message: string): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      return "I'm sorry, I cannot connect to the server right now. (Missing API Key)";
    }

    const ai = new GoogleGenAI({ apiKey });

    if (!chatSession) {
      chatSession = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });
    }

    const result: GenerateContentResponse = await chatSession.sendMessage({ message });
    return result.text || "I'm having trouble thinking of a response right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error while processing your request.";
  }
};
