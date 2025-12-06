
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useRef } from 'react';
import { GenerationParams, STYLE_PRESETS, SOCIAL_DIMENSIONS, CONTENT_TEMPLATES } from '../types';
import { Wand2, Sparkles, Zap, ImagePlus, X, UploadCloud, Smartphone, Monitor, Square, LayoutTemplate, Palette, Video } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface GeneratorControlsProps {
  onGenerate: (params: GenerationParams) => void;
  isGenerating: boolean;
}

export const GeneratorControls: React.FC<GeneratorControlsProps> = ({ onGenerate, isGenerating }) => {
  const [prompt, setPrompt] = useState('');
  const [resolution, setResolution] = useState<'2K' | '4K'>('4K');
  const [aspectRatio, setAspectRatio] = useState<any>('9:16');
  const [activeDimensionId, setActiveDimensionId] = useState<string>('9:16');
  const [modeTab, setModeTab] = useState<'styles' | 'templates'>('styles');
  
  const [selectedStyle, setSelectedStyle] = useState<string>('photorealistic');
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  const [useEnhancer, setUseEnhancer] = useState(true);
  const [referenceImage, setReferenceImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleGenerate = () => {
    if (!prompt.trim() && !referenceImage) return;
    
    onGenerate({
      prompt: prompt.trim(),
      resolution,
      aspectRatio,
      stylePreset: modeTab === 'styles' ? selectedStyle : undefined,
      templateId: modeTab === 'templates' && selectedTemplate ? selectedTemplate : undefined,
      enhancePrompt: useEnhancer,
      referenceImageBase64: referenceImage || undefined
    });
  };

  const handleSurpriseMe = () => {
    const ideas = [
      "A transparent glass apple filled with a galaxy",
      "A cozy reading nook inside a hollow giant oak tree",
      "A futuristic train traveling through an underwater tunnel",
      "A samurai standing on a neon rooftop in rain",
      "A calm zen garden with floating rocks",
      "A majestic white owl with golden feathers"
    ];
    setPrompt(ideas[Math.floor(Math.random() * ideas.length)]);
    if (modeTab === 'styles') {
        const styles = STYLE_PRESETS.filter(s => s.id !== 'none');
        const randomStyle = styles[Math.floor(Math.random() * styles.length)];
        setSelectedStyle(randomStyle.id);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setReferenceImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setReferenceImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDimensionSelect = (dim: typeof SOCIAL_DIMENSIONS[0]) => {
      setAspectRatio(dim.ratio);
      setActiveDimensionId(dim.id);
  };

  const handleTemplateSelect = (templateId: string) => {
      setSelectedTemplate(templateId);
      const template = CONTENT_TEMPLATES.find(t => t.id === templateId);
      if (template) {
          // Auto-switch dimensions based on template
          const dim = SOCIAL_DIMENSIONS.find(d => d.ratio === template.aspectRatio);
          if (dim) {
              setAspectRatio(template.aspectRatio);
              setActiveDimensionId(dim.id);
          }
      }
  };

  return (
    <div className="flex flex-col h-full">
        
        {/* Scrollable Settings Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-8">
            
            {/* Prompt Input */}
            <div className="space-y-3">
                <div className="flex justify-between items-end">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3 text-purple-400" />
                        Prompt
                    </label>
                    
                    <div className="flex items-center space-x-2">
                        {/* Enhancer Toggle */}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setUseEnhancer(!useEnhancer)}
                            className={`text-[10px] font-medium flex items-center transition-colors px-2 py-1 rounded-md cursor-pointer border ${
                                useEnhancer 
                                ? 'bg-purple-500/10 text-purple-300 border-purple-500/20 hover:bg-purple-500/20' 
                                : 'bg-zinc-800/50 text-zinc-500 border-zinc-700 hover:text-zinc-300'
                            }`}
                            title={useEnhancer ? "AI Prompt Enhancement Active" : "AI Prompt Enhancement Off"}
                        >
                            <Wand2 className={`w-3 h-3 mr-1.5 ${useEnhancer ? 'text-purple-400' : 'text-zinc-600'}`} />
                            {useEnhancer ? 'AI Enhance On' : 'AI Enhance Off'}
                        </motion.button>

                        {/* Surprise Me */}
                        <motion.button 
                            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleSurpriseMe}
                            className="text-[10px] font-medium text-zinc-400 hover:text-white flex items-center transition-colors bg-white/5 px-2 py-1 rounded-md cursor-pointer border border-transparent hover:border-white/10"
                        >
                            <Zap className="w-3 h-3 mr-1 text-yellow-400" />
                            Surprise Me
                        </motion.button>
                    </div>
                </div>
                <div className="relative group">
                    <motion.div
                        className={`absolute -inset-0.5 bg-gradient-to-r rounded-xl opacity-0 group-focus-within:opacity-50 transition-opacity duration-500 blur-sm ${useEnhancer ? 'from-purple-600 to-indigo-600' : 'from-zinc-600 to-zinc-600'}`}
                        layoutId="prompt-glow"
                    />
                    <motion.textarea
                        layout
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder={useEnhancer ? "Describe your basic idea, and I'll make it magical..." : "Enter your detailed prompt here..."}
                        className={`relative w-full h-32 p-4 rounded-xl bg-black/60 border focus:border-white/20 transition-all resize-none text-sm text-white placeholder-zinc-600 outline-none shadow-inner ${useEnhancer ? 'border-purple-500/20' : 'border-white/10'}`}
                        whileFocus={{ scale: 1.01, backgroundColor: "rgba(0,0,0,0.8)" }}
                    />
                    {useEnhancer && (
                        <div className="absolute bottom-3 right-3 text-[10px] text-purple-400/60 flex items-center gap-1 pointer-events-none">
                            <Sparkles className="w-3 h-3" />
                            <span>Enhancer Active</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Reference Image Upload */}
            <div className="space-y-3">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider block">Reference Image (Optional)</label>
                <div 
                    onClick={() => fileInputRef.current?.click()}
                    className={`relative w-full h-24 rounded-xl border border-dashed transition-all cursor-pointer flex flex-col items-center justify-center overflow-hidden group ${
                        referenceImage 
                        ? 'border-purple-500/50 bg-black' 
                        : 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20'
                    }`}
                >
                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleImageUpload} 
                        accept="image/*" 
                        className="hidden" 
                    />
                    
                    {referenceImage ? (
                        <>
                            <img src={referenceImage} alt="Reference" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                 <button 
                                    onClick={clearImage}
                                    className="p-2 bg-red-500/80 text-white rounded-full hover:bg-red-500 transition-colors shadow-lg"
                                 >
                                    <X className="w-4 h-4" />
                                 </button>
                            </div>
                        </>
                    ) : (
                        <>
                           <UploadCloud className="w-6 h-6 text-zinc-500 mb-2 group-hover:text-purple-400 transition-colors" />
                           <p className="text-[10px] text-zinc-500">Click to upload reference image</p>
                        </>
                    )}
                </div>
            </div>

            {/* Mode Switcher: Styles vs Templates */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Creation Mode</label>
                    <div className="flex bg-black/40 p-1 rounded-lg border border-white/5">
                        <button 
                           onClick={() => setModeTab('styles')}
                           className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${modeTab === 'styles' ? 'bg-zinc-700 text-white shadow' : 'text-zinc-500 hover:text-zinc-300'}`}
                        >
                            Visual Styles
                        </button>
                        <button 
                           onClick={() => setModeTab('templates')}
                           className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${modeTab === 'templates' ? 'bg-purple-600 text-white shadow' : 'text-zinc-500 hover:text-zinc-300'}`}
                        >
                            Social Templates
                        </button>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {modeTab === 'styles' ? (
                        <motion.div 
                            key="styles"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="grid grid-cols-2 gap-3"
                        >
                            {STYLE_PRESETS.map((style) => (
                                <motion.button
                                    key={style.id}
                                    onClick={() => setSelectedStyle(style.id)}
                                    whileHover={{ scale: 1.03, y: -2 }}
                                    whileTap={{ scale: 0.97 }}
                                    className={`relative group h-20 rounded-xl overflow-hidden text-left transition-all duration-200 border ${
                                        style.id === 'none' ? 'col-span-2' : ''
                                    } ${
                                        selectedStyle === style.id
                                            ? 'border-purple-500 ring-1 ring-purple-500/50 shadow-lg shadow-purple-900/20'
                                            : 'border-white/5 hover:border-white/20'
                                    }`}
                                >
                                    <div className={`absolute inset-0 bg-gradient-to-br ${style.gradient} opacity-40 group-hover:opacity-60 transition-opacity duration-500`} />
                                    <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]" />
                                    <div className="relative z-10 h-full p-3 flex flex-col justify-end">
                                        <span className={`text-xs font-bold leading-tight drop-shadow-md ${selectedStyle === style.id ? 'text-white' : 'text-zinc-300 group-hover:text-white'}`}>
                                            {style.label}
                                        </span>
                                        {selectedStyle === style.id && (
                                            <motion.div 
                                                layoutId="active-dot-style"
                                                className="absolute top-2 right-2 w-2 h-2 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                                                transition={{ type: "spring", stiffness: 500, damping: 30 }} 
                                            />
                                        )}
                                    </div>
                                </motion.button>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div 
                            key="templates"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="grid grid-cols-2 gap-3"
                        >
                            {CONTENT_TEMPLATES.map((template) => (
                                <motion.button
                                    key={template.id}
                                    onClick={() => handleTemplateSelect(template.id)}
                                    whileHover={{ scale: 1.03, y: -2 }}
                                    whileTap={{ scale: 0.97 }}
                                    className={`relative group h-24 rounded-xl overflow-hidden text-left transition-all duration-200 border ${
                                        selectedTemplate === template.id
                                            ? 'border-purple-500 ring-1 ring-purple-500/50 shadow-lg shadow-purple-900/20'
                                            : 'border-white/5 hover:border-white/20'
                                    }`}
                                >
                                    <div className="absolute inset-0 bg-zinc-800/50 group-hover:bg-zinc-800/80 transition-colors" />
                                    
                                    {/* Platform Indicator */}
                                    <div className={`absolute top-0 right-0 px-2 py-1 rounded-bl-lg text-[9px] font-bold text-white uppercase ${
                                        template.platform === 'YouTube' ? 'bg-red-600' : 'bg-pink-500'
                                    }`}>
                                        {template.platform}
                                    </div>

                                    <div className="relative z-10 h-full p-3 flex flex-col justify-between">
                                        <div>
                                            {template.aspectRatio === '16:9' ? <Monitor className="w-4 h-4 text-zinc-400 mb-1" /> : <Smartphone className="w-4 h-4 text-zinc-400 mb-1" />}
                                            <span className={`text-xs font-bold block ${selectedTemplate === template.id ? 'text-white' : 'text-zinc-300'}`}>
                                                {template.label}
                                            </span>
                                        </div>
                                        <p className="text-[9px] text-zinc-500 leading-tight">
                                            {template.description}
                                        </p>
                                    </div>
                                </motion.button>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Dimensions & Social Media Presets */}
            <div className="space-y-5 pt-6 border-t border-white/5">
                {/* Social Aspect Ratio - Updated to Grid */}
                <div>
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider block mb-3">Format / Dimensions</label>
                    <div className="grid grid-cols-2 gap-2">
                        {SOCIAL_DIMENSIONS.map((dim) => (
                            <motion.button
                                key={dim.id}
                                onClick={() => handleDimensionSelect(dim)}
                                whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.05)" }}
                                whileTap={{ scale: 0.98 }}
                                className={`flex items-center p-2 rounded-lg border transition-colors relative ${
                                    activeDimensionId === dim.id
                                        ? 'border-purple-500/50 bg-purple-500/10 text-white shadow-[0_0_15px_rgba(168,85,247,0.1)]'
                                        : 'border-white/5 bg-white/5 text-zinc-500 hover:text-zinc-300'
                                }`}
                            >
                                <div className="mr-2 p-1.5 bg-black/20 rounded-md shrink-0">
                                    {dim.ratio === '16:9' && <Monitor className="w-3.5 h-3.5" />}
                                    {dim.ratio === '9:16' && <Smartphone className="w-3.5 h-3.5" />}
                                    {dim.ratio === '1:1' && <Square className="w-3.5 h-3.5" />}
                                    {dim.ratio === '4:3' && <Monitor className="w-3.5 h-3.5" />}
                                    {dim.ratio === '3:4' && <Smartphone className="w-3.5 h-3.5" />}
                                </div>
                                <div className="flex flex-col text-left overflow-hidden">
                                    <span className="text-xs font-bold truncate">{dim.label}</span>
                                    <span className="text-[9px] opacity-60 truncate">{dim.subLabel}</span>
                                </div>
                                {activeDimensionId === dim.id && (
                                    <motion.div
                                        layoutId="ar-selection"
                                        className="absolute inset-0 border-2 border-purple-500 rounded-lg opacity-50 pointer-events-none"
                                        initial={false}
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                            </motion.button>
                        ))}
                    </div>
                </div>

                {/* Resolution */}
                <div>
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider block mb-3">Resolution</label>
                    <div className="flex bg-black/40 p-1.5 rounded-xl border border-white/5 relative">
                        {['2K', '4K'].map((res) => (
                            <button
                                key={res}
                                onClick={() => setResolution(res as any)}
                                className={`relative flex-1 text-[10px] font-bold py-2 rounded-lg transition-colors z-10 ${
                                    resolution === res ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
                                }`}
                            >
                                {resolution === res && (
                                    <motion.div 
                                        layoutId="resolution-tab"
                                        className="absolute inset-0 bg-zinc-700 rounded-lg shadow-md"
                                        transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                                    />
                                )}
                                <span className="relative z-10">{res}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>

        {/* Footer / Generate Button */}
        <div className="p-6 bg-zinc-900/90 border-t border-white/5 backdrop-blur-md z-10 shrink-0">
            <motion.button
                onClick={handleGenerate}
                disabled={isGenerating || (!prompt.trim() && !referenceImage)}
                whileHover={!isGenerating && (prompt.trim() || referenceImage) ? { scale: 1.02, y: -2 } : {}}
                whileTap={!isGenerating && (prompt.trim() || referenceImage) ? { scale: 0.96 } : {}}
                className={`w-full relative group overflow-hidden rounded-xl p-4 transition-all duration-300 ${
                    isGenerating || (!prompt.trim() && !referenceImage)
                        ? 'bg-zinc-800 cursor-not-allowed opacity-50'
                        : 'shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40'
                }`}
            >
                <div className={`absolute inset-0 transition-opacity duration-300 ${isGenerating || (!prompt.trim() && !referenceImage) ? 'opacity-0' : 'opacity-100'}`}>
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 animate-gradient bg-[length:200%_auto]" />
                </div>

                <div className="relative flex items-center justify-center space-x-2 text-white font-bold tracking-wide text-sm">
                    {isGenerating ? (
                        <>
                            <motion.div 
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full mr-2" 
                            />
                            <motion.span
                                animate={{ opacity: [1, 0.5, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                {useEnhancer ? 'Refining & Designing...' : 'Designing...'}
                            </motion.span>
                        </>
                    ) : (
                        <>
                            <Wand2 className="w-4 h-4 mr-1 group-hover:rotate-12 transition-transform" />
                            <span>Generate</span>
                        </>
                    )}
                </div>
            </motion.button>
        </div>

        <style>{`
            @keyframes gradient {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
            }
            .animate-gradient {
                animation: gradient 3s ease infinite;
            }
        `}</style>
    </div>
  );
};
