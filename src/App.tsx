/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, useMemo, FormEvent } from "react";
import { 
  Sparkles, 
  Cpu, 
  TrendingUp, 
  Video, 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Wand2, 
  BookOpen, 
  ArrowRight, 
  Clock, 
  Settings, 
  CheckCircle2, 
  DollarSign, 
  Percent, 
  Eye, 
  Flame,
  Info,
  Sliders,
  ChevronRight,
  Shield,
  HelpCircle,
  Tv
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GeneratedScript, Scene, ScriptConfig } from "./types";

const hostAvatar = "/src/assets/images/host_avatar_1781451095016.jpg";

// Default Initial Script Preset
const DEFAULT_SCRIPT: GeneratedScript = {
  title: "Unlock Your Future: Master AI, Content & Marketing with Brainify",
  estimatedReadingTime: 60,
  scenes: [
    {
      sceneNumber: 1,
      timestamp: "0:00 - 0:10",
      visualCues: "Our friendly host Aritra wearing cool purple sunglasses leans on a stylish wooden balcony deck, waving enthusiastically. The background features clean, floating 3D icons representing brains, laptops, and glowing digital clouds. The logo 'Brainify' fades in with a gorgeous neon aura.",
      audioScript: "Hey everyone! Look around you—the digital world is evolving at lightning speed. AI is changing everything, and if you're not riding the wave, you're being left behind. That's why we created Brainify!",
      textOverlay: "Ride the AI Wave with Brainify"
    },
    {
      sceneNumber: 2,
      timestamp: "0:10 - 0:25",
      visualCues: "The camera zooms in as the background transforms into a futuristic neon tech grid. Floating nodes representing 'Neural Networks', 'Prompt Engineering', and 'Generative Models' light up. 3D illustrations showing sleek tablet displays with code appear.",
      audioScript: "In our Artificial Intelligence path, we don't just teach you formulas. We teach you Prompt Engineering, workflow automation, and how to harness LLMs to multiply your productivity by ten, starting today!",
      textOverlay: "AI PATH: 10x Your Productivity"
    },
    {
      sceneNumber: 3,
      timestamp: "0:25 - 0:40",
      visualCues: "Cut to a high-contrast analytical dashboard representation. A virtual line graph pivots skyward in a glowing green gradient, tracing digital audience growth. Tiny 3D shopping carts and target bullseyes spin playfully.",
      audioScript: "But high-end tech is useless without an audience. In our Digital Marketing path, we unlock the real science of SEO, high-impact social campaigns, and viral growth hacks that turn random scrollers into loyal customers.",
      textOverlay: "MARKETING PATH: Drive Viral Growth"
    },
    {
      sceneNumber: 4,
      timestamp: "0:40 - 0:52",
      visualCues: "A dynamic video editing timeline sweeps across the screen in 3D. Play heads slide across neat tracking tracks. Colorful footage bubbles emerge from a cinematic lens, showing smartphone setups and custom overlays.",
      audioScript: "And the secret sauce? High-impact storytelling. Our Content Creation path shows you how to design viral hooks, shoot premium smartphone footage, and edit like an industry professional in minutes.",
      textOverlay: "CONTENT CREATION: Storytelling Mastery"
    },
    {
      sceneNumber: 5,
      timestamp: "0:52 - 1:00",
      visualCues: "The scene fades back to Aritra on the balcony, extending an inviting, friendly hand. A prominent, elegant floating 3D action card with 'Register Now' glows with high-intensity cyan light. Subtle confetti floats downward.",
      audioScript: "Brainify is your all-in-one launchpad to dominate the new internet economy. No filler, pure value. Click the link, join Brainify today, and let's build your future together!",
      textOverlay: "Join Brainify Today | Start Learning"
    }
  ]
};

export default function App() {
  // Script States
  const [script, setScript] = useState<GeneratedScript>(DEFAULT_SCRIPT);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAudible, setIsAudible] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [scrollSpeed, setScrollSpeed] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [voiceRate, setVoiceRate] = useState(1.0);
  const [voicePitch, setVoicePitch] = useState(1.0);
  const [showConfig, setShowConfig] = useState(false);
  const [genSuccessMessage, setGenSuccessMessage] = useState<string | null>(null);

  // Script Generator Form Config State
  const [config, setConfig] = useState<ScriptConfig>({
    audience: "Ambitious Beginners",
    tone: "Energetic & Motivating",
    duration: "60 seconds",
    focusPath: "All Paths",
    keywords: "Viral growth, workflow automation, career transformation, passive income",
    customHostName: "Aritra Mitra"
  });

  // Interactive Tools state
  const [activePlayground, setActivePlayground] = useState<"ai" | "marketing" | "content">("ai");

  // prompt lab state
  const [selectedPromptType, setSelectedPromptType] = useState("saas_hook");
  const [promptInput, setPromptInput] = useState("A smart digital calendar for busy remote developers");
  const [promptOutput, setPromptOutput] = useState("");
  const [isGeneratingPrompt, setIsGeneratingPrompt] = useState(false);

  // Marketing Funnel Pricing State
  const [funnelTraffic, setFunnelTraffic] = useState(10000);
  const [funnelClickRate, setFunnelClickRate] = useState(2.5); // %
  const [funnelCoursePrice, setFunnelCoursePrice] = useState(199); // $
  
  // Viral Hook Engine state
  const [selectedNiche, setSelectedNiche] = useState("self_improvement");
  const [customTopic, setCustomTopic] = useState("How to focus on studying");
  const [generatedHooks, setGeneratedHooks] = useState<string[]>([
    "This 1 simple study hack saves me 4 hours every single day.",
    "Why 99% of people fail to focus (and the 2-minute study cure).",
    "Stop wasting hours highlighting your books. Do this instead."
  ]);

  // Teleprompter Scroller ref & speaking line tracker
  const teleprompterContainerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastSpokenSceneRef = useRef<number>(-1);

  // Parse timestamps to precise start/end ranges
  const sceneTimeRanges = useMemo(() => {
    return script.scenes.map((scene, index) => {
      try {
        const parts = scene.timestamp.split("-").map(p => p.trim());
        if (parts.length === 2) {
          const startParts = parts[0].split(":").map(Number);
          const endParts = parts[1].split(":").map(Number);
          
          const startSec = startParts.length === 2 ? startParts[0] * 60 + startParts[1] : Number(parts[0]);
          const endSec = endParts.length === 2 ? endParts[0] * 60 + endParts[1] : Number(parts[1]);
          return { start: startSec, end: endSec };
        }
      } catch (e) {
        // Fallback
      }
      const segmentSec = script.estimatedReadingTime / script.scenes.length;
      return { start: index * segmentSec, end: (index + 1) * segmentSec };
    });
  }, [script]);

  // Get active scene based on currentTime
  const activeSceneIndex = useMemo(() => {
    const matchedIndex = sceneTimeRanges.findIndex(
      range => currentTime >= range.start && currentTime < range.end
    );
    if (matchedIndex !== -1) return matchedIndex;
    // Fallback clamps
    if (currentTime >= script.estimatedReadingTime) return script.scenes.length - 1;
    return 0;
  }, [currentTime, sceneTimeRanges, script]);

  const activeScene: Scene = script.scenes[activeSceneIndex] || script.scenes[0];

  // Browser TTS engine
  const speakLine = (text: string) => {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = voiceRate;
      utterance.pitch = voicePitch;
      
      const voices = window.speechSynthesis.getVoices();
      // Find an elegant English voice (prefer Indian/US/British accents for natural promo)
      const idealVoice = 
        voices.find(v => v.lang.startsWith("en-IN")) || 
        voices.find(v => v.lang.startsWith("en-GB")) || 
        voices.find(v => v.lang.startsWith("en-US")) || 
        voices.find(v => v.lang.startsWith("en")) || 
        voices[0];
        
      if (idealVoice) {
        utterance.voice = idealVoice;
      }
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn("Speech Synthesis failed:", e);
    }
  };

  // Sync teleprompter playback timer
  useEffect(() => {
    if (isPlaying) {
      const startTime = Date.now() - (currentTime * 1000);
      intervalRef.current = setInterval(() => {
        const elapsedSec = (Date.now() - startTime) / 1000;
        
        if (elapsedSec >= script.estimatedReadingTime) {
          setIsPlaying(false);
          setCurrentTime(0);
          lastSpokenSceneRef.current = -1;
          if (intervalRef.current) clearInterval(intervalRef.current);
          if ("speechSynthesis" in window) window.speechSynthesis.cancel();
        } else {
          setCurrentTime(elapsedSec);
        }
      }, 100 * scrollSpeed);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, scrollSpeed, script.estimatedReadingTime]);

  // Handle active audio speech synthesis call on index change
  useEffect(() => {
    if (isPlaying && isAudible && activeSceneIndex !== lastSpokenSceneRef.current) {
      speakLine(activeScene.audioScript);
      lastSpokenSceneRef.current = activeSceneIndex;
    }
  }, [activeSceneIndex, isPlaying, isAudible, activeScene]);

  // If vocal state transforms to mute or timer resets
  useEffect(() => {
    if (!isAudible || !isPlaying) {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      lastSpokenSceneRef.current = -1;
    } else {
      // Speak instantly when unmuted while playing
      speakLine(activeScene.audioScript);
      lastSpokenSceneRef.current = activeSceneIndex;
    }
  }, [isAudible, isPlaying]);

  // Autoscroll the active line inside the teleprompter panel
  useEffect(() => {
    const activeEl = document.getElementById(`prompter-line-${activeSceneIndex}`);
    if (activeEl && teleprompterContainerRef.current) {
      teleprompterContainerRef.current.scrollTo({
        top: activeEl.offsetTop - 120,
        behavior: "smooth"
      });
    }
  }, [activeSceneIndex]);

  // AI Script Generator Call
  const handleGenerateScript = async (e: FormEvent) => {
    e.preventDefault();
    setIsPlaying(false);
    setIsGenerating(true);
    setGenSuccessMessage(null);

    try {
      const response = await fetch("/api/script/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      });

      const data = await response.json();
      if (data) {
        setScript(data);
        setCurrentTime(0);
        lastSpokenSceneRef.current = -1;
        setGenSuccessMessage(
          data.isDemoFallback 
            ? "Offline Mode active: We loaded an offline template optimized for your needs!" 
            : "Successfully generated a stunning customized Brainify script using Gemini 3.5!"
        );
        setShowConfig(false);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  // Preset Selection Loader Helper
  const loadPreset = (presetKey: "standard" | "ai_only") => {
    setIsPlaying(false);
    setCurrentTime(0);
    lastSpokenSceneRef.current = -1;
    if (presetKey === "standard") {
      setScript(DEFAULT_SCRIPT);
      setGenSuccessMessage("Loaded the custom 1-minute global promo script.");
    } else {
      // Quick AI specific 30 seconds script
      setScript({
        title: "Become an AI Specialist with Brainify Today",
        estimatedReadingTime: 30,
        scenes: [
          {
            sceneNumber: 1,
            timestamp: "0:00 - 0:10",
            visualCues: "The screen opens with 3D digital host pointing towards a glowing brain network. Graphic cards indicating 'Large Language Models' and 'Prompt Workflows' slide on screen. Host stands in a crisp high-tech room background.",
            audioScript: "Hey! Ready to stop talking about AI and start using it like a pro? Brainify's professional Artificial Intelligence Path is now live!",
            textOverlay: "Master Generative AI with Brainify"
          },
          {
            sceneNumber: 2,
            timestamp: "0:10 - 0:20",
            visualCues: "Visual sweeps to actual prompt interaction: changing standard messy user prompts to structured prompt chains that produce 10x better output. Mini robot avatar sparkles with energy.",
            audioScript: "We take you from prompt basics to designing multi-agent automated systems and coding smart tools. Learn how to let AI do your heavy lifting daily.",
            textOverlay: "AI Path: Prompt & Agent Engineering"
          },
          {
            sceneNumber: 3,
            timestamp: "0:20 - 0:30",
            visualCues: "Fades back to the energetic presenter waving inside a modern educational app interface. Standard logo glow. Glowing action button: 'Claim Your Spot'.",
            audioScript: "No complex math, just pure interactive application. Click the link below, secure your lifetime access, and build your smart future today!",
            textOverlay: "Register Now | Brainify Course"
          }
        ]
      });
      setGenSuccessMessage("Loaded the AI-focused 30 seconds promo script.");
    }
  };

  // Funnel Calculator Output values
  const marketingRevenueResult = useMemo(() => {
    const absoluteClicks = funnelTraffic * (funnelClickRate / 100);
    // Assume 2.2% default purchase conversion rate of clicked traffic (very standard warm traffic)
    const totalPurchases = Math.ceil(absoluteClicks * 0.022);
    const estimatedValue = totalPurchases * funnelCoursePrice;
    return {
      clicks: Math.floor(absoluteClicks),
      purchases: totalPurchases,
      revenue: estimatedValue
    };
  }, [funnelTraffic, funnelClickRate, funnelCoursePrice]);

  // AI Prompt Sandbox Engine Output Mock
  const handleTestPrompt = () => {
    setIsGeneratingPrompt(true);
    setPromptOutput("");
    
    setTimeout(() => {
      let outputText = "";
      if (selectedPromptType === "saas_hook") {
        outputText = `✦ AI Viral Video Hook:\n"99% of developers waste 2 hours a day on loose browser tabs. Meet the AI calendar that takes over your scheduling, so you can do what you actually love: Writing code. Here is how it works..."\n\n✦ Structural Breakdown:\n- Hook: Pain point highlighting lost time.\n- Solution: The product presented as a relief.\n- CTA: Watch execution.`;
      } else if (selectedPromptType === "meta_description") {
        outputText = `✦ SEO Title & Meta Description:\nTitle: AI Developer Calendar | Smart Automated Coding Schedule\n\nMeta Description: "Stop losing hours manually coordinating team standups. The ultimate AI-powered calendar built specifically for developers. Integrates with git, automates focus blocks, and boosts coding time by 35%."`;
      } else {
        outputText = `✦ Video Scene Direction:\nVisual: "Wide panning Shot of a developer exhaling in satisfaction. Camera dolly-zooms to neon laptop screen. Floating futuristic calendar grid slides into view, auto-rearranging calendar tasks."\n\nAudio: "This is how busy builders get context-switch-free focus. Simple, smart, autonomous."`;
      }
      setPromptOutput(outputText);
      setIsGeneratingPrompt(false);
    }, 900);
  };

  // Trigger default sandbox prompt output once on load
  useEffect(() => {
    handleTestPrompt();
  }, [selectedPromptType]);

  // Viral hook generator template index
  const handleGenerateViralHooks = () => {
    const baseTopic = customTopic || "learning AI";
    const templates: Record<string, string[]> = {
      self_improvement: [
        `This stupidly simple hack for ${baseTopic} saved me 60 hours last month.`,
        `Why 99% of people fail at ${baseTopic} (and the 2-minute formula).`,
        `I read 15 books on ${baseTopic} so you don't have to. Here is the blueprint:`
      ],
      ai: [
        `Stop manual work. This AI tool for ${baseTopic} does 8 hours of coding in 45 seconds.`,
        `The secret AI prompts for ${baseTopic} that experts are keeping secret.`,
        `I built a robotic agent for ${baseTopic} and it's making me money while I sleep.`
      ],
      marketing: [
        `How we generated massive organic growth teaching ${baseTopic} without spending $1 on ads.`,
        `The 3 psychological buying triggers that make ${baseTopic} so viral.`,
        `Copy my step-by-step conversion framework to sell anything related to ${baseTopic}.`
      ]
    };
    
    const matchedTemplates = templates[selectedNiche] || templates.self_improvement;
    setGeneratedHooks(matchedTemplates);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#F0F0F0] flex flex-col font-sans selection:bg-brand-primary selection:text-white">
      {/* Top Banner & Promo Intro */}
      <header className="border-b border-white/5 bg-[#0D0D0F]/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#6366F1] to-[#A855F7] rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-primary/10">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                Brainify <span className="text-xs font-semibold bg-brand-primary/15 text-brand-primary px-2.5 py-0.5 rounded-full border border-brand-primary/25 font-mono">STUDIO</span>
              </h1>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] font-mono leading-none mt-0.5">Promoter Portal & Script Director</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setConfig({
                  audience: "Ambitious Beginners",
                  tone: "Energetic & Motivating",
                  duration: "60 seconds",
                  focusPath: "All Paths",
                  keywords: "Viral growth, workflow automation, career transformation, passive income",
                  customHostName: "Aritra Mitra"
                });
                setScript(DEFAULT_SCRIPT);
                setGenSuccessMessage("Reset script back to default 1-minute template.");
              }}
              className="text-xs text-gray-400 hover:text-white transition px-4 py-2 rounded-full border border-white/5 hover:border-white/10 bg-[#121214] font-medium"
            >
              Reset Default
            </button>
            <a 
              href="#playground"
              className="px-6 py-2 bg-white text-black font-semibold text-xs rounded-full hover:bg-gray-200 transition-all shadow-md flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Join the Future
            </a>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Teleprompter & Video Director Studio (7 cols) */}
        <section className="lg:col-span-7 flex flex-col gap-8" id="director-studio">
          
          {/* Director's Virtual Scene Screen Monitor */}
          <div className="w-full bg-[#121214] border border-white/5 rounded-3xl overflow-hidden shadow-2xl relative">
            
            {/* Screen Header Toolbar */}
            <div className="bg-[#0D0D0F] px-5 py-3.5 flex items-center justify-between border-b border-white/5 text-xs text-gray-400">
              <div className="flex items-center gap-2 font-mono">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EC4899] animate-pulse" />
                <span className="font-bold tracking-wider text-white">DIRECTOR'S MONITOR</span>
                <span className="text-white/10">|</span>
                <span className="text-gray-400 font-bold uppercase tracking-widest bg-white/5 text-[9px] px-2 py-0.5 rounded-full">Active Camera</span>
              </div>
              <div className="text-slate-400 font-mono flex items-center gap-2">
                <Clock className="w-3 h-3 text-brand-secondary" />
                <span>
                  {Math.floor(currentTime / 60)}:{Math.floor(currentTime % 60).toString().padStart(2, "0")}
                </span>
                <span className="text-slate-700">/</span>
                <span className="text-slate-500">
                  {Math.floor(script.estimatedReadingTime / 60)}:{Math.floor(script.estimatedReadingTime % 60).toString().padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* Simulated Live View Box */}
            <div className="relative aspect-video bg-[#0A0A0C] flex flex-col items-center justify-between p-5 overflow-hidden">
              
              {/* Dynamic Theme background indicators depending on scene topic */}
              <div className="absolute inset-0 z-0 opacity-15 pointer-events-none transition-all duration-750">
                {activeSceneIndex === 0 && (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#6366F1]/30 via-transparent to-transparent" />
                )}
                {activeSceneIndex === 1 && (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#EC4899]/30 via-transparent to-transparent" />
                )}
                {activeSceneIndex === 2 && (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#10B981]/30 via-transparent to-transparent" />
                )}
                {activeSceneIndex === 3 && (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#A855F7]/30 via-transparent to-transparent" />
                )}
                {activeSceneIndex === 4 && (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />
                )}
              </div>

              {/* Decorative Tech Grid */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none z-0" />

              {/* UI Camera Corners */}
              <div className="absolute top-5 left-5 w-4 h-4 border-t-2 border-l-2 border-white/10 pointer-events-none z-10" />
              <div className="absolute top-5 right-5 w-4 h-4 border-t-2 border-r-2 border-white/10 pointer-events-none z-10" />
              <div className="absolute bottom-5 left-5 w-4 h-4 border-b-2 border-l-2 border-white/10 pointer-events-none z-10" />
              <div className="absolute bottom-5 right-5 w-4 h-4 border-b-2 border-r-2 border-white/10 pointer-events-none z-10" />

              {/* Watermark Logo */}
              <div className="self-end text-right font-semibold text-[9px] text-[#818CF8] tracking-[0.2em] font-mono bg-black/40 px-2.5 py-1 rounded-full border border-white/5 backdrop-blur-sm z-10">
                1080P // REC 24FPS
              </div>

              {/* MAIN GRAPHICS VIEW: Dynamically changes per segment! */}
              <div className="flex-1 w-full flex items-center justify-center gap-6 p-4 z-10">
                <AnimatePresence mode="wait">
                  <motion.div 
                    key={activeSceneIndex}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ dur: 0.25 }}
                    className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full max-w-md bg-[#121214]/90 p-5 rounded-2xl border border-white/5 backdrop-blur"
                  >
                    {/* Animated Host representation */}
                    <div className="relative">
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#6366F1] shadow-xl flex-shrink-0 bg-[#1A1A1E]">
                        <img 
                          src={hostAvatar} 
                          alt="3D cartoon avatar of Aritra with cool sunglasses" 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transform hover:scale-105 transition duration-500" 
                        />
                      </div>
                      
                      {/* Interactive Speaking Indicator */}
                      {isPlaying && isAudible && (
                        <div className="absolute -bottom-1 -right-1 bg-gradient-to-r from-[#6366F1] to-[#A855F7] p-1.5 rounded-full shadow-lg pulsing-indicator border-2 border-[#121214]">
                          <Volume2 className="w-3.5 h-3.5 text-white" />
                        </div>
                      )}
                    </div>

                    {/* Active Visual Metadata Card */}
                    <div className="flex-1 text-center sm:text-left min-w-0">
                      <span className="text-[10px] font-bold text-[#818CF8] uppercase tracking-wider font-mono">
                        SCENE {activeScene.sceneNumber} OF {script.scenes.length}
                      </span>
                      <h4 className="font-bold text-sm text-white truncate mt-0.5">
                        Topic Focus: {activeSceneIndex === 0 ? "Platform Intro" : activeSceneIndex === 1 ? "AI Path" : activeSceneIndex === 2 ? "Digital Marketing" : activeSceneIndex === 3 ? "Content Creation" : "Call to Action"}
                      </h4>
                      <p className="text-[11px] text-gray-400 mt-1 line-clamp-3 leading-relaxed">
                        <span className="font-bold text-gray-300 font-mono">Visual Cue:</span> {activeScene.visualCues}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* LIVE SPEAK SUBTITLES */}
              <div className="w-full max-w-lg bg-[#0D0D0F]/95 py-3 px-5 rounded-xl border border-white/5 backdrop-blur-md shadow-2xl text-center z-10 my-1">
                <span className="text-[8px] text-[#818CF8] font-bold uppercase tracking-widest font-mono block mb-1">Text Overlay Render</span>
                <p className="text-white font-extrabold text-sm sm:text-base text-glow">
                  "{activeScene.textOverlay}"
                </p>
              </div>
            </div>

            {/* Quick Player Commands */}
            <div className="bg-[#0D0D0F] p-4.5 border-t border-white/5 flex flex-wrap gap-4 items-center justify-between">
              
              {/* Playback Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className={`p-2.5 rounded-full font-bold transition-all shadow-md flex items-center justify-center gap-2 text-xs px-5 ${
                    isPlaying 
                      ? "bg-white text-black hover:bg-gray-200" 
                      : "bg-[#6366F1] hover:bg-[#5558DD] text-white"
                  }`}
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-4 h-4 fill-current" />
                      <span>Pause Studio</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>Play Promo</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    setCurrentTime(0);
                    lastSpokenSceneRef.current = -1;
                    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
                  }}
                  className="p-2.5 rounded-full border border-white/5 bg-[#121214] hover:bg-white/10 hover:border-white/10 transition text-gray-400 hover:text-white"
                  title="Reset Playback"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setIsAudible(!isAudible)}
                  className={`p-2.5 rounded-full border transition-all flex items-center px-4 gap-2 text-xs ${
                    isAudible 
                      ? "bg-[#6366F1]/20 hover:bg-[#6366F1]/30 text-[#818CF8] border-[#6366F1]/30" 
                      : "border-white/5 bg-[#121214] text-gray-400 hover:text-white"
                  }`}
                  title={isAudible ? "Mute audio synthesizer" : "Unmute audio synthesizer"}
                >
                  {isAudible ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  <span>{isAudible ? "Unmuted" : "Mute TTS"}</span>
                </button>
              </div>

              {/* Speed Controller Slider */}
              <div className="flex items-center gap-3 bg-[#121214] px-4 py-2 rounded-full border border-white/5 text-xs">
                <Sliders className="w-3.5 h-3.5 text-gray-400" />
                <span className="text-gray-400 font-mono uppercase text-[10px]">Speed:</span>
                <span className="text-white font-mono font-bold">{scrollSpeed}x</span>
                <input
                  type="range"
                  min="0.5"
                  max="2.5"
                  step="0.1"
                  value={scrollSpeed}
                  onChange={(e) => setScrollSpeed(Number(e.target.value))}
                  className="w-16 accent-[#6366F1] h-1 rounded bg-[#0A0A0C]"
                />
              </div>
            </div>

            {/* Simulated Audio Waveform Bar */}
            <div className="h-2 w-full bg-[#0A0A0C] flex items-center justify-between px-2">
              {Array.from({ length: 48 }).map((_, i) => {
                const isActive = isPlaying && isAudible;
                // Generate a pseudo-random height or fixed values that pulse nicely
                const randomOffset = Math.sin((i + currentTime * 2) * 0.4) * 100;
                const waveHeight = isActive ? Math.max(15, Math.abs(randomOffset) % 100) : 10;
                
                return (
                  <div
                    key={i}
                    style={{ height: `${waveHeight}%` }}
                    className={`w-[1.6%] rounded-full transition-all duration-150 ${
                      isActive 
                        ? i < activeSceneIndex * 10 
                          ? "bg-[#6366F1]" 
                          : "bg-[#A855F7]" 
                        : "bg-white/5"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* TELEPROMPTER PANEL WITH AUTO SCROLL */}
          <div className="bg-[#121214] border border-white/5 rounded-3xl p-6 shadow-xl">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-5">
              <h3 className="text-xs font-bold text-gray-400 tracking-[0.2em] uppercase font-mono flex items-center gap-2">
                <Tv className="w-4 h-4 text-[#818CF8]" />
                TELEPROMPTER SCROLL SCRIPT
              </h3>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-gray-500 font-bold uppercase font-mono tracking-wider">Presets:</span>
                <button
                  onClick={() => loadPreset("standard")}
                  className="text-[10px] bg-white/5 hover:bg-white/10 text-white font-medium px-3.5 py-1.5 rounded-full border border-white/5 transition"
                >
                  60s Promo Preset
                </button>
                <button
                  onClick={() => loadPreset("ai_only")}
                  className="text-[10px] bg-white/5 hover:bg-white/10 text-white font-medium px-3.5 py-1.5 rounded-full border border-white/5 transition"
                >
                  30s AI Path Preset
                </button>
              </div>
            </div>

            <div 
              ref={teleprompterContainerRef}
              className="max-h-[290px] overflow-y-auto pr-2 space-y-4 scroll-smooth focus:outline-none scrollbar-thin scrollbar-thumb-white/5"
              style={{ contentVisibility: "auto" }}
            >
              {script.scenes.map((scene, index) => {
                const isActive = index === activeSceneIndex;
                return (
                  <div
                    key={scene.sceneNumber}
                    id={`prompter-line-${index}`}
                    onClick={() => {
                      const range = sceneTimeRanges[index];
                      setCurrentTime(range.start);
                      lastSpokenSceneRef.current = -1;
                    }}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer teleprompter-line ${
                      isActive
                        ? "bg-[#18181C] border-[#6366F1] text-white shadow-lg ring-1 ring-[#6366F1]/30 shadow-[#6366F1]/5"
                        : "border-white/5 bg-[#0D0D0F]/45 text-gray-400 hover:bg-[#18181C]/50 hover:border-white/10 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-[9px] font-mono font-bold uppercase tracking-wider rounded-full px-2.5 py-0.5 ${
                        isActive ? "bg-[#6366F1] text-white" : "bg-[#1A1A1E] text-gray-400 border border-white/5"
                      }`}>
                        Scene {scene.sceneNumber} • {scene.timestamp}
                      </span>
                      {isActive && (
                        <span className="text-[10px] text-[#818CF8] flex items-center gap-1 font-bold tracking-wider uppercase animate-pulse">
                          ● Reading Now
                        </span>
                      )}
                    </div>
                    <p className={`text-base font-medium leading-relaxed tracking-wide ${isActive ? "text-white" : "text-gray-400"}`}>
                      {scene.audioScript}
                    </p>
                  </div>
                );
              })}
            </div>
            
            {/* Visual Progress Bar tracker */}
            <div className="mt-5 pt-4 border-t border-white/5 flex items-center gap-4">
              <span className="text-[9px] text-gray-500 font-bold tracking-wider font-mono">STUDIO TIMELINE:</span>
              <div className="flex-1 h-3 rounded-full bg-[#0A0A0C] border border-white/5 relative overflow-hidden">
                <div 
                  style={{ width: `${(currentTime / script.estimatedReadingTime) * 100}%` }}
                  className="h-full bg-gradient-to-r from-[#6366F1] to-[#A855F7] transition-all"
                />
              </div>
            </div>
          </div>

          {/* AI-POWERED CUSTOM SCRIPT GENERATOR BOX */}
          <div className="bg-[#121214] border border-white/5 rounded-3xl overflow-hidden shadow-xl">
            <button
              onClick={() => setShowConfig(!showConfig)}
              className="w-full text-left p-5 hover:bg-white/5 transition flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-2xl bg-[#6366F1]/10 text-[#818CF8]">
                  <Wand2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white text-glow">AI Promo Script Lab (Gemini-Powered)</h3>
                  <p className="text-[11px] text-gray-400">Generate a custom script tailored for your audience</p>
                </div>
              </div>
              <div className="bg-[#0D0D0F] text-[10px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-white/5 text-gray-400">
                {showConfig ? "Collapse Panel" : "Configure Form"}
              </div>
            </button>

            <AnimatePresence>
              {showConfig && (
                <motion.form 
                  onSubmit={handleGenerateScript}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="border-t border-white/5 p-5 flex flex-col gap-4 overflow-hidden bg-[#0D0D0F]/40"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Host presenter name */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-gray-400 uppercase font-mono tracking-wider">Host Presenter Name</label>
                      <input 
                        type="text" 
                        value={config.customHostName} 
                        onChange={(e) => setConfig({ ...config, customHostName: e.target.value })}
                        className="bg-[#0A0A0C] border border-white/5 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1]" 
                        placeholder="e.g. Aritra Mitra"
                      />
                    </div>

                    {/* Target Audience */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-gray-400 uppercase font-mono tracking-wider">Target Audience</label>
                      <input 
                        type="text" 
                        value={config.audience} 
                        onChange={(e) => setConfig({ ...config, audience: e.target.value })}
                        className="bg-[#0A0A0C] border border-white/5 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1]" 
                        placeholder="e.g. Ambitious Beginners, Freelancers, Creators"
                      />
                    </div>

                    {/* Pitch Tone */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-gray-400 uppercase font-mono tracking-wider">Tone of Presentation</label>
                      <select 
                        value={config.tone} 
                        onChange={(e) => setConfig({ ...config, tone: e.target.value })}
                        className="bg-[#0A0A0C] border border-white/5 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-[#6366F1] cursor-pointer"
                      >
                        <option value="Energetic & Motivating">Energetic & Motivating</option>
                        <option value="Professional & Tech-savvy">Professional & Tech-savvy</option>
                        <option value="Fun & Storytelling-driven">Fun & Storytelling-driven</option>
                        <option value="Cinematic & Atmospheric">Cinematic & Dramatic</option>
                      </select>
                    </div>

                    {/* Expected Duration */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-gray-400 uppercase font-mono tracking-wider">Expected Duration</label>
                      <select 
                        value={config.duration} 
                        onChange={(e) => setConfig({ ...config, duration: e.target.value })}
                        className="bg-[#0A0A0C] border border-white/5 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-[#6366F1] cursor-pointer"
                      >
                        <option value="30 seconds">30 seconds (Short/Fast Pitch)</option>
                        <option value="60 seconds">60 seconds (Standard Explainer)</option>
                        <option value="90 seconds">90 seconds (In-depth Pitch)</option>
                      </select>
                    </div>

                    {/* Core Path focus */}
                    <div className="flex flex-col gap-1.5 md:col-span-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase font-mono tracking-wider">Primary Paths Featured</label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {["All Paths", "AI & Prompting", "Digital Marketing", "Content Creation"].map((pathOpt) => (
                          <button
                            key={pathOpt}
                            type="button"
                            onClick={() => setConfig({ ...config, focusPath: pathOpt })}
                            className={`py-2 px-2.5 rounded-xl text-[11px] border transition font-bold ${
                              config.focusPath === pathOpt 
                                ? "bg-[#3335A0] border-[#6366F1] text-white shadow" 
                                : "bg-[#0A0A0C] border-white/5 text-gray-400 hover:text-white"
                            }`}
                          >
                            {pathOpt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Keywords */}
                    <div className="flex flex-col gap-1.5 md:col-span-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase font-mono tracking-wider">Additional Keywords to include</label>
                      <input 
                        type="text" 
                        value={config.keywords} 
                        onChange={(e) => setConfig({ ...config, keywords: e.target.value })}
                        className="bg-[#0A0A0C] border border-white/5 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1]" 
                        placeholder="e.g. passive income, portfolio, 10x developer, financial success"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isGenerating}
                    className="w-full mt-2 bg-gradient-to-r from-[#6366F1] to-[#A855F7] hover:opacity-95 text-white text-xs font-bold py-2.5 px-4 rounded-full shadow-md transition disabled:opacity-50 flex items-center justify-center gap-1.5"
                  >
                    {isGenerating ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Generating custom script...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Generate with Gemini 3.5 AI</span>
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
            
            {/* Status Messages */}
            {genSuccessMessage && (
              <div className="bg-[#0A0A0C] px-5 py-3 text-[11px] leading-relaxed border-t border-white/5 text-[#10B981] flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] flex-shrink-0" />
                <span className="font-medium">{genSuccessMessage}</span>
              </div>
            )}
          </div>

          {/* Active Preset Metadata Box */}
          <div className="bg-gradient-to-br from-[#121214] to-[#0D0D0F] border border-white/5 rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 relative overflow-hidden shadow-xl">
            <div className="flex items-start gap-3.5 relative z-10">
              <img 
                src={hostAvatar} 
                alt="Aritra Avatar" 
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-2xl object-cover shadow border border-white/10" 
              />
              <div>
                <h4 className="text-[9px] font-bold text-gray-500 uppercase tracking-[0.2em] font-mono mb-0.5">PROMOTER BLUEPRINT</h4>
                <h5 className="font-bold text-base text-white">Aritra Mitra (Creator & Presenter)</h5>
                <p className="text-[11px] text-gray-400 leading-relaxed max-w-sm mt-0.5">
                  Modeling your animated avatar dynamically. Let Brainify's visual guides power high-retention video explainers.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 self-start sm:self-center text-[9px] font-bold text-gray-400 font-mono bg-black/45 px-3 py-1.5 rounded-full border border-white/5 relative z-10 uppercase tracking-widest">
              <Shield className="w-3.5 h-3.5 text-[#818CF8]" />
              <span>Full compliance & ready</span>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#6366F1]/5 to-transparent pointer-events-none" />
          </div>
        </section>

        {/* RIGHT COLUMN: Brainify Course Playgrounds (5 cols) */}
        <section className="lg:col-span-5 flex flex-col gap-8" id="playground">
          
          {/* Module Title card */}
          <div className="bg-[#121214] border border-white/5 rounded-3xl p-6 shadow-xl relative overflow-hidden">
            <div className="flex items-center gap-2 text-[#A855F7] mb-1.5 relative z-10">
              <BookOpen className="w-4 h-4" />
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] font-mono">Brainify Sandbox</span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight relative z-10">Interactive Path Playgrounds</h2>
            <p className="text-xs text-gray-400 mt-1.5 leading-relaxed relative z-10">
              Explore hands-on mini tools to experience exactly what students master inside Brainify's AI, Digital Marketing, and Content tracks.
            </p>

            {/* Sandbox switcher tabs */}
            <div className="grid grid-cols-3 gap-1.5 mt-5 bg-[#0D0D0F] p-1.5 rounded-2xl border border-white/5 relative z-10">
              <button
                onClick={() => setActivePlayground("ai")}
                className={`py-2 px-1 rounded-xl text-xs font-bold transition flex flex-col items-center gap-1.5 cursor-pointer ${
                  activePlayground === "ai" 
                    ? "bg-[#6366F1]/15 text-[#818CF8] border border-[#6366F1]/20" 
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Cpu className="w-4 h-4" />
                <span>AI Path</span>
              </button>

              <button
                onClick={() => setActivePlayground("marketing")}
                className={`py-2 px-1 rounded-xl text-xs font-bold transition flex flex-col items-center gap-1.5 cursor-pointer ${
                  activePlayground === "marketing" 
                    ? "bg-[#10B981]/15 text-[#34D399] border border-[#10B981]/20" 
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <TrendingUp className="w-4 h-4" />
                <span>Marketing</span>
              </button>

              <button
                onClick={() => setActivePlayground("content")}
                className={`py-2 px-1 rounded-xl text-xs font-bold transition flex flex-col items-center gap-1.5 cursor-pointer ${
                  activePlayground === "content" 
                    ? "bg-[#EC4899]/15 text-[#F472B6] border border-[#EC4899]/20" 
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Video className="w-4 h-4" />
                <span>Content</span>
              </button>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#A855F7]/5 to-transparent pointer-events-none" />
          </div>

          {/* PLAYGROUND RENDER PANEL */}
          <div className="bg-[#121214] border border-white/5 rounded-3xl p-6 shadow-xl min-h-[460px] flex flex-col justify-between">
            
            <AnimatePresence mode="wait">
              {activePlayground === "ai" && (
                <motion.div
                  key="ai-sandbox"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-[#818CF8]">
                      <Cpu className="w-4 h-4" />
                      <span className="text-[9px] font-bold font-mono uppercase tracking-[0.2em]">Module 1: Prompt & Agent Sandbox</span>
                    </div>
                    <h3 className="font-bold text-white text-base">Prompt Workflow Optimizer</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Brainify teaches you how to design dynamic, bulletproof prompt frameworks. Swap standard text input for hyper-optimized output presets below:
                    </p>

                    {/* Pre-configured styles */}
                    <div className="grid grid-cols-3 gap-2 pt-2">
                      {[
                        { id: "saas_hook", label: "SaaS Hook" },
                        { id: "meta_description", label: "SEO Meta" },
                        { id: "direct_scene", label: "Scene Visual" }
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => {
                            setSelectedPromptType(item.id);
                            if (item.id === "saas_hook") {
                              setPromptInput("A smart digital calendar for busy remote developers");
                            } else if (item.id === "meta_description") {
                              setPromptInput("Sleek lightweight leather boots built for snow hiking");
                            } else {
                              setPromptInput("Widescreen shot of a sleek developer workspace with warm lighting");
                            }
                          }}
                          className={`py-2 px-2.5 rounded-full text-xs font-bold border transition-all ${
                            selectedPromptType === item.id
                              ? "bg-[#6366F1] text-white border-[#6366F1]"
                              : "bg-[#0D0D0F] border-white/5 text-gray-400 hover:text-white"
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>

                    {/* Simple text input */}
                    <div className="flex flex-col gap-1.5 pt-2">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider font-mono">Product / Scene Topic Idea</label>
                      <input
                        type="text"
                        value={promptInput}
                        onChange={(e) => setPromptInput(e.target.value)}
                        className="bg-[#0A0A0C] border border-white/5 rounded-xl py-2 px-3.5 text-xs text-white focus:outline-none focus:border-[#6366F1] w-full"
                      />
                    </div>

                    {/* Trigger processing */}
                    <button
                      onClick={handleTestPrompt}
                      disabled={isGeneratingPrompt}
                      className="w-full bg-white/5 hover:bg-white/10 border border-white/5 text-slate-200 py-2.5 px-4 rounded-full text-xs font-bold transition flex items-center justify-center gap-1.5"
                    >
                      {isGeneratingPrompt ? (
                        <>
                          <span className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                          <span>AI Engine Processing...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5 text-[#818CF8]" />
                          <span>Run Optimized Prompt Sequence</span>
                        </>
                      )}
                    </button>

                    {/* Code sandbox output container */}
                    {promptOutput && (
                      <div className="bg-[#0A0A0C] p-4 rounded-2xl border border-white/5 font-mono text-[11px] leading-relaxed text-gray-300 whitespace-pre-wrap mt-3 shadow-inner max-h-[160px] overflow-y-auto">
                        {promptOutput}
                      </div>
                    )}
                  </div>

                  <div className="bg-[#6366F1]/5 p-4 rounded-2xl border border-[#6366F1]/10 mt-auto">
                    <span className="text-[10px] text-[#818CF8] font-bold uppercase tracking-wider block mb-1">What you learn:</span>
                    <p className="text-[11px] text-gray-400 leading-relaxed">
                      You will master complex prompt chains, autonomous agent state systems, and build tools using top generative visual APIs.
                    </p>
                  </div>
                </motion.div>
              )}

              {activePlayground === "marketing" && (
                <motion.div
                  key="marketing-sandbox"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-[#34D399]">
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-[9px] font-bold font-mono uppercase tracking-[0.2em]">Module 2: Direct Marketing Simulator</span>
                    </div>
                    <h3 className="font-bold text-white text-base">Funnel Conversion Calculator</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Traffic is vanity, conversion is sanity. Play with our slider to see exactly how SEO optimizations convert traffic values:
                    </p>

                    <div className="space-y-4 pt-3">
                      {/* Metric 1: Monthly Traffic */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-[11px] font-mono">
                          <span className="text-gray-400 uppercase font-bold tracking-wider">1. Monthly Visitors:</span>
                          <span className="text-white font-bold">{funnelTraffic.toLocaleString()} clicks</span>
                        </div>
                        <input
                          type="range"
                          min="1000"
                          max="100000"
                          step="1000"
                          value={funnelTraffic}
                          onChange={(e) => setFunnelTraffic(Number(e.target.value))}
                          className="w-full accent-[#10B981] h-1.5 rounded-full bg-[#0A0A0C]"
                        />
                      </div>

                      {/* Metric 2: Click to Lead Rate */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-[11px] font-mono">
                          <span className="text-gray-400 uppercase font-bold tracking-wider">2. Conversion Action Rate:</span>
                          <span className="text-[#34D399] font-bold">{funnelClickRate}%</span>
                        </div>
                        <input
                          type="range"
                          min="0.5"
                          max="15"
                          step="0.1"
                          value={funnelClickRate}
                          onChange={(e) => setFunnelClickRate(Number(e.target.value))}
                          className="w-full accent-[#10B981] h-1.5 rounded-full bg-[#0A0A0C]"
                        />
                      </div>

                      {/* Metric 3: Product Pricing */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-[11px] font-mono">
                          <span className="text-gray-400 uppercase font-bold tracking-wider">3. Product Price Point:</span>
                          <span className="text-white font-bold">${funnelCoursePrice}</span>
                        </div>
                        <input
                          type="range"
                          min="19"
                          max="999"
                          step="10"
                          value={funnelCoursePrice}
                          onChange={(e) => setFunnelCoursePrice(Number(e.target.value))}
                          className="w-full accent-[#10B981] h-1.5 rounded-full bg-[#0A0A0C]"
                        />
                      </div>
                    </div>

                    {/* Result outputs */}
                    <div className="bg-[#0D0D0F] p-4 rounded-2xl border border-white/5 grid grid-cols-3 gap-2 mt-4 text-center">
                      <div className="space-y-1">
                        <span className="text-[9px] font-bold font-mono text-gray-500 uppercase tracking-wider">Conversions</span>
                        <div className="text-sm font-bold text-gray-400">{marketingRevenueResult.clicks}</div>
                      </div>
                      <div className="space-y-1 border-x border-white/5">
                        <span className="text-[9px] font-bold font-mono text-gray-500 uppercase tracking-wider">Purchases</span>
                        <div className="text-sm font-bold text-[#10B981]">{marketingRevenueResult.purchases}</div>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[9px] font-bold font-mono text-gray-500 uppercase tracking-wider">Revenue Value</span>
                        <div className="text-sm font-extrabold text-white text-glow">${marketingRevenueResult.revenue.toLocaleString()}</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#10B981]/5 p-4 rounded-2xl border border-[#10B981]/10 mt-auto text-xs text-slate-400">
                    <span className="text-[10px] text-[#34D399] font-bold uppercase tracking-wider block mb-1">Marketing Core:</span>
                    <p className="text-[11px] text-gray-400 leading-relaxed">
                      Brainify digital marketing curriculum trains you to scale organic SEO platforms, master funnel logic, and build highly optimized ad copy sequences.
                    </p>
                  </div>
                </motion.div>
              )}

              {activePlayground === "content" && (
                <motion.div
                  key="content-sandbox"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-[#F472B6]">
                      <Video className="w-4 h-4" />
                      <span className="text-[9px] font-bold font-mono uppercase tracking-[0.2em]">Module 3: Video Hooks Architect</span>
                    </div>
                    <h3 className="font-bold text-white text-base">Viral Hook Generator</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Visual content relies entirely on the first 3 seconds. Select your target theme niche and type a keyword topic to watch our high-impact patterns build:
                    </p>

                    {/* Niche choices */}
                    <div className="flex gap-2 pt-2 scrollbar-none overflow-x-auto pb-1">
                      {[
                        { id: "self_improvement", label: "Self Growth" },
                        { id: "ai", label: "Artificial Intel" },
                        { id: "marketing", label: "Business/Growth" }
                      ].map((niche) => (
                        <button
                          key={niche.id}
                          onClick={() => setSelectedNiche(niche.id)}
                          className={`py-1.5 px-3.5 rounded-full text-xs font-bold border whitespace-nowrap transition cursor-pointer ${
                            selectedNiche === niche.id
                              ? "bg-[#EC4899]/15 text-[#F472B6] border-[#EC4899]/35"
                              : "bg-[#0D0D0F] border-white/5 text-gray-400 hover:text-white"
                          }`}
                        >
                          {niche.label}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-col gap-1.5 pt-1">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider font-mono">Custom Topic Text</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={customTopic}
                          onChange={(e) => setCustomTopic(e.target.value)}
                          className="bg-[#0A0A0C] border border-white/5 rounded-xl py-2 px-3.5 text-xs text-white focus:outline-none focus:border-[#6366F1] flex-1"
                          placeholder="e.g. learning video editing"
                        />
                        <button
                          onClick={handleGenerateViralHooks}
                          className="bg-[#EC4899] hover:bg-[#D63D85] text-white font-bold text-xs px-4 rounded-full transition cursor-pointer"
                        >
                          Adapt Hook
                        </button>
                      </div>
                    </div>

                    {/* Generated Titles list */}
                    <div className="space-y-2 pt-2">
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider font-mono">Generated High-Retention Headlines</span>
                      {generatedHooks.map((hook, idx) => (
                        <div key={idx} className="bg-[#0D0D0F] p-3 rounded-2xl border border-white/5 flex items-start gap-3 text-xs">
                          <span className="bg-[#EC4899]/10 text-[#F472B6] font-bold rounded-full h-6 w-6 flex items-center justify-center font-mono text-[10px] flex-shrink-0">
                            {idx + 1}
                          </span>
                          <p className="text-gray-200 font-medium leading-relaxed">{hook}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-[#EC4899]/5 p-4 rounded-2xl border border-[#EC4899]/10 mt-auto text-xs text-slate-400">
                    <span className="text-[10px] text-[#F472B6] font-bold uppercase tracking-wider block mb-1">Content Mastery:</span>
                    <p className="text-[11px] text-gray-400 leading-relaxed">
                      Brainify content curriculum trains you to write high-retention scripts, film with smartphones, and master TikTok, Reels, & Shorts formats.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick checkout card links */}
            <div className="mt-5 pt-4 border-t border-white/5 flex justify-between items-center text-xs">
              <span className="text-gray-450 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-[#818CF8]" />
                Want real-time lessons?
              </span>
              <a 
                href="#director-studio" 
                className="text-[#818CF8] font-bold hover:underline flex items-center gap-1"
              >
                Launch Director Script
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* FAQS & TESTIMONIAL PREVIEW */}
          <div className="bg-[#121214] border border-white/5 rounded-3xl p-6 shadow-xl">
            <h3 className="font-bold text-white text-base mb-4 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#818CF8]" />
              Frequently Asked Questions
            </h3>
            
            <div className="space-y-4">
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">What makes Brainify different?</h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Brainify unites AI technology, performance marketing, and creative production into a single cohesive training sequence. Instead of separate isolated courses, students master how they integrate to launch profitable digital businesses.
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Who is the host featured in this platform?</h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Aritra Mitra is our professional lead promoter and instructor who conducts step-by-step interactive webinars, helping ambitious digital builders level up.
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/5 bg-[#070708] text-gray-500 text-xs py-10 mt-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            <h4 className="font-bold text-sm text-gray-300 tracking-widest font-mono uppercase">Brainify Educational Studio</h4>
            <p className="text-xs text-gray-550 mt-1.5 leading-relaxed">
              Leading the internet economy with comprehensive paths on Artificial Intelligence, Digital Marketing, and high-retention Video Content Creation.
            </p>
          </div>
          <div className="flex flex-col sm:items-end gap-1 text-gray-500">
            <div className="text-[10px] font-mono tracking-widest uppercase">
              STUDIO PORTAL VERSION 4.1.0 // STANDALONE READY
            </div>
            <div className="text-[10px]">
              &copy; {new Date().getFullYear()} Brainify Inc. Created in partnership with Aritra Mitra. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

