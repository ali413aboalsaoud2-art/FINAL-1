import { GoogleGenAI } from "@google/genai";

let genAI: GoogleGenAI | null = null;

const getGenAI = (): GoogleGenAI => {
  if (!genAI) {
    const apiKey = process.env.API_KEY || '';
    if (!apiKey) {
      console.warn("Gemini API Key is missing!");
    }
    genAI = new GoogleGenAI({ apiKey });
  }
  return genAI;
};

export const generateExpertResponse = async (userMessage: string): Promise<string> => {
  try {
    const ai = getGenAI();
    // Using gemini-2.5-flash for speed and efficiency in text tasks
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userMessage,
      config: {
        systemInstruction: `You are an expert Chemical Engineer specializing in distillation processes, water purification, and laboratory equipment. 
        Provide concise, accurate, and safety-conscious advice. 
        Format your answers nicely with Markdown (lists, bold text) where appropriate.
        If the question is unrelated to science or distillation, politely steer the conversation back to the topic.`,
      }
    });
    
    return response.text || "I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to the expert database right now. Please check your API key configuration.";
  }
};
