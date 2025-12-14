import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize the API client
// Ideally, in a production app, we wouldn't expose the API key client-side like this without a proxy,
// but for this demo per instructions, we use process.env.API_KEY directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are "Sensei AI", a world-class instructor in sports, martial arts, and outdoor games. 
Your tone is encouraging, disciplined, and wise.
When users ask about a specific move, explain it step-by-step with safety warnings.
If a user asks for a visual, describe it vividly.
Do not provide instructions for lethal force or dangerous violence; focus on sport, art, and self-defense technique.
`;

export const chatWithSensei = async (
  message: string,
  history: { role: 'user' | 'model'; text: string }[]
): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    // Construct history for context (simplified for stateless calls or using chat session)
    // We will use generateContent for simplicity with history injected into prompt if needed, 
    // or properly use chats.create if we want to maintain state. 
    // Let's use chats.create for better conversation flow.
    
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "I apologize, student. I could not grasp your meaning.";
  } catch (error) {
    console.error("Gemini Text Error:", error);
    return "The spirits of the internet are disrupted. Please try again later.";
  }
};

export const generateMoveImage = async (prompt: string): Promise<string | null> => {
  try {
    // Using gemini-2.5-flash-image for generation as per specific system instructions
    // to use it by default.
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `Generate a realistic, high-quality image of this sports action: ${prompt}` }]
      },
      config: {
        imageConfig: {
          aspectRatio: "4:3",
        }
      }
    });

    // Iterate to find the image part
    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64String = part.inlineData.data;
          return `data:image/png;base64,${base64String}`;
        }
      }
    }
    return null;
  } catch (error) {
    console.error("Gemini Image Error:", error);
    return null;
  }
};