import { GoogleGenAI } from "@google/genai";
import { Item, Transaction } from "../types";

const getAiClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const analyzeInventory = async (items: Item[], transactions: Transaction[]) => {
  const ai = getAiClient();
  
  const inventorySummary = items.map(i => `${i.name}: ${i.quantity} remaining`).join(', ');
  
  // Summarize recent transactions
  const recentSales = transactions.slice(0, 20).map(t => 
    `${t.quantity}x ${t.itemName} sold to ${t.studentId}`
  ).join('; ');

  const prompt = `
    You are an inventory assistant for a hostel mess.
    Current Inventory: ${inventorySummary}.
    Recent Transactions: ${recentSales}.
    
    Please provide a brief, 3-bullet point report:
    1. Identify items with critically low stock (under 15 units).
    2. Identify the most popular item based on recent transactions.
    3. Suggest a restocking action plan.
    
    Keep it professional and concise.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching Gemini analysis:", error);
    return "Unable to generate AI insights at this time.";
  }
};
