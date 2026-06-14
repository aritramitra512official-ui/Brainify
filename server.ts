import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const PORT = 3000;

// Lazily initialize Gemini AI client
let aiClient: GoogleGenAI | null = null;

function getAiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not configured. Please add it to your secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Sample fallback scripts to serve if Gemini is not configured, or for quick presets
const AUDIO_ACCENT_VOICES = {
  Kore: "Energetic English Male Voice",
  Puck: "Clear English Female Voice",
  Zephyr: "Modern Tech-savvy Male Voice"
};

const DEFAULT_PRESETS: Record<string, any> = {
  standard_60s: {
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
        timestamp: "0:40 - 0:50",
        visualCues: "A dynamic video editing timeline sweeps across the screen in 3D. Play heads slide across neat tracking tracks. Colorful footage bubbles emerge from a cinematic lens, showing smartphone setups and custom overlays.",
        audioScript: "And the secret sauce? High-impact storytelling. Our Content Creation path shows you how to design viral hooks, shoot premium smartphone footage, and edit like an industry professional in minutes.",
        textOverlay: "CONTENT CREATION: Storytelling Mastery"
      },
      {
        sceneNumber: 5,
        timestamp: "0:50 - 1:00",
        visualCues: "The scene fades back to Aritra on the balcony, extending an inviting, friendly hand. A prominent, elegant floating 3D action card with 'Register Now' glows with high-intensity cyan light. Subtle confetti floats downward.",
        audioScript: "Brainify is your all-in-one launchpad to dominate the new internet economy. No filler, pure value. Click the link, join Brainify today, and let's build your future together!",
        textOverlay: "Join Brainify Today | Start Learning"
      }
    ]
  },
  ai_focused_30s: {
    title: "Become an AI Specialist with Brainify",
    estimatedReadingTime: 30,
    scenes: [
      {
        sceneNumber: 1,
        timestamp: "0:00 - 0:08",
        visualCues: "3D animated Aritra points upwards to a floating, radiant brain icon surrounded by glowing blue circuit links. Text overlays: 'Master Gen AI'.",
        audioScript: "Want to master Generative AI but don't know where to start? Brainify is your ultimate premium developer and prompt engineering roadmap!",
        textOverlay: "Master Gen AI with Brainify"
      },
      {
        sceneNumber: 2,
        timestamp: "0:08 - 0:20",
        visualCues: "Hands-on UI preview: A sleek laptop showing real-time prompt engineering outputs and smart agent nodes connecting dynamically in 3D space.",
        audioScript: "Go from beginner to building your own AI-powered agents, streamlining business models, and automating complex tasks with top generative tools.",
        textOverlay: "Hands-on AI Agent Workflows"
      },
      {
        sceneNumber: 3,
        timestamp: "0:20 - 0:30",
        visualCues: "Aritra smiling on the deck with a bright halo of digital icons. A prominent neon-blue button floats: 'Join AI Academy'.",
        audioScript: "Stop watching from the sidelines. Click below, claim your spot, and level up your skills with Brainify's premium Artificial Intelligence path today!",
        textOverlay: "Join Brainify AI Path Today"
      }
    ]
  }
};

async function start() {
  const app = express();
  
  app.use(express.json());

  // API to get default presets
  app.get("/api/presets", (req, res) => {
    res.json(DEFAULT_PRESETS);
  });

  // API to generate script using Gemini AI
  app.post("/api/script/generate", async (req, res) => {
    const { 
      audience = "Beginners", 
      tone = "Energetic & Motivating", 
      duration = "60 seconds", 
      focusPath = "All", 
      keywords = "",
      customHostName = "Aritra" 
    } = req.body;

    try {
      // Lazy init checking env
      const ai = getAiClient();
      
      const prompt = `
        You are a stellar promotional video producer and script writer. Create a professional, highly engaging video ad or explainer script for "Brainify", which is an online educational platform covering AI development/Prompt Engineering, Digital Marketing, and high-impact Content Creation paths.
        
        Customize the script with these parameters:
        - Target Audience: ${audience}
        - Tone of Presentation: ${tone}
        - Target Video Duration: ${duration}
        - Primary Focal Path: ${focusPath} (Options: AI, Digital Marketing, Content Creation, or All)
        - Host/Presenter name reference: ${customHostName} (who is a friendly guy wearing stylish sunglasses in a scenic balcony environment promoting the app)
        - Additional Keywords to include if possible: ${keywords}

        The output MUST be valid JSON conforming strictly to the requested schema. Do not write markdown tags (like \`\`\`json) inside the JSON string itself.
        
        The expected JSON schema is:
        {
          "title": "A highly engaging title representing this custom pitch",
          "estimatedReadingTime": 60, // integer estimate in seconds (e.g. 30, 45, 60, 90)
          "scenes": [
            {
              "sceneNumber": 1,
              "timestamp": "0:00 - 0:10",
              "visualCues": "Clear description of what should be visually shown (e.g., character actions, 3D animated graphs, floating code, background motion graphic layers)",
              "audioScript": "The detailed words to be spoken by host ${customHostName}. Keep it highly readable and synchronized with the estimated time segment",
              "textOverlay": "Short powerful text or slogan to be shown as a caption overlay"
            }
          ]
        }

        Make sure the audio script fits the exact duration described. On average, standard dialogue speed is about 2.5 to 3 words per second.
        If duration is 30 seconds, total dialogue should be roughly 75-90 words.
        If duration is 60 seconds, total dialogue should be roughly 150-180 words.
        If duration is 90 seconds, total dialogue should be roughly 225-270 words.
        
        Include vivid visual scene directions that match the description of the guy (Aritra) with cool sunglasses pointing to interactive grids or modular 3D charts. Keep the branding elegant, aspirational, and extremely professional.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              estimatedReadingTime: { type: Type.INTEGER },
              scenes: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    sceneNumber: { type: Type.INTEGER },
                    timestamp: { type: Type.STRING },
                    visualCues: { type: Type.STRING },
                    audioScript: { type: Type.STRING },
                    textOverlay: { type: Type.STRING }
                  },
                  required: ["sceneNumber", "timestamp", "visualCues", "audioScript", "textOverlay"]
                }
              }
            },
            required: ["title", "estimatedReadingTime", "scenes"]
          }
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error("No response from Gemini API");
      }

      // Safe JSON output parse
      const parsedData = JSON.parse(text);
      res.json(parsedData);

    } catch (error: any) {
      console.error("Gemini Generation Error:", error.message || error);
      
      // Determine what fallback key to use
      const fallbackPresetKey = duration.includes("30") ? "ai_focused_30s" : "standard_60s";
      let fallbackPreset = JSON.parse(JSON.stringify(DEFAULT_PRESETS[fallbackPresetKey]));
      
      // Personalize the fallback preset a tiny bit to make the experience smooth in case the key is missing or failed
      fallbackPreset.title = `[PRESET] ${fallbackPreset.title} (AI Offline Mode)`;
      fallbackPreset.scenes = fallbackPreset.scenes.map((scene: any) => {
        if (customHostName && customHostName !== "Aritra") {
          scene.audioScript = scene.audioScript.replace(/Aritra/g, customHostName).replace(/Hey everyone!/g, `Hey, it's ${customHostName}!`);
        }
        return scene;
      });

      res.status(200).json({
        ...fallbackPreset,
        isDemoFallback: true,
        fallbackReason: error.message || "An unexpected error occurred. Loaded offline preset script."
      });
    }
  });

  // Serve static assets in production, hook up Vite in dev
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Brainify server launched on running http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
});
