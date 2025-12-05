import React, { useState } from 'react';
import { Sparkles, Wand2, Download, RefreshCw, Eraser, AlertCircle, ArrowRight, ArrowLeft, Info, Gem } from 'lucide-react';
import { ImageUploader } from './components/ImageUploader';
import { Button } from './components/Button';
import { editImageWithGemini } from './services/geminiService';
import { GeneratedImageResult, NEKOMIMI_PROMPT } from './types';

type Step = 'upload' | 'processing' | 'result';

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [generatedImage, setGeneratedImage] = useState<GeneratedImageResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (file: File) => {
    setSelectedFile(file);
    setError(null);
  };

  const handleClearImage = () => {
    setSelectedFile(null);
    setGeneratedImage(null);
    setError(null);
  };

  const handleGenerate = async () => {
    if (!selectedFile) return;

    // API Key Check for Gemini 3 Pro
    if (window.aistudio) {
      try {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        if (!hasKey) {
          await window.aistudio.openSelectKey();
          // We assume success if no error was thrown, proceeding...
        }
      } catch (err) {
        console.error("API Key selection failed or cancelled", err);
        setError("You need to select a valid API Key to use the Pro model.");
        return;
      }
    }
    
    setCurrentStep('processing');
    setError(null);
    setGeneratedImage(null);

    try {
      const result = await editImageWithGemini(selectedFile, NEKOMIMI_PROMPT);
      setGeneratedImage(result);
      setCurrentStep('result');
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong during generation.");
      setCurrentStep('upload');
    }
  };

  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage.imageUrl;
    link.download = `nekomimi-magic-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleStartOver = () => {
    setCurrentStep('upload');
    setSelectedFile(null);
    setGeneratedImage(null);
  };

  return (
    <div className="min-h-screen pb-20 flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-brand-100 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-brand-400 to-brand-600 rounded-lg flex items-center justify-center text-white shadow-md">
              <Sparkles className="w-5 h-5" />
            </div>
            <h1 className="font-display font-bold text-xl text-gray-800 tracking-tight">
              Nekomimi<span className="text-brand-500">Magic</span>
            </h1>
          </div>
          <div className="flex items-center gap-4">
             {/* Step Indicator */}
             <div className="hidden sm:flex items-center gap-2 text-xs font-semibold">
                <span className={`px-2 py-1 rounded-full ${currentStep === 'upload' ? 'bg-brand-500 text-white' : 'text-gray-400'}`}>1. Upload</span>
                <span className="text-gray-300">→</span>
                <span className={`px-2 py-1 rounded-full ${currentStep === 'processing' ? 'bg-brand-500 text-white' : 'text-gray-400'}`}>2. Magic</span>
                <span className="text-gray-300">→</span>
                <span className={`px-2 py-1 rounded-full ${currentStep === 'result' ? 'bg-brand-500 text-white' : 'text-gray-400'}`}>3. Result</span>
             </div>
          </div>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-2xl mx-auto">
          
          {/* STEP 1: UPLOAD */}
          {currentStep === 'upload' && (
            <div className="animate-fade-in-up space-y-8">
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-bold border border-violet-200">
                  <Gem className="w-3 h-3" />
                  POWERED BY GEMINI 3 PRO
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 leading-tight">
                  Turn any image into <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-purple-600">
                    Kawaii Educational Art
                  </span>
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed max-w-lg mx-auto">
                  Upload a photo to automatically transform it into a professional, high-resolution anime-style educational poster.
                </p>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-xl shadow-brand-100/50 border border-brand-50 space-y-6">
                <ImageUploader 
                  onImageSelect={handleImageSelect}
                  selectedFile={selectedFile}
                  onClear={handleClearImage}
                />
                
                {selectedFile && (
                  <div className="animate-fade-in-up">
                    <Button 
                      onClick={handleGenerate} 
                      variant="accent"
                      className="w-full h-14 text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
                      leftIcon={<Wand2 className="w-6 h-6" />}
                    >
                      Generate Transformation
                    </Button>
                  </div>
                )}
              </div>
              
              {error && (
                <div className="animate-fade-in-up p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <p className="text-sm">{error}</p>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: PROCESSING */}
          {currentStep === 'processing' && (
            <div className="animate-fade-in-up flex flex-col items-center justify-center min-h-[50vh] text-center space-y-8">
              <div className="relative w-40 h-40">
                <div className="absolute inset-0 bg-brand-200 rounded-full animate-ping opacity-20"></div>
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-300 to-purple-300 rounded-full animate-pulse-slow blur-xl opacity-40"></div>
                <div className="relative bg-white w-full h-full rounded-full shadow-2xl border-4 border-white flex items-center justify-center overflow-hidden">
                  {selectedFile && (
                     <img 
                      src={URL.createObjectURL(selectedFile)} 
                      alt="Source" 
                      className="absolute inset-0 w-full h-full object-cover opacity-50 blur-sm scale-110" 
                     />
                  )}
                  <div className="z-10 bg-white/90 backdrop-blur-md p-4 rounded-full shadow-inner">
                    <RefreshCw className="w-12 h-12 text-brand-500 animate-spin" />
                  </div>
                </div>
              </div>
              
              <div className="space-y-3 max-w-md">
                <h3 className="text-3xl font-display font-bold text-gray-800">
                  Weaving Magic...
                </h3>
                <p className="text-gray-500 text-lg">
                  Gemini 3 Pro is analyzing your image and crafting a high-fidelity educational poster. This may take a moment.
                </p>
                <div className="pt-4 flex justify-center gap-1">
                  <div className="w-2 h-2 bg-brand-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-2 h-2 bg-brand-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-2 h-2 bg-brand-400 rounded-full animate-bounce"></div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: RESULT */}
          {currentStep === 'result' && generatedImage && (
             <div className="animate-fade-in-up space-y-6">
                <div className="flex items-center justify-between">
                   <Button variant="ghost" onClick={handleStartOver} className="pl-0 hover:bg-transparent">
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Create Another
                   </Button>
                   <Button variant="primary" onClick={handleDownload} className="shadow-lg shadow-brand-500/30">
                      <Download className="w-4 h-4 mr-2" />
                      Download Poster
                   </Button>
                </div>

                <div className="relative group rounded-2xl overflow-hidden shadow-2xl shadow-brand-900/10 border-4 border-white bg-white">
                  <div className="absolute inset-0 bg-brand-50 flex items-center justify-center">
                    <RefreshCw className="w-8 h-8 text-brand-200 animate-spin" />
                  </div>
                  <img 
                    src={generatedImage.imageUrl} 
                    alt="Generated Magic" 
                    className="relative w-full h-auto"
                  />
                  <div className="absolute top-4 left-4">
                     <span className="bg-black/60 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full font-medium border border-white/20 flex items-center gap-1">
                      <Gem className="w-3 h-3 text-purple-300" />
                      Gemini 3 Pro
                    </span>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-brand-100 shadow-sm flex gap-4">
                  <div className="p-2 bg-brand-50 rounded-lg h-fit text-brand-500">
                     <Info className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-semibold text-gray-800">Pro Tip</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      We used Gemini 3 Pro for this generation to ensure the sharpest text quality. If the text is still hard to read, try cropping your source image to focus on specific content before uploading.
                    </p>
                  </div>
                </div>

                <div className="flex justify-center pt-8">
                   <Button variant="secondary" onClick={handleStartOver} className="text-gray-500 hover:text-brand-600">
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Generate New Variation
                   </Button>
                </div>
             </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;