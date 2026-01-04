import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = process.env.GEMINI_API_KEY || "";

if (!API_KEY) {
  console.warn("GEMINI_API_KEY is not set");
}

const genAI = new GoogleGenerativeAI(API_KEY);

// Gemini 2.5 Flash model with thinking capability
const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
  // @ts-ignore - thinkingBudget might not be in the types yet
  generationConfig: { thinkingBudget: 1000 }
});

export interface ValidationResult {
  status: "APPROVED" | "REJECTED";
  reasoning: string;
  confidence: number;
}

export const validateSubmission = async (
  taskDescription: string,
  submissionUrl: string
): Promise<ValidationResult> => {
  try {
    // In a real production app, we would fetch the image from submissionUrl 
    // and pass it as an inlineData part to the model.
    
    const prompt = `
      You are the Catch Protocol Validator. You will receive a task description and a submission URL.
      
      Task Description: "${taskDescription}"
      Submission URL: "${submissionUrl}"

      1. Reason through the requirements.
      2. Check if the submission (image/text) matches the task.
      3. Output a structured JSON: {"status": "APPROVED" | "REJECTED", "reasoning": "...", "confidence": 0-100}.
      
      Only return the JSON string.
    `;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();
    
    // Clean up markdown code blocks if present
    const jsonString = text.replace(/```json/g, '').replace(/```/g, '').trim();
    
    return JSON.parse(jsonString) as ValidationResult;
  } catch (error) {
    console.error("Gemini Validation Error:", error);
    return {
      status: "REJECTED",
      reasoning: "AI Validation Failed due to error: " + (error as any).message,
      confidence: 0
    };
  }
};
