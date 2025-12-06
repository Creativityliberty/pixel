
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

export interface Wallpaper {
  id: string;
  url: string;
  prompt: string;
  resolution: '2K' | '4K';
  aspectRatio: '16:9' | '9:16' | '1:1' | '4:3' | '3:4';
  createdAt: number;
  favorite?: boolean;
}

export interface GenerationParams {
  prompt: string;
  resolution: '2K' | '4K';
  aspectRatio: '16:9' | '9:16' | '1:1' | '4:3' | '3:4';
  stylePreset?: string;
  templateId?: string; // New: Selected Content Template
  enhancePrompt?: boolean;
  referenceImageBase64?: string;
}

export type ViewMode = 'create' | 'gallery' | 'favorites';

export interface ContentTemplate {
  id: string;
  platform: 'YouTube' | 'TikTok' | 'Instagram';
  label: string;
  description: string;
  aspectRatio: '16:9' | '9:16' | '1:1';
  compositionPrompt: string;
}

export const SOCIAL_DIMENSIONS = [
  { id: '16:9', label: 'Landscape', subLabel: 'YT / Twitter', ratio: '16:9' },
  { id: '9:16', label: 'Vertical', subLabel: 'Stories / Reels', ratio: '9:16' },
  { id: 'fb_cover', label: 'FB Cover', subLabel: 'Page Header', ratio: '16:9' },
  { id: 'fb_profile', label: 'FB Profile', subLabel: 'Profile Pic', ratio: '1:1' },
  { id: '1:1', label: 'Square', subLabel: 'Instagram', ratio: '1:1' },
  { id: '4:3', label: 'Classic', subLabel: 'Tablet / Post', ratio: '4:3' },
  { id: '3:4', label: 'Portrait', subLabel: 'Pinterest', ratio: '3:4' },
];

export const CONTENT_TEMPLATES: ContentTemplate[] = [
  // YouTube
  {
    id: 'yt-face',
    platform: 'YouTube',
    label: 'React Face',
    description: 'Expressive face left, text space right',
    aspectRatio: '16:9',
    compositionPrompt: 'Composition optimized for a YouTube thumbnail. Close-up of an expressive, high-contrast face on the left third of the frame. The right two-thirds should have a blurred or neutral background with negative space suitable for text overlays. Cinematic lighting, high saturation.',
  },
  {
    id: 'yt-vs',
    platform: 'YouTube',
    label: 'Versus Mode',
    description: 'Split screen battle comparison',
    aspectRatio: '16:9',
    compositionPrompt: 'Split-screen composition for a YouTube "Versus" thumbnail. Diagonal or vertical split. Two contrasting subjects or environments facing each other. Dynamic energy, lightning or particle effects at the border. High contrast.',
  },
  {
    id: 'yt-tech',
    platform: 'YouTube',
    label: 'Tech Review',
    description: 'Product focus with clean bg',
    aspectRatio: '16:9',
    compositionPrompt: 'Professional tech review thumbnail composition. The main subject (gadget/product) is centered or slightly off-center on a clean, modern surface. Studio lighting, shallow depth of field, high-tech background with bokeh. Space for text.',
  },
  // TikTok / Shorts
  {
    id: 'tt-vlog',
    platform: 'TikTok',
    label: 'Aesthetic Vlog',
    description: 'Dreamy, centered, lifestyle',
    aspectRatio: '9:16',
    compositionPrompt: 'Vertical 9:16 composition for TikTok. Aesthetic lifestyle vlog style. Soft natural lighting, pastel tones, dreamy atmosphere. The main subject is centered. Clear top and bottom margins for UI elements.',
  },
  {
    id: 'tt-edu',
    platform: 'TikTok',
    label: 'Edu/Facts',
    description: 'Dark areas for text overlay',
    aspectRatio: '9:16',
    compositionPrompt: 'Vertical 9:16 composition optimized for educational content. The main subject is in the middle third. The top 20% and bottom 20% are dark, un-detailed, or solid colors to allow for heavy text overlays and captions. High clarity.',
  },
  {
    id: 'tt-greenscreen',
    platform: 'TikTok',
    label: 'Green Screen',
    description: 'Abstract bg for overlays',
    aspectRatio: '9:16',
    compositionPrompt: 'Vertical 9:16 background texture. Abstract, cool tones, looped motion feel. Designed to be used as a background for a person standing in front (green screen style). No distracting focal points in the center.',
  }
];

export const STYLE_PRESETS = [
  { 
    id: 'none', 
    label: 'No Style', 
    description: 'Raw creativity, no filters',
    promptSuffix: '',
    gradient: 'from-zinc-600 to-zinc-800'
  },
  { 
    id: 'photorealistic', 
    label: 'Cinematic', 
    description: 'Hyper-realism, 8k photography',
    promptSuffix: 'highly detailed, photorealistic, 8k, cinematic lighting, depth of field, ray tracing, unreal engine 5 render',
    gradient: 'from-orange-400 to-amber-600'
  },
  { 
    id: 'nature', 
    label: 'Ethereal', 
    description: 'Dreamy nature & landscapes',
    promptSuffix: 'misty mountains, forest morning, bioluminescent plants, dreamlike atmosphere, macro details, national geographic style',
    gradient: 'from-emerald-400 to-teal-600'
  },
  { 
    id: 'abstract', 
    label: 'Fluid 3D', 
    description: 'Glassy shapes & gradients',
    promptSuffix: 'abstract fluid 3d shapes, glassmorphism, vibrant gradients, smooth curves, iridescent materials, studio lighting',
    gradient: 'from-purple-400 to-pink-600'
  },
  { 
    id: 'minimal', 
    label: 'Minimal', 
    description: 'Clean lines, pastel colors',
    promptSuffix: 'minimalist, clean lines, pastel colors, plenty of negative space, flat design, vector art style, soothing',
    gradient: 'from-slate-200 to-slate-400'
  },
  { 
    id: 'digital-art', 
    label: 'Fantasy', 
    description: 'Concept art & illustration',
    promptSuffix: 'digital painting, trending on artstation, concept art, sharp focus, intricate details, masterpiece, fantasy art',
    gradient: 'from-blue-400 to-indigo-600'
  },
  { 
    id: 'scifi', 
    label: 'Cyber', 
    description: 'Futuristic tech & neon',
    promptSuffix: 'futuristic, sci-fi, spaceship interior, neon details, high tech, star wars aesthetic, cosmic background',
    gradient: 'from-fuchsia-500 to-purple-800'
  },
];
