import { GoogleGenAI, Type } from "@google/genai";
import { TripPreferences, TripItinerary } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const extractRawText = (response: any): string => {
  if (!response) return "";
  if (typeof response === "string") return response;
  if (response.text) return response.text;

  // Try common response shapes
  if (Array.isArray(response.output)) {
    return response.output
      .map((o: any) => {
        if (typeof o === "string") return o;
        if (o.content && Array.isArray(o.content)) {
          return o.content.map((c: any) => c.text ?? (typeof c === "string" ? c : "")).join(" ");
        }
        return o.text ?? "";
      })
      .join(" ");
  }

  if (Array.isArray(response.candidates)) {
    return response.candidates
      .map((c: any) =>
        Array.isArray(c.content) ? c.content.map((cc: any) => cc.text ?? "").join(" ") : c.text ?? ""
      )
      .join(" ");
  }

  // Fallback: stringify
  try {
    return JSON.stringify(response);
  } catch {
    return String(response);
  }
};

const tryParseJson = (text: string): any => {
  // quick attempt
  try {
    return JSON.parse(text);
  } catch {
    // attempt to extract JSON substring between first { and last }
    const first = text.indexOf("{");
    const last = text.lastIndexOf("}");
    if (first === -1 || last === -1 || last <= first) {
      throw new Error("No JSON object found in model response.");
    }

    let candidate = text.slice(first, last + 1);

    // Basic cleanup attempts
    candidate = candidate.replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
    candidate = candidate.replace(/,\s*}/g, "}").replace(/,\s*]/g, "]");
    // Remove control chars that may break parsing
    candidate = candidate.replace(/[\x00-\x1F]+/g, " ");
    // Try parse cleaned candidate
    try {
      return JSON.parse(candidate);
    } catch (e) {
      // final failure: include diagnostic snippet
      const snippet = candidate.slice(0, 2000);
      throw new Error(`Unable to parse JSON after cleanup. Snippet: ${snippet}`);
    }
  }
};

export const generateTripItinerary = async (prefs: TripPreferences): Promise<TripItinerary> => {
  const modelId = "gemini-2.5-flash"; // Good balance of speed and reasoning for JSON structure

  // Enhanced prompt acting as a hybrid recommendation engine
  const prompt = `
    Act as a Hybrid AI Travel Recommendation Engine. 
    1. ANALYZE the user's request using simulated collaborative filtering (based on similar traveler profiles for ${prefs.travelers} with ${prefs.budget} budget).
    2. PERFORM sentiment analysis on the interest tags: ${prefs.interests.join(", ")} to determine the trip vibe (e.g., Relaxed vs. Adrenaline-fueled).
    3. GENERATE a personalized travel itinerary for ${prefs.destination || "a highly recommended trending destination matching their interests"} for ${prefs.duration} days.

    Constraints:
    - Travelers: ${prefs.travelers}
    - Budget: ${prefs.budget}
    - Interests: ${prefs.interests.join(", ")}
    
    Output Requirements:
    - Provide a detailed day-by-day itinerary.
    - Ensure logical routing and realistic timing.
    - Include estimated costs for activities.
    
    Return the response in valid JSON format matching this schema:
    {
      "destination": "City, Country",
      "summary": "A brief 2-sentence summary of the trip vibe, highlighting why this specific destination was chosen based on the user profile.",
      "estimatedTotalCost": "Estimated cost range (e.g. $500 - $800)",
      "itinerary": [
        {
          "day": 1,
          "theme": "Arrival and Exploration",
          "activities": [
            {
              "time": "Morning",
              "activity": "Name of activity",
              "description": "Short description",
              "cost": "Estimated cost or Free"
            }
          ]
        }
      ]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            destination: { type: Type.STRING },
            summary: { type: Type.STRING },
            estimatedTotalCost: { type: Type.STRING },
            itinerary: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.INTEGER },
                  theme: { type: Type.STRING },
                  activities: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        time: { type: Type.STRING },
                        activity: { type: Type.STRING },
                        description: { type: Type.STRING },
                        cost: { type: Type.STRING }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    });

    const raw = extractRawText(response);
    try {
      const parsed = tryParseJson(raw);
      return parsed as TripItinerary;
    } catch (parseError) {
      console.error("Gemini Trip Generation Error: JSON parse failed", {
        error: parseError,
        rawResponsePreview: raw.slice(0, 2000),
        fullResponse: response
      });
      throw parseError;
    }
  } catch (error) {
    console.error("Gemini Trip Generation Error:", error);
    throw error;
  }
};

export const createChatSession = () => {
  return ai.chats.create({
    model: "gemini-2.5-flash",
    config: {
      systemInstruction: "You are SmartTour Assistant, an advanced AI travel concierge. You combine data-driven recommendations with friendly, conversational advice. You can help plan trips, suggest flights, and offer local cultural insights. Be concise, witty, and always prioritize the user's budget and style preferences.",
    }
  });
};