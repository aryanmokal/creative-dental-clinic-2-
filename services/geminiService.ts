
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getDentalAdvice = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: "You are an AI Dental Assistant for 'Creative Dental Clinic' in Pune. Provide professional, friendly, and concise dental advice. Always encourage users to book an appointment for a physical check-up if they describe pain or serious issues. Do not provide medical prescriptions. Keep it focused on dental care.",
      },
    });
    return response.text || "I'm sorry, I couldn't process that. Please contact our clinic directly at +91 99222 12345.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI Assistant. Please call us for immediate assistance.";
  }
};
