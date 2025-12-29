import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAdDescription = async (title: string, keywords: string): Promise<string> => {
  try {
    const model = 'gemini-3-flash-preview';
    const prompt = `
      You are an expert sales copywriter for a Persian classifieds app like Sheypoor.
      Write a compelling, professional, and friendly product description (in Persian) for an item with the title: "${title}".
      Key details/keywords provided by user: "${keywords}".
      
      Rules:
      1. Keep it concise (under 100 words).
      2. Use emojis sparingly.
      3. Focus on benefits and condition.
      4. Return ONLY the Persian text, no extra conversational filler.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "متاسفانه در تولید توضیحات مشکلی پیش آمد. لطفا دوباره تلاش کنید.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "خطا در ارتباط با هوش مصنوعی.";
  }
};

export const aiSearchAssistant = async (userInput: string) => {
  try {
    const model = 'gemini-3-flash-preview';
    const prompt = `
      You are a smart search assistant for a Persian classifieds app.
      Analyze the user's natural language request: "${userInput}".
      
      Available Categories: "همه", "وسایل نقلیه", "املاک", "الکترونیک", "خانه و آشپزخانه", "وسایل شخصی", "استخدام".

      Extract the following and return as a JSON object:
      1. query: The main search keywords in Persian (remove stop words like "I want to buy").
      2. category: The most relevant category from the list above. Default to "همه".
      3. maxPrice: Maximum price if mentioned (convert textual numbers like '500 million' to numeric 500000000). Return 0 if not specified.
      4. isUrgent: boolean (true if user mentions 'fouri', 'urgent', 'fast').

      Response Format:
      {
        "query": "...",
        "category": "...",
        "maxPrice": 0,
        "isUrgent": false
      }
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Gemini Search Error:", error);
    return null;
  }
};