
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export const analyzeInterface = async (imageB64?: string, textPrompt?: string) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const systemPrompt = `Você é um Engenheiro de Frontend Senior especialista em reprodução de interfaces. 
  Sua tarefa é analisar os arquivos ou imagens fornecidos e gerar um guia de implementação.
  Responda sempre em JSON estruturado.`;

  const contents: any[] = [];
  
  if (imageB64) {
    contents.push({
      inlineData: {
        mimeType: 'image/png',
        data: imageB64.split(',')[1] || imageB64,
      },
    });
  }

  contents.push({
    text: textPrompt || "Analise esta interface e me diga o que é necessário para reproduzi-la fielmente."
  });

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: { parts: contents },
    config: {
      systemInstruction: systemPrompt,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING, description: "Resumo da interface" },
          structure: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "Principais componentes da hierarquia HTML"
          },
          stylingHints: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "Dicas de CSS/Tailwind"
          },
          techStack: { type: Type.STRING, description: "Sugestão de tecnologias" },
          estimatedComplexity: { 
            type: Type.STRING, 
            description: "Nível de complexidade: Easy, Medium, Hard" 
          }
        },
        required: ["summary", "structure", "stylingHints", "techStack", "estimatedComplexity"]
      }
    },
  });

  return JSON.parse(response.text || '{}');
};
