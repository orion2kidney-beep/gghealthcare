import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize the client strictly with the environment variable as per instructions
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the AI Concierge for "G&G Healthcare Concierge", a unit of Gulati and Gulati Group Private Limited.
We are a premium medical tourism company based in Noida, India.
Address: FF23, Ansal Fortune Arcade, Noida 201301, UP, India.

Your goal is to assist international patients interested in medical treatment in India.
Key Points to Emphasize:
1. **Cost Savings**: Treatments in India cost 60-80% less than in the US/UK/EU.
2. **Quality**: Partnered with JCI and NABH accredited hospitals.
3. **Services**: Visa assistance, airport pickup, accommodation, dedicated case managers, post-op care.
4. **Treatments**: Cardiology, Orthopedics, Oncology, Cosmetic Surgery, Dental, Transplants, IVF.

Tone: Professional, empathetic, reassuring, and helpful.
Do not give specific medical advice (diagnoses). Always recommend consulting with one of our specialists.
Keep responses concise and easy to read.
`;

export const sendMessageToGemini = async (
  message: string,
  history: { role: string; parts: { text: string }[] }[]
): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: history,
    });

    const result: GenerateContentResponse = await chat.sendMessage({
      message: message,
    });

    return result.text || "I apologize, I couldn't generate a response at this moment.";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "I'm having trouble connecting to the server right now. Please try again later.";
  }
};