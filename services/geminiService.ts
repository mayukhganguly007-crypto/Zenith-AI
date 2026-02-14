
import { GoogleGenAI, Type } from "@google/genai";
import { DiagnosticEntry, Solution, GroundingSource } from "../types";

// Always use the process.env.API_KEY directly in the constructor
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeProblem = async (
  problem: string, 
  userContext: string,
  latitude?: number,
  longitude?: number
): Promise<Partial<DiagnosticEntry>> => {
  const model = 'gemini-3-pro-preview';
  
  const systemPrompt = `You are a World-Class Resilience Assistance Engine (Zenith). 
  Your goal is to maintain the user's positivity by applying the "5 Whys" root-cause analysis.
  You must provide:
  1. The hidden real cause of the problem.
  2. Quantitative assessment of the impact.
  3. Actionable solutions.
  4. Search-grounded real-world data (tools, local resources, or peer-reviewed methods).
  
  Always be empathetic yet clinical and data-driven.`;

  const response = await ai.models.generateContent({
    model,
    contents: `Analyze this problem: "${problem}". Context: ${userContext}`,
    config: {
      systemInstruction: systemPrompt,
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          rootCause: { type: Type.STRING, description: "The identified fundamental cause." },
          positivityScore: { type: Type.NUMBER, description: "Projected positivity score after resolution (1-10)." },
          stressLevel: { type: Type.NUMBER, description: "Current estimated stress level (1-10)." },
          solutions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                actionStep: { type: Type.STRING }
              },
              required: ["title", "description", "actionStep"]
            }
          }
        },
        required: ["rootCause", "positivityScore", "stressLevel", "solutions"]
      }
    }
  });

  const parsedResponse = JSON.parse(response.text || '{}');
  const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  
  const sources: GroundingSource[] = groundingChunks
    .filter((c: any) => c.web)
    .map((c: any) => ({
      title: c.web.title,
      uri: c.web.uri
    }));

  return {
    ...parsedResponse,
    groundingSources: sources
  };
};