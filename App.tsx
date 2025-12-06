
import React, { useState } from 'react';
import { Sparkles, Wand2, Download, RefreshCw, AlertCircle, ArrowLeft, Info, Gem, Globe, Image as ImageIcon, Link, GraduationCap, School, Briefcase, BookOpen, Languages } from 'lucide-react';
import { ImageUploader } from './components/ImageUploader';
import { Button } from './components/Button';
import { editImageWithGemini, generateImageFromUrl } from './services/geminiService';
import { GeneratedImageResult, NEKOMIMI_PROMPT, NEKOMIMI_URL_PROMPT, NEKOMIMI_ELEMENTARY_PROMPT, NEKOMIMI_ELEMENTARY_URL_PROMPT, NEKOMIMI_PROFESSIONAL_PROMPT, NEKOMIMI_PROFESSIONAL_URL_PROMPT, NEKOMIMI_ACADEMIC_PROMPT, NEKOMIMI_ACADEMIC_URL_PROMPT } from './types';

type Step = 'upload' | 'processing' | 'result';
type InputType = 'image' | 'url';
type StyleMode = 'deep' | 'elementary' | 'professional' | 'academic';

const LANGUAGES = [
  { code: 'English', label: 'English' },
  { code: 'Japanese', label: 'Japanese (日本語)' },
  { code: 'Spanish', label: 'Spanish (Español)' },
  { code: 'French', label: 'French (Français)' },
  { code: 'German', label: 'German (Deutsch)' },
  { code: 'Chinese (Simplified)', label: 'Chinese (简体中文)' },
  { code: 'Korean', label: 'Korean (한국어)' },
  { code: 'Portuguese', label: 'Portuguese (Português)' },
  { code: 'Indonesian', label: 'Indonesian (Bahasa Indonesia)' },
];

const DEEP_LOADING_MESSAGES = [
  "Analyzing content structure...",
  "Designing scaffolded layout...",
  "Synthesizing key insights...",
  "Generating vector diagrams...",
  "Optimizing for readability...",
  "Applying Nekomimi guides...",
  "Dual-coding concepts...",
  "Finalizing educational polish..."
];

const ELEMENTARY_LOADING_MESSAGES = [
  "Simplifying for 3rd graders...",
  "Creating vocabulary cards...",
  "Drawing cute diagrams...",
  "Adding fun facts...",
  "Summoning chibi guides...",
  "Checking readability...",
  "Adding quiz corner...",
  "Polishing pastel colors..."
];

const PROFESSIONAL_LOADING_MESSAGES = [
  "Optimizing for LinkedIn...",
  "Identifying original authors...",
  "Designing bento grid layout...",
  "Integrating character into data...",
  "Creating immersion scenarios...",
  "Synthesizing actionable insights...",
  "Decoding industry jargon...",
  "Finalizing 'Visual MBA' aesthetic..."
];

const ACADEMIC_LOADING_MESSAGES = [
  "Calibrating data-ink ratio...",
  "Assigning research roles (PI & Specialist)...",
  "Simulating logic filtration systems...",
  "Stitching concepts with glowing thread...",
  "Constructing modular dashboard...",
  "Balancing text and visual hierarchy...",
  "Verifying citations and integrity...",
  "Synthesizing world-class curriculum...",
  "Applying 'Intellectual Kawaii' polish...",
  "Finalizing knowledge architecture..."
];

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('upload');
  const [inputType, setInputType] = useState<InputType>('image');
  const [styleMode, setStyleMode] = useState<StyleMode>('deep');
  const [language, setLanguage] = useState<string>('English');
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [urlInput, setUrlInput] = useState<string>('');
  
  const [generatedImage, setGeneratedImage] = useState<GeneratedImageResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Processing state
  const [progress, setProgress] = useState(0);
  const [loadingMessage, setLoadingMessage] = useState(DEEP_LOADING_MESSAGES[0]);

  const handleImageSelect = (file: File) => {
    setSelectedFile(file);
    setError(null);
  };

  const handleClearImage = () => {
    setSelectedFile(null);
    setGeneratedImage(null);
    setError(null);
  };

  const checkApiKey = async () => {
    if (window.aistudio) {
      try {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        if (!hasKey) {
          await window.aistudio.openSelectKey();
        }
        return true;
      } catch (err) {
        console.error("API Key selection failed or cancelled", err);
        setError("You need to select a valid API Key to use the Pro model.");
        return false;
      }
    }
    return true; // Fallback for dev env
  };

  const handleGenerate = async () => {
    if (inputType === 'image' && !selectedFile) return;
    if (inputType === 'url' && !urlInput.trim()) return;

    const hasKey = await checkApiKey();
    if (!hasKey) return;
    
    setCurrentStep('processing');
    setError(null);
    setGeneratedImage(null);
    setProgress(0);
    
    let messages = DEEP_LOADING_MESSAGES;
    if (styleMode === 'elementary') messages = ELEMENTARY_LOADING_MESSAGES;
    if (styleMode === 'professional') messages = PROFESSIONAL_LOADING_MESSAGES;
    if (styleMode === 'academic') messages = ACADEMIC_LOADING_MESSAGES;
    
    setLoadingMessage(messages[0]);

    // Start progress simulation
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 95) return prev;
        // Move quickly at first, then slow down
        const remaining = 100 - prev;
        const jump = Math.max(0.2, Math.random() * (remaining * 0.1)); 
        return Math.min(95, prev + jump);
      });
    }, 400);

    // Start message cycling
    let msgIndex = 0;
    const msgInterval = setInterval(() => {
      msgIndex = (msgIndex + 1) % messages.length;
      setLoadingMessage(messages[msgIndex]);
    }, 2500);

    try {
      let result: GeneratedImageResult;
      
      const languageInstruction = `\n\nOUTPUT LANGUAGE RULE: The entire infographic text MUST be written in ${language}. Ensure cultural nuances, academic terms, and slang are adapted specifically for this language audience.`;

      if (inputType === 'image' && selectedFile) {
        let prompt = NEKOMIMI_PROMPT;
        if (styleMode === 'elementary') prompt = NEKOMIMI_ELEMENTARY_PROMPT;
        if (styleMode === 'professional') prompt = NEKOMIMI_PROFESSIONAL_PROMPT;
        if (styleMode === 'academic') prompt = NEKOMIMI_ACADEMIC_PROMPT;
        
        prompt += languageInstruction;
        
        result = await editImageWithGemini(selectedFile, prompt);
      } else {
        let prompt = NEKOMIMI_URL_PROMPT;
        if (styleMode === 'elementary') prompt = NEKOMIMI_ELEMENTARY_URL_PROMPT;
        if (styleMode === 'professional') prompt = NEKOMIMI_PROFESSIONAL_URL_PROMPT;
        if (styleMode === 'academic') prompt = NEKOMIMI_ACADEMIC_URL_PROMPT;
        
        prompt += languageInstruction;
        
        result = await generateImageFromUrl(urlInput, prompt);
      }
      
      // Complete progress
      setProgress(100);
      setLoadingMessage("Magic complete!");
      
      // Small delay to ensure user sees 100%
      setTimeout(() => {
        setGeneratedImage(result);
        setCurrentStep('result');
        clearInterval(progressInterval);
        clearInterval(msgInterval);
      }, 600);
      
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong during generation.");
      setCurrentStep('upload');
      clearInterval(progressInterval);
      clearInterval(msgInterval);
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
    // Don't clear inputs so user can retry easily if they want
    setGeneratedImage(null);
  };

  const getUrlDescription = () => {
    if (styleMode === 'elementary') return "We'll simplify and rewrite the website content into a fun, easy-to-read poster for kids.";
    if (styleMode === 'professional') return "We'll synthesize the link into a professional 'Visual MBA' cheat sheet.";
    if (styleMode === 'academic') return "We'll restructure the content into a rigorous 9-point world-class curriculum.";
    return "We'll analyze the content and generate a scaffolded infographic based on the key insights.";
  }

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
                <span className={`px-2 py-1 rounded-full ${currentStep === 'upload' ? 'bg-brand-500 text-white' : 'text-gray-400'}`}>1. Source</span>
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
          
          {/* STEP 1: UPLOAD / URL */}
          {currentStep === 'upload' && (
            <div className="animate-fade-in-up space-y-8">
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-bold border border-violet-200">
                  <Gem className="w-3 h-3" />
                  POWERED BY GEMINI 3 PRO
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 leading-tight">
                  Turn ideas into <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-purple-600">
                    Kawaii Educational Art
                  </span>
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed max-w-lg mx-auto">
                  Transform an image or use a website URL to automatically create a professional anime-style educational poster.
                </p>
              </div>

              <div className="bg-white rounded-3xl shadow-xl shadow-brand-100/50 border border-brand-50 overflow-hidden">
                
                {/* Style Selection Header */}
                <div className="bg-brand-50/50 p-4 border-b border-brand-100">
                  <div className="text-center mb-3">
                    <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">Choose Magic Style</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mx-auto">
                    <button
                      onClick={() => setStyleMode('deep')}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                        styleMode === 'deep'
                          ? 'bg-white border-brand-400 shadow-md text-brand-600'
                          : 'bg-transparent border-transparent hover:bg-white/50 text-gray-500'
                      }`}
                    >
                      <GraduationCap className={`w-6 h-6 mb-1 ${styleMode === 'deep' ? 'text-brand-500' : 'text-gray-400'}`} />
                      <span className="font-bold text-sm">Deep Dive</span>
                      <span className="text-[10px] opacity-70">Scaffolded Multi-Level</span>
                    </button>

                    <button
                      onClick={() => setStyleMode('professional')}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                        styleMode === 'professional'
                          ? 'bg-white border-brand-400 shadow-md text-brand-600'
                          : 'bg-transparent border-transparent hover:bg-white/50 text-gray-500'
                      }`}
                    >
                      <Briefcase className={`w-6 h-6 mb-1 ${styleMode === 'professional' ? 'text-brand-500' : 'text-gray-400'}`} />
                      <span className="font-bold text-sm">LinkedIn</span>
                      <span className="text-[10px] opacity-70">Conference Ready</span>
                    </button>

                    <button
                      onClick={() => setStyleMode('academic')}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                        styleMode === 'academic'
                          ? 'bg-white border-brand-400 shadow-md text-brand-600'
                          : 'bg-transparent border-transparent hover:bg-white/50 text-gray-500'
                      }`}
                    >
                      <BookOpen className={`w-6 h-6 mb-1 ${styleMode === 'academic' ? 'text-brand-500' : 'text-gray-400'}`} />
                      <span className="font-bold text-sm">Academic</span>
                      <span className="text-[10px] opacity-70">Strict Curriculum</span>
                    </button>

                    <button
                      onClick={() => setStyleMode('elementary')}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                        styleMode === 'elementary'
                          ? 'bg-white border-brand-400 shadow-md text-brand-600'
                          : 'bg-transparent border-transparent hover:bg-white/50 text-gray-500'
                      }`}
                    >
                      <School className={`w-6 h-6 mb-1 ${styleMode === 'elementary' ? 'text-brand-500' : 'text-gray-400'}`} />
                      <span className="font-bold text-sm">Classroom</span>
                      <span className="text-[10px] opacity-70">Elementary (3rd-5th)</span>
                    </button>
                  </div>
                </div>

                <div className="p-6 space-y-6">
                  {/* Tabs */}
                  <div className="flex justify-center">
                    <div className="bg-gray-100 p-1 rounded-xl inline-flex">
                      <button
                        onClick={() => setInputType('image')}
                        className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium text-sm transition-all ${
                          inputType === 'image' 
                            ? 'bg-white text-gray-800 shadow-sm' 
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        <ImageIcon className="w-4 h-4" />
                        From Image
                      </button>
                      <button
                        onClick={() => setInputType('url')}
                        className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium text-sm transition-all ${
                          inputType === 'url' 
                            ? 'bg-white text-gray-800 shadow-sm' 
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        <Globe className="w-4 h-4" />
                        From URL
                      </button>
                    </div>
                  </div>

                  <div className="min-h-[320px]">
                    {inputType === 'image' ? (
                      <div className="animate-fade-in-up">
                        <ImageUploader 
                          onImageSelect={handleImageSelect}
                          selectedFile={selectedFile}
                          onClear={handleClearImage}
                        />
                      </div>
                    ) : (
                      <div className="animate-fade-in-up flex flex-col justify-center h-80 space-y-4 bg-brand-50/30 rounded-2xl border-2 border-dashed border-brand-200 p-8">
                        <div className="text-center space-y-2 mb-2">
                          <div className="w-12 h-12 bg-blue-100 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-2">
                            <Link className="w-6 h-6" />
                          </div>
                          <h3 className="text-lg font-display font-semibold text-gray-800">
                            Paste a Website URL
                          </h3>
                          <p className="text-sm text-gray-500 max-w-xs mx-auto">
                            {getUrlDescription()}
                          </p>
                        </div>
                        
                        <input
                          type="url"
                          placeholder="https://en.wikipedia.org/wiki/Cat"
                          value={urlInput}
                          onChange={(e) => setUrlInput(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition-all text-gray-700 bg-white shadow-sm"
                        />
                      </div>
                    )}
                  </div>
                  
                  {/* Language Selector */}
                  <div className="animate-fade-in-up flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-brand-200 transition-all">
                    <Languages className="w-5 h-5 text-brand-400" />
                    <div className="flex-1">
                      <label htmlFor="language-select" className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-0.5">
                        Output Language
                      </label>
                      <select 
                        id="language-select"
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="w-full bg-transparent font-medium text-gray-800 outline-none cursor-pointer appearance-none"
                      >
                        {LANGUAGES.map(lang => (
                          <option key={lang.code} value={lang.code}>{lang.label}</option>
                        ))}
                      </select>
                    </div>
                    <div className="pointer-events-none text-gray-400">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                    </div>
                  </div>

                  <div className="animate-fade-in-up">
                    <Button 
                      onClick={handleGenerate} 
                      variant="accent"
                      className="w-full h-14 text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
                      disabled={inputType === 'image' ? !selectedFile : !urlInput.trim()}
                      leftIcon={<Wand2 className="w-6 h-6" />}
                    >
                      {inputType === 'image' ? `Transform Image (${language})` : `Visualize Insights (${language})`}
                    </Button>
                  </div>
                </div>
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
            <div className="animate-fade-in-up flex flex-col items-center justify-center min-h-[50vh] text-center space-y-8 py-12">
              <div className="relative w-48 h-48">
                 {/* Background Glow */}
                 <div className="absolute inset-0 bg-brand-200/50 rounded-full blur-2xl animate-pulse"></div>
                 
                 {/* Spinning Rings */}
                 <div className="absolute inset-0 rounded-full border-[3px] border-dashed border-brand-300 animate-spin" style={{ animationDuration: '10s' }}></div>
                 <div className="absolute inset-3 rounded-full border-[3px] border-dashed border-purple-300 animate-spin" style={{ animationDuration: '7s', animationDirection: 'reverse' }}></div>
                 <div className="absolute inset-6 rounded-full border-[3px] border-dashed border-pink-300 animate-spin" style={{ animationDuration: '5s' }}></div>

                 {/* Center Content */}
                 <div className="absolute inset-4 rounded-full bg-white shadow-xl flex items-center justify-center overflow-hidden border-4 border-white/50 backdrop-blur-sm z-10">
                    {inputType === 'image' && selectedFile ? (
                         <img 
                          src={URL.createObjectURL(selectedFile)} 
                          alt="Source" 
                          className="w-full h-full object-cover opacity-60 animate-pulse-slow" 
                         />
                      ) : (
                        <div className="bg-blue-50 w-full h-full flex items-center justify-center animate-pulse-slow">
                          <Globe className="w-16 h-16 text-blue-300" />
                        </div>
                      )}
                    
                    {/* Overlay Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Sparkles className="w-12 h-12 text-brand-500 animate-bounce drop-shadow-md" />
                    </div>
                 </div>
              </div>

              <div className="space-y-4 max-w-md w-full px-6">
                <div className="space-y-1">
                   <h3 className="text-3xl font-display font-bold text-gray-800 animate-pulse">
                     Making Magic...
                   </h3>
                   <p className="text-brand-500 font-medium text-lg min-h-[1.75rem] transition-all duration-300">
                     {loadingMessage}
                   </p>
                </div>

                {/* Progress Bar */}
                <div className="relative pt-2">
                   <div className="h-4 w-full bg-gray-100 rounded-full overflow-hidden shadow-inner border border-gray-200">
                      <div 
                         className="h-full bg-gradient-to-r from-brand-400 via-purple-400 to-brand-500 transition-all duration-300 ease-out flex items-center justify-end pr-1"
                         style={{ width: `${progress}%` }}
                      >
                         <div className="w-full h-full bg-white/20 bg-[length:10px_10px] animate-pulse opacity-30"></div>
                      </div>
                   </div>
                   <div className="flex justify-between text-xs font-semibold text-gray-400 mt-2">
                      <span>Initiated</span>
                      <span>{Math.round(progress)}%</span>
                   </div>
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
                      We used Gemini 3 Pro for this generation. {inputType === 'url' ? "The AI browsed your link to find key facts." : "It ensured high text quality."}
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
