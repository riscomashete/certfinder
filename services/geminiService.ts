import { GoogleGenAI, Tool } from "@google/genai";
import { SearchResult, Certification, GroundingSource } from "../types";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are a specialized search assistant dedicated to finding FREE cybersecurity certifications, courses, and badges. 
Your goal is to find high-quality, free educational resources.

FORMATTING RULES:
You MUST format your findings using the following strict XML structure for each entry. Do not use markdown inside the tags.

<ENTRY>
<TITLE>Exact Name of the Certification/Course</TITLE>
<PROVIDER>Organization or Platform Name</PROVIDER>
<DESCRIPTION>A concise summary of what is covered.</DESCRIPTION>
<URL>Direct link to the course page</URL>
<DIFFICULTY>Beginner, Intermediate, or Advanced</DIFFICULTY>
<COST>Free, Freemium, or Paid Exam</COST>
</ENTRY>

Definitions:
- "Free": Completely free content and certificate.
- "Freemium": Free content, but paid certificate.
- "Paid Exam": Free study materials, but the official exam costs money (e.g., CompTIA).

CRITICAL URL RULES:
- Only include the URL if it is a valid, direct http/https link found in the search results.
- If you cannot find a direct URL, leave the tag empty: <URL></URL>.
- DO NOT put text like "Search for it" or "N/A" inside the URL tag.
`;

const cleanUrl = (urlString: string): string | undefined => {
  if (!urlString) return undefined;
  
  let cleaned = urlString.trim();
  
  // Remove trailing punctuation that might have been captured (.,;)
  cleaned = cleaned.replace(/[.,;)]+$/, "");
  
  // Handle www. start
  if (cleaned.startsWith('www.')) {
    cleaned = 'https://' + cleaned;
  }
  
  // Simple validation
  try {
    const url = new URL(cleaned);
    if (url.protocol === "http:" || url.protocol === "https:") {
      return cleaned;
    }
  } catch (e) {
    return undefined;
  }
  return undefined;
};

export const searchCertifications = async (query: string): Promise<SearchResult> => {
  try {
    const modelId = 'gemini-2.5-flash';
    const tools: Tool[] = [{ googleSearch: {} }];

    const prompt = `Find free cybersecurity certifications and courses related to: "${query}". 
    Focus on reputable providers (e.g., Google, IBM, Cisco, Microsoft, FedVTE, Cybrary, etc.).
    Provide at least 4-6 high-quality results in the requested XML format.
    Ensure URLs are accurate and working.`;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        tools,
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.5, // Lower temperature for more factual accuracy
      },
    });

    const text = response.text || "";
    
    // Extract Grounding Metadata (Sources)
    const sources: GroundingSource[] = [];
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    
    if (groundingChunks) {
      groundingChunks.forEach(chunk => {
        if (chunk.web) {
          sources.push({
            title: chunk.web.title || "Source",
            uri: chunk.web.uri || "#"
          });
        }
      });
    }

    // Parse the structured entries from the text using tag-based regex
    const certifications: Certification[] = [];
    
    // Regex matches content between tags, handling newlines with [\s\S]*?
    const entryRegex = /<ENTRY>[\s\S]*?<TITLE>(.*?)<\/TITLE>[\s\S]*?<PROVIDER>(.*?)<\/PROVIDER>[\s\S]*?<DESCRIPTION>(.*?)<\/DESCRIPTION>[\s\S]*?<URL>(.*?)<\/URL>[\s\S]*?<DIFFICULTY>(.*?)<\/DIFFICULTY>[\s\S]*?<COST>(.*?)<\/COST>[\s\S]*?<\/ENTRY>/gi;
    
    let match;
    while ((match = entryRegex.exec(text)) !== null) {
      const urlCandidate = match[4].trim();
      const validUrl = cleanUrl(urlCandidate);

      certifications.push({
        id: Math.random().toString(36).substring(7),
        title: match[1].trim(),
        provider: match[2].trim(),
        description: match[3].trim(),
        url: validUrl,
        difficulty: match[5].trim(),
        costType: match[6].trim()
      });
    }

    // Clean up raw text for display (remove the XML chunks to show only the conversational part)
    // We replace the XML blocks with empty string to leave just the intro/outro text
    const cleanupRegex = /<ENTRY>[\s\S]*?<\/ENTRY>/gi;
    const cleanText = text.replace(cleanupRegex, '').trim();

    return {
      certifications,
      rawText: cleanText,
      sources
    };

  } catch (error) {
    console.error("Gemini Search Error:", error);
    throw new Error("Failed to search for certifications. Please try again.");
  }
};