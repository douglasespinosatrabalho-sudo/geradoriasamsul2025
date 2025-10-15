
import { GoogleGenAI, Modality } from "@google/genai";

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result.split(',')[1]);
      } else {
        resolve(''); // Should not happen with readAsDataURL
      }
    };
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
};

export const generateFurnitureImage = async (
  imageFile: File,
  roomType: string,
  style: string
): Promise<string> => {
  // Assume process.env.API_KEY is available
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY is not set in environment variables");
  }
  const ai = new GoogleGenAI({ apiKey });

  const imagePart = await fileToGenerativePart(imageFile);

  const prompt = `
    Analise esta imagem de um(a) "${roomType}". 
    Redesenhe o ambiente adicionando móveis e decoração no estilo "${style}". 
    Os novos itens devem se integrar de forma realista ao espaço, respeitando a iluminação, sombras e perspectiva existentes. 
    Não altere a estrutura do cômodo (paredes, janelas, piso). Gere apenas a imagem resultante.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image', // 'nano banana'
    contents: {
      parts: [imagePart, { text: prompt }],
    },
    config: {
      responseModalities: [Modality.IMAGE],
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return part.inlineData.data;
    }
  }

  throw new Error("Nenhuma imagem foi gerada pela API.");
};
