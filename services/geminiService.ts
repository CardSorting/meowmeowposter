import { GoogleGenAI } from "@google/genai";
import { GeneratedImageResult } from "../types";

/**
 * Converts a File object to a Base64 encoded string.
 */
const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64Data = base64String.split(',')[1];
      resolve({
        inlineData: {
          data: base64Data,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

/**
 * Edits an image using Gemini 3 Pro Image based on a text prompt.
 */
export const editImageWithGemini = async (
  imageFile: File,
  prompt: string
): Promise<GeneratedImageResult> => {
  try {
    // initialize here to ensure we pick up the latest API key if it was just selected
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const imagePart = await fileToGenerativePart(imageFile);
    
    // Using gemini-2.5-flash-image for free tier usage
    const model = 'gemini-2.5-flash-image';

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          imagePart,
          { text: prompt }
        ]
      }
    });

    if (!response.candidates || response.candidates.length === 0) {
      throw new Error("No candidates returned from Gemini API.");
    }

    const content = response.candidates[0].content;
    
    // Iterate through parts to find the image part and text part
    let generatedImage: GeneratedImageResult | null = null;
    let analysisText: string | undefined = undefined;
    let logicGraph: any = undefined;

    if (content.parts) {
      for (const part of content.parts) {
        if (part.inlineData && part.inlineData.data) {
          generatedImage = {
            imageUrl: `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`,
            mimeType: part.inlineData.mimeType
          };
        } else if (part.text) {
          // Look for the FIELD_REPORT tags
          const reportMatch = part.text.match(/FIELD_REPORT_START([\s\S]*?)FIELD_REPORT_END/);
          if (reportMatch) {
            analysisText = reportMatch[1].trim();
          }

          // Look for the LOGIC_GRAPH tags
          const graphMatch = part.text.match(/LOGIC_GRAPH_START([\s\S]*?)LOGIC_GRAPH_END/);
          if (graphMatch) {
            try {
              let jsonStr = graphMatch[1].trim();
              // Remove markdown code blocks if present
              jsonStr = jsonStr.replace(/```json|```/g, '').trim();
              
              // Basic validation to ensure it's at least an object
              if (jsonStr.startsWith('{') && jsonStr.endsWith('}')) {
                logicGraph = JSON.parse(jsonStr);
                
                // Validate structure
                if (!logicGraph.nodes || !Array.isArray(logicGraph.nodes)) {
                  console.warn("Logic graph missing nodes array");
                  logicGraph = undefined;
                } else if (!logicGraph.links || !Array.isArray(logicGraph.links)) {
                  console.warn("Logic graph missing links array");
                  logicGraph = undefined;
                }
              }
            } catch (e) {
              console.error("Critical failure parsing logic graph JSON:", e);
              logicGraph = undefined;
            }
          }
        }
      }
    }

    if (!generatedImage) {
      throw new Error("The model generated a response, but it did not contain an image. Try refining your prompt.");
    }

    if (analysisText) {
      generatedImage.analysisText = analysisText;
    }

    if (logicGraph) {
      generatedImage.logicGraph = logicGraph;
    }

    return generatedImage;

  } catch (error: any) {
    console.error("Error generating image:", error);
    throw new Error(error.message || "An unexpected error occurred while generating the image.");
  }
};
