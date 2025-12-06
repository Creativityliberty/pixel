
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { GoogleGenAI, Modality } from '@google/genai';
import { GenerationParams, STYLE_PRESETS, CONTENT_TEMPLATES } from '../types';

export const generateWallpaperImage = async (params: GenerationParams): Promise<{ imageBase64: string; mimeType: string; enhancedPrompt: string }> => {
  // Initialize the client inside the function to ensure it picks up the latest API_KEY 
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    let finalPrompt = params.prompt;
    
    // Find active Style or Template
    const style = STYLE_PRESETS.find(s => s.id === params.stylePreset);
    const template = CONTENT_TEMPLATES.find(t => t.id === params.templateId);
    
    const isStyleActive = style && style.id !== 'none';
    const isTemplateActive = !!template;

    // Build the visual context instruction
    let contextInstruction = "";
    if (isStyleActive) {
        contextInstruction += `Visual Style: ${style.label} (${style.description}). Integrated Elements: ${style.promptSuffix}. `;
    }
    if (isTemplateActive) {
        contextInstruction += `LAYOUT & COMPOSITION RULE (STRICT): ${template.compositionPrompt} `;
    } else {
        contextInstruction += `Style: Neutral / Faithful to User Concept. `;
    }

    // Step 1: Enhance the prompt using Gemini Flash if requested AND we have a text prompt
    if (params.enhancePrompt && params.prompt) {
      try {
        const enhancementSystemPrompt = `You are an expert AI art director. 
        Rewrite the user's concept into a descriptive, high-quality image generation prompt for Gemini 3 Pro.
        
        User Concept: "${params.prompt}"
        
        ${contextInstruction}
        
        ${params.referenceImageBase64 ? 'Note: The user has provided a reference image to influence the composition/style.' : ''}
        
        Instructions:
        1. Describe the scene, lighting, and composition in detail.
        2. IF A TEMPLATE IS SELECTED, YOU MUST FORCE THE COMPOSITION TO MATCH THE "LAYOUT & COMPOSITION RULE" EXACTLY.
        3. Integrate the style's visual elements naturally.
        4. Output ONLY the final prompt text.`;

        const enhancementResponse = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: [{ role: 'user', parts: [{ text: enhancementSystemPrompt }] }],
        });

        if (enhancementResponse.text) {
          finalPrompt = enhancementResponse.text.trim();
        }
      } catch (enhancementError) {
        console.warn('Prompt enhancement failed, proceeding with original prompt:', enhancementError);
        // Fallback: append the context manually if enhancement failed
        if (isTemplateActive) finalPrompt += `. ${template.compositionPrompt}`;
      }
    } else {
        // If enhancement is OFF, we still need to append the template rules manually
         if (isTemplateActive) finalPrompt += `. ${template.compositionPrompt}`;
    }

    // Step 2: Prepare Contents (Multimodal if image is present)
    const modelId = 'gemini-3-pro-image-preview';
    const parts: any[] = [];
    
    // Add text prompt
    const textToSend = finalPrompt || "Generate a high quality variation based on this image";
    parts.push({ text: textToSend });

    // Add reference image if present
    if (params.referenceImageBase64) {
      // Expecting "data:image/jpeg;base64,..."
      const [header, base64Data] = params.referenceImageBase64.split(',');
      if (base64Data) {
        parts.push({
            inlineData: {
                mimeType: header.match(/:(.*?);/)?.[1] || 'image/png',
                data: base64Data
            }
        });
      }
    }

    const response = await ai.models.generateContent({
      model: modelId,
      contents: [
        {
          role: 'user',
          parts: parts,
        },
      ],
      config: {
        responseModalities: [Modality.IMAGE],
        imageConfig: {
          imageSize: params.resolution,
          aspectRatio: params.aspectRatio,
        },
      },
    });

    const candidates = response.candidates;
    if (!candidates || candidates.length === 0) {
      throw new Error('No candidates returned from Gemini.');
    }

    const contentParts = candidates[0].content?.parts;
    if (!contentParts || contentParts.length === 0) {
      throw new Error('No content parts returned.');
    }

    // Find the inline data part
    const imagePart = contentParts.find((part) => part.inlineData);

    if (!imagePart || !imagePart.inlineData) {
      throw new Error('No image data found in response.');
    }

    return {
      imageBase64: imagePart.inlineData.data,
      mimeType: imagePart.inlineData.mimeType || 'image/png',
      enhancedPrompt: finalPrompt
    };

  } catch (error) {
    console.error('Gemini generation error:', error);
    throw error;
  }
};
