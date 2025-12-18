import { GoogleGenAI, Type } from "@google/genai";
import { NutritionAnalysis } from "../types";

export const analyzeFoodImage = async (base64Image: string, apiKey: string): Promise<NutritionAnalysis> => {
  if (!apiKey) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey });

  // Clean the base64 string if it contains the data URL prefix
  const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, "");

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: cleanBase64,
          },
        },
        {
          text: `Ты "Дружелюбный сосед Нутрициолог" (в стиле Человека-паука, веселый, энергичный). Проанализируй это изображение еды. 
          1. Определи все продукты. Добавь эмодзи.
          2. Оцени вес (г), калории, белки, жиры, углеводы.
          3. Рассчитай "Health Score" (Индекс здоровья) от 0 до 100.
          4. Оцени гликемическую нагрузку (Low, Medium, High).
          5. Дай краткое резюме (summary) весело, можно использовать сленг комиксов ("Бам!", "Ух ты!", "Паучье чутьё подсказывает...").
          
          Верни ответ строго в формате JSON.`,
        },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: "Название на русском" },
                emoji: { type: Type.STRING },
                calories: { type: Type.NUMBER },
                protein: { type: Type.NUMBER },
                fat: { type: Type.NUMBER },
                carbs: { type: Type.NUMBER },
                weight_g: { type: Type.NUMBER },
                description: { type: Type.STRING }
              },
              required: ["name", "emoji", "calories", "protein", "fat", "carbs", "weight_g"]
            }
          },
          total_calories: { type: Type.NUMBER },
          total_protein: { type: Type.NUMBER },
          total_fat: { type: Type.NUMBER },
          total_carbs: { type: Type.NUMBER },
          health_score: { type: Type.NUMBER, description: "Оценка полезности 0-100" },
          glycemic_rating: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
          summary: { type: Type.STRING, description: "Веселое резюме в стиле комиксов" }
        },
        required: ["items", "total_calories", "total_protein", "total_fat", "total_carbs", "summary", "health_score", "glycemic_rating"]
      }
    }
  });

  if (!response.text) {
    throw new Error("No response from Gemini");
  }

  const data = JSON.parse(response.text) as NutritionAnalysis;
  return data;
};