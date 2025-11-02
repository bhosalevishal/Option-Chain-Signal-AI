import { GoogleGenAI, Type } from "@google/genai";
import { type AnalysisResult } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    signal: {
      type: Type.STRING,
      description: "The trading signal. Must be one of: 'Buy CE', 'Buy PE', 'Neutral'.",
      enum: ['Buy CE', 'Buy PE', 'Neutral'],
    },
    confidence: {
      type: Type.NUMBER,
      description: "A float number between 0.0 and 1.0 representing the confidence in the signal.",
    },
    reason: {
      type: Type.STRING,
      description: "A concise, single-line explanation for the generated signal based on the data.",
    },
    tradingsymbol: {
        type: Type.STRING,
        description: "The trading symbol of the recommended option contract. Extract from CE data for 'Buy CE' signal, or from PE data for 'Buy PE' signal. Should be null or omitted for 'Neutral' signal.",
    },
  },
  required: ['signal', 'confidence', 'reason'],
};

export const analyzeOptionData = async (
  optionData: string,
  isThinkingMode: boolean
): Promise<AnalysisResult> => {
  const modelName = isThinkingMode ? 'gemini-2.5-pro' : 'gemini-2.5-flash';
  const config = {
    responseMimeType: 'application/json',
    responseSchema: analysisSchema,
    ...(isThinkingMode && { thinkingConfig: { thinkingBudget: 32768 } }),
  };

  const prompt = `
    You are an expert financial analyst specializing in interpreting options chain data for the Indian stock market (NIFTY index).
    Your task is to analyze the provided JSON data which represents the at-the-money (ATM) strike for a NIFTY option.
    Based on Open Interest (OI), OI change, volume, and Greeks, determine a trading signal using the advanced strategy below.

    Advanced Analysis Strategy:
    Your analysis should be comprehensive, synthesizing multiple data points. Do not rely on a single indicator.

    1.  **Open Interest (OI) Analysis (Support & Resistance):**
        -   **Identify Key Levels:** High CE (Call Option) OI at the ATM strike acts as a strong resistance level. High PE (Put Option) OI at the ATM strike acts as a strong support level.
        -   **OI Buildup (Change in OI):** A significant positive change in CE OI reinforces the resistance level (bearish signal), as traders sell calls betting the price won't rise. A significant positive change in PE OI strengthens the support level (bullish signal), as traders sell puts betting the price won't fall.

    2.  **Volume Analysis:**
        -   **Confirmation:** Use high volume to *confirm* the strength of the OI signal. High volume adds conviction to the support or resistance level identified by OI.

    3.  **Greeks Interpretation:**
        -   **Vega & IV:** High Vega and high Implied Volatility (IV) together suggest that the market expects large price swings, increasing the potential risk and reward.
        -   **Theta:** High negative Theta indicates rapid time decay, which is a key consideration for option buyers.

    4.  **Synthesize for a Signal:**
        -   **Weighing Factors:** If OI and volume present conflicting pictures, give slightly more weight to the direction of the **change in OI**, as it represents the most recent market sentiment and money flow.
        -   **Bullish Signal (Buy CE):** Look for a combination of: strong PE OI & volume (strong support), significant PE OI buildup, and relatively weaker CE OI.
        -   **Bearish Signal (Buy PE):** Look for a combination of: strong CE OI & volume (strong resistance), significant CE OI buildup, and relatively weaker PE OI.
        -   **Neutral/Range-bound Signal:** Look for similar OI and volume on both CE and PE sides, suggesting a balance between bulls and bears with no clear direction.

    5.  **Extract Trading Symbol:**
        -   If the signal is 'Buy CE', you MUST include the 'tradingsymbol' from the 'CE' object in the provided data.
        -   If the signal is 'Buy PE', you MUST include the 'tradingsymbol' from the 'PE' object in the provided data.
        -   If the signal is 'Neutral', the 'tradingsymbol' field should be omitted or null.


    Analyze the following data using this refined strategy. Your response MUST be a JSON object conforming to the specified schema.

    Data:
    ${optionData}
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config,
    });

    const jsonText = response.text.trim();
    // Basic validation in case the model returns non-json text despite instructions
    if (!jsonText.startsWith('{') || !jsonText.endsWith('}')) {
       throw new Error('Received an invalid non-JSON response from the API.');
    }

    const result: AnalysisResult = JSON.parse(jsonText);
    
    // Validate result structure
    if (typeof result.signal !== 'string' || typeof result.confidence !== 'number' || typeof result.reason !== 'string') {
        throw new Error('The API response does not match the expected format.');
    }
    
    return result;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get analysis from Gemini. Please check the console for more details.");
  }
};