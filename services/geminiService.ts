import { GoogleGenAI, Type } from "@google/genai";
import { TemplateVariable } from "../types";

const apiKey = process.env.API_KEY || '';

// Helper to get AI instance.
// Note: In a real production app, you'd want better error handling if key is missing.
const getAiClient = () => {
  if (!apiKey) {
    console.error("API Key is missing");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

/**
 * Uses Gemini to extract structured data from a natural language prompt 
 * based on the required fields of a template.
 */
export const extractDataForTemplate = async (
  userPrompt: string,
  variables: TemplateVariable[]
): Promise<Record<string, string>> => {
  const ai = getAiClient();
  if (!ai) return {};

  const variableKeys = variables.map(v => v.key);
  
  // Construct the schema dynamically based on the template variables
  const properties: Record<string, any> = {};
  variables.forEach(v => {
    properties[v.key] = {
      type: Type.STRING,
      description: `Value for ${v.label} (${v.description || ''})`
    };
  });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `
        Extract information from the following text to fill a form.
        User Text: "${userPrompt}"
        
        If information is missing, make a reasonable professional guess or leave it empty string if totally unknown.
        Focus on being professional.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: properties,
          required: variableKeys, // Try to fill all if possible
        }
      }
    });

    const text = response.text;
    if (!text) return {};
    
    return JSON.parse(text);
  } catch (error) {
    console.error("Error calling Gemini:", error);
    return {};
  }
};

/**
 * Uses Gemini to improve the phrasing of specific fields in the document
 */
export const polishText = async (text: string): Promise<string> => {
  const ai = getAiClient();
  if (!ai) return text;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Rewrite the following text to be more professional, concise, and legally sound suitable for a business document: "${text}"`,
    });
    return response.text || text;
  } catch (error) {
    console.error("Error polishing text:", error);
    return text;
  }
};