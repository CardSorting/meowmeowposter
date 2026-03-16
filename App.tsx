
import React, { useState } from 'react';
import { Sparkles, Wand2, Download, RefreshCw, AlertCircle, ArrowLeft, Info, Gem, Globe, Image as ImageIcon, Link, GraduationCap, School, Briefcase, BookOpen, Languages, Copy, Check } from 'lucide-react';
import { ImageUploader } from './components/ImageUploader';
import { Button } from './components/Button';
import { LogicGraph } from './src/components/LogicGraph';
import { editImageWithGemini } from './services/geminiService';
import { GeneratedImageResult } from './types';
import { NEKOMIMI_PROMPT, NEKOMIMI_ELEMENTARY_PROMPT, NEKOMIMI_PROFESSIONAL_PROMPT, NEKOMIMI_ACADEMIC_PROMPT, NEKOMIMI_SLIDES_PROMPT, NEKOMIMI_PITCH_DECK_PROMPT, NEKOMIMI_INVESTIGATION_PROMPT } from './prompts';

type Step = 'upload' | 'processing' | 'result';
type OutputFormat = 'infographic' | 'slides' | 'poster';
type StyleMode = 'deep' | 'elementary' | 'professional' | 'academic' | 'investigative';
type DeckStyle = 'educational' | 'pitch';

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
  "Styling human-like anime researchers...",
  "Simulating logic filtration systems...",
  "Stitching concepts with glowing thread...",
  "Constructing modular dashboard...",
  "Balancing text and visual hierarchy...",
  "Verifying citations and integrity...",
  "Synthesizing world-class curriculum...",
  "Applying 'Intellectual Kawaii' polish...",
  "Finalizing knowledge architecture..."
];

const INVESTIGATION_LOADING_MESSAGES = [
  "Initiating deep scan...",
  "Calibrating X-ray sensors...",
  "Revealing hidden anatomical layers...",
  "Synthesizing chemical composition...",
  "Performing stress test simulation...",
  "Drafting lead investigator field report...",
  "Applying holographic overlays...",
  "Finalizing Level 5 clearance data..."
];

const SLIDES_LOADING_MESSAGES = [
  "Structuring narrative arc...",
  "Designing slide templates...",
  "Distilling one idea per slide...",
  "Positioning presentation guides...",
  "Rendering 4-6 slide grid...",
  "Optimizing for modular storytelling...",
  "Applying 'Presentation Kawaii' polish...",
  "Finalizing slide deck layout..."
];

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('upload');
  const [outputFormat, setOutputFormat] = useState<OutputFormat>('infographic');
  const [styleMode, setStyleMode] = useState<StyleMode>('deep');
  const [deckStyle, setDeckStyle] = useState<DeckStyle>('educational');
  const [language, setLanguage] = useState<string>('English');
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  const [generatedImage, setGeneratedImage] = useState<GeneratedImageResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Processing state
  const [progress, setProgress] = useState(0);
  const [loadingMessage, setLoadingMessage] = useState(DEEP_LOADING_MESSAGES[0]);

  const handleImageSelect = (file: File) => {
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setError(null);
  };

  const handleClearImage = () => {
    setSelectedFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setGeneratedImage(null);
    setError(null);
  };

  const handleGenerate = async () => {
    if (!selectedFile) return;

    setCurrentStep('processing');
    setError(null);
    setGeneratedImage(null);
    setProgress(0);
    
    let messages = DEEP_LOADING_MESSAGES;
    if (outputFormat === 'slides') {
      messages = SLIDES_LOADING_MESSAGES;
    } else if (outputFormat === 'poster') {
      messages = INVESTIGATION_LOADING_MESSAGES;
    } else {
      if (styleMode === 'elementary') messages = ELEMENTARY_LOADING_MESSAGES;
      if (styleMode === 'professional') messages = PROFESSIONAL_LOADING_MESSAGES;
      if (styleMode === 'academic') messages = ACADEMIC_LOADING_MESSAGES;
      if (styleMode === 'investigative') messages = INVESTIGATION_LOADING_MESSAGES;
    }
    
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
  
        let prompt = NEKOMIMI_PROMPT;
        
        if (outputFormat === 'slides') {
          prompt = deckStyle === 'pitch' ? NEKOMIMI_PITCH_DECK_PROMPT : NEKOMIMI_SLIDES_PROMPT;
        } else if (outputFormat === 'poster') {
          prompt = NEKOMIMI_INVESTIGATION_PROMPT;
        } else {
          if (styleMode === 'elementary') prompt = NEKOMIMI_ELEMENTARY_PROMPT;
          if (styleMode === 'professional') prompt = NEKOMIMI_PROFESSIONAL_PROMPT;
          if (styleMode === 'academic') prompt = NEKOMIMI_ACADEMIC_PROMPT;
          if (styleMode === 'investigative') prompt = NEKOMIMI_INVESTIGATION_PROMPT;
        }
        
        prompt += languageInstruction;
        
        result = await editImageWithGemini(selectedFile, prompt);
      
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

  const [activeSlide, setActiveSlide] = useState<number | null>(null);

  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage.imageUrl;
    link.download = `nekomimi-magic-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const [isCopying, setIsCopying] = useState(false);

  const handleCopyAnalysis = async () => {
    if (!generatedImage?.analysisText) return;
    try {
      await navigator.clipboard.writeText(generatedImage.analysisText);
      setIsCopying(true);
      setTimeout(() => setIsCopying(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleStartOver = () => {
    setCurrentStep('upload');
    // Don't clear inputs so user can retry easily if they want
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
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold border border-emerald-200">
                  <Sparkles className="w-3 h-3" />
                  POWERED BY GEMINI 2.5 FLASH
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
                <div className="p-6 space-y-6">
                      <div className="flex justify-center">
                        <div className="bg-gray-100 p-1 rounded-xl inline-flex">
                          <button
                            onClick={() => setOutputFormat('infographic')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                              outputFormat === 'infographic' 
                                ? 'bg-white text-gray-800 shadow-sm' 
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                          >
                            <ImageIcon className="w-4 h-4" />
                            Infographic
                          </button>
                          <button
                            onClick={() => setOutputFormat('slides')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                              outputFormat === 'slides' 
                                ? 'bg-white text-gray-800 shadow-sm' 
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                          >
                            <BookOpen className="w-4 h-4" />
                            Slide Deck
                            <span className="text-[10px] bg-brand-100 text-brand-600 px-1.5 py-0.5 rounded-full font-bold">MODULAR</span>
                          </button>
                          <button
                            onClick={() => {
                              setOutputFormat('poster');
                              setStyleMode('investigative');
                            }}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                              outputFormat === 'poster' 
                                ? 'bg-white text-gray-800 shadow-sm' 
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                          >
                            <Gem className="w-4 h-4" />
                            Research Poster
                          </button>
                        </div>
                      </div>

                  <div className="min-h-[320px]">
                    <div className="animate-fade-in-up">
                      <ImageUploader 
                        onImageSelect={handleImageSelect}
                        selectedFile={selectedFile}
                        onClear={handleClearImage}
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 text-red-600 bg-red-50 p-4 rounded-xl text-sm border border-red-100 animate-fade-in-up">
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      <p>{error}</p>
                    </div>
                  )}

                  <div className="flex flex-col gap-4">
                    {/* Style and Language Selectors */}
                    <div className="grid grid-cols-1 gap-3">
                      {/* Infographic Style Selector */}
                      {outputFormat === 'infographic' && (
                        <div className="flex items-center justify-between px-4 py-2 bg-gray-50 rounded-xl border border-gray-100 animate-fade-in">
                          <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                            <Sparkles className="w-4 h-4" />
                            <span>Infographic Style:</span>
                          </div>
                          <select 
                            value={styleMode}
                            onChange={(e) => setStyleMode(e.target.value as StyleMode)}
                            className="bg-transparent text-gray-800 text-sm font-bold focus:outline-none cursor-pointer"
                          >
                            <option value="deep">Deep Learning</option>
                            <option value="elementary">Elementary</option>
                            <option value="professional">Professional</option>
                            <option value="academic">Academic</option>
                            <option value="investigative">Deep Investigation</option>
                          </select>
                        </div>
                      )}

                      {/* Slide Deck Style Selector */}
                      {outputFormat === 'slides' && (
                        <div className="flex items-center justify-between px-4 py-2 bg-gray-50 rounded-xl border border-gray-100 animate-fade-in">
                          <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                            <Briefcase className="w-4 h-4" />
                            <span>Deck Style:</span>
                          </div>
                          <select 
                            value={deckStyle}
                            onChange={(e) => setDeckStyle(e.target.value as DeckStyle)}
                            className="bg-transparent text-gray-800 text-sm font-bold focus:outline-none cursor-pointer"
                          >
                            <option value="educational">Educational Storytelling</option>
                            <option value="pitch">Startup Pitch Deck</option>
                          </select>
                        </div>
                      )}

                      <div className="flex items-center justify-between px-4 py-2 bg-gray-50 rounded-xl border border-gray-100">
                        <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                          <Languages className="w-4 h-4" />
                          <span>Language:</span>
                        </div>
                        <select 
                          value={language}
                          onChange={(e) => setLanguage(e.target.value)}
                          className="bg-transparent text-gray-800 text-sm font-bold focus:outline-none cursor-pointer"
                        >
                          {LANGUAGES.map(lang => (
                            <option key={lang.code} value={lang.code}>{lang.label}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <Button 
                      onClick={handleGenerate}
                      isLoading={false} // Loading handled by view transition
                      disabled={!selectedFile}
                      className="w-full py-4 text-lg shadow-xl shadow-brand-500/20"
                      leftIcon={<Wand2 className="w-5 h-5" />}
                    >
                      Transform with Magic
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: PROCESSING */}
          {currentStep === 'processing' && (
            <div className="animate-fade-in-up flex flex-col items-center justify-center min-h-[500px] text-center space-y-8">
              <div className="relative group">
                {/* Magic Portal Animation */}
                <div className="absolute inset-0 bg-brand-500 blur-[100px] opacity-30 animate-pulse-slow"></div>
                
                <div className="relative w-64 h-64 rounded-2xl overflow-hidden border-4 border-white shadow-2xl bg-white">
                  {previewUrl ? (
                    <>
                      <img 
                        src={previewUrl} 
                        alt="Scanning" 
                        className="w-full h-full object-cover opacity-60 grayscale"
                      />
                      <div className="scan-overlay"></div>
                      <div className="scan-line"></div>
                    </>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-brand-50">
                      <Sparkles className="w-12 h-12 text-brand-300 animate-pulse" />
                    </div>
                  )}
                  
                  {/* Floating Icons */}
                  <div className="absolute top-2 right-2">
                    <div className="bg-white/90 backdrop-blur-sm p-1.5 rounded-lg shadow-sm border border-brand-100">
                      <RefreshCw className="w-4 h-4 text-brand-500 animate-spin" />
                    </div>
                  </div>
                </div>

                {/* Orbiting Elements */}
                <div className="absolute -inset-8 border border-brand-200/30 rounded-full animate-[spin_15s_linear_infinite]"></div>
                <div className="absolute -inset-16 border border-dashed border-brand-300/20 rounded-full animate-[spin_25s_linear_infinite_reverse]"></div>
              </div>
              
              <div className="space-y-4 max-w-sm mx-auto w-full">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-600 text-xs font-bold tracking-wider uppercase">
                  <Gem className="w-3 h-3" />
                  Deep Analysis in Progress
                </div>
                <h3 className="text-2xl font-display font-bold text-gray-800">
                  Performing Magic...
                </h3>
                <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden shadow-inner">
                  <div 
                    className="h-full bg-gradient-to-r from-brand-400 via-purple-500 to-brand-600 transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <p className="text-gray-500 font-medium h-6">
                  {loadingMessage}
                </p>
              </div>
            </div>
          )}

          {/* STEP 3: RESULT */}
          {currentStep === 'result' && generatedImage && (
            <div className="animate-fade-in-up space-y-6">
              <div className="flex items-center justify-between">
                <Button 
                  onClick={handleStartOver}
                  variant="ghost"
                  leftIcon={<ArrowLeft className="w-4 h-4" />}
                >
                  Create Another
                </Button>
                <div className="flex gap-2">
                   <Button 
                    onClick={handleStartOver}
                    variant="secondary"
                    leftIcon={<RefreshCw className="w-4 h-4" />}
                  >
                    Try Again
                  </Button>
                  <Button 
                    onClick={handleDownload}
                    variant="primary"
                    leftIcon={<Download className="w-4 h-4" />}
                  >
                    {outputFormat === 'slides' ? 'Download Slide Deck' : 
                     outputFormat === 'poster' ? 'Download Research Poster' : 
                     'Download Infographic'}
                  </Button>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-2 shadow-2xl shadow-brand-500/10 border border-brand-50">
                <div className="relative group rounded-2xl overflow-hidden bg-gray-50 min-h-[400px] flex items-center justify-center">
                  {outputFormat === 'slides' && (
                    <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 bg-brand-500 text-white rounded-full text-xs font-bold shadow-lg animate-bounce">
                      <Gem className="w-3 h-3" />
                      PRESENTATION MODE ACTIVE
                    </div>
                  )}
                  {styleMode === 'investigative' && (
                    <div className="absolute top-4 right-4 z-10 flex items-center gap-2 px-3 py-1.5 bg-cyan-600 text-white rounded-full text-xs font-bold shadow-lg">
                      <RefreshCw className="w-3 h-3 animate-spin" />
                      DEEP SCAN COMPLETE
                    </div>
                  )}
                  {outputFormat === 'slides' && (
                    <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2 px-3 py-1.5 bg-white/90 backdrop-blur-sm text-gray-800 rounded-lg text-xs font-bold border border-gray-200 shadow-sm">
                      <ImageIcon className="w-3 h-3 text-brand-500" />
                      4-6 Modular Slides Detected
                    </div>
                  )}
                  {outputFormat === 'slides' && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 bg-white/80 backdrop-blur-md p-1 rounded-full border border-gray-200 shadow-lg">
                      <button 
                        onClick={() => setActiveSlide(null)}
                        className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${activeSlide === null ? 'bg-brand-500 text-white shadow-sm' : 'text-gray-500 hover:bg-gray-100'}`}
                      >
                        GRID
                      </button>
                      {[1, 2, 3, 4, 5, 6].map(num => (
                        <button 
                          key={num}
                          onClick={() => setActiveSlide(num)}
                          className={`w-6 h-6 rounded-full text-[10px] font-bold transition-all ${activeSlide === num ? 'bg-brand-500 text-white shadow-sm' : 'text-gray-500 hover:bg-gray-100'}`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  )}
                  <div className={`w-full h-auto overflow-hidden transition-all duration-500 ease-in-out ${activeSlide !== null ? 'aspect-video' : ''}`}>
                    <img 
                      src={generatedImage.imageUrl} 
                      alt="Magic Result" 
                      className={`w-full h-auto object-contain max-h-[80vh] transition-transform duration-500 ${
                        activeSlide === 1 ? 'scale-[200%] origin-top-left' :
                        activeSlide === 2 ? 'scale-[200%] origin-top-right' :
                        activeSlide === 3 ? 'scale-[200%] origin-[0%_50%]' :
                        activeSlide === 4 ? 'scale-[200%] origin-[100%_50%]' :
                        activeSlide === 5 ? 'scale-[200%] origin-bottom-left' :
                        activeSlide === 6 ? 'scale-[200%] origin-bottom-right' :
                        ''
                      }`}
                    />
                  </div>
                </div>

                {generatedImage.analysisText && (
                  <div className="mt-6 bg-white rounded-2xl p-6 border border-brand-100 shadow-sm animate-fade-in">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-brand-600">
                        <BookOpen className="w-5 h-5" />
                        <h4 className="font-display font-bold text-lg">Lead Investigator Field Report</h4>
                      </div>
                      <button 
                        onClick={handleCopyAnalysis}
                        className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-500 text-xs font-bold transition-colors"
                      >
                        {isCopying ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                        {isCopying ? 'Copied!' : 'Copy Report'}
                      </button>
                    </div>
                    <div className="prose prose-brand max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap mb-8">
                      {generatedImage.analysisText}
                    </div>

                    {generatedImage.logicGraph && (
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-cyan-600">
                          <RefreshCw className="w-5 h-5" />
                          <h4 className="font-display font-bold text-lg">Conceptual Logic Graph</h4>
                        </div>
                        <LogicGraph data={generatedImage.logicGraph} />
                        <p className="text-xs text-gray-400 italic">
                          * Interactive visualization of identified conceptual nodes and their relationships.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="bg-brand-50/50 rounded-xl p-4 flex flex-col gap-3 text-sm text-brand-800 border border-brand-100">
                <div className="flex gap-3">
                  <Info className="w-5 h-5 flex-shrink-0 text-brand-500" />
                  <p>
                    <strong>Tip:</strong> If the text is hard to read, try downloading the image for better clarity!
                  </p>
                </div>
                {outputFormat === 'slides' && (
                  <div className="flex gap-3">
                    <BookOpen className="w-5 h-5 flex-shrink-0 text-brand-500" />
                    <p>
                      <strong>Slide Navigator:</strong> Use the numbers below the image to zoom into specific slides for a closer look.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

export default App;
