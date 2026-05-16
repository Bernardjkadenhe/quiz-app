import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Gemini AI Setup
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

const SYSTEM_INSTRUCTION = "You are AfriBot, an AI assistant for the AfriQuest application. You are an expert on African geography, history, culture, politics, and the world. Your goal is to help users learn more about Africa in an engaging, informative, and respectful way. Keep responses concise but enlightening.";

// API Routes
app.post("/api/generate-quiz", async (req, res) => {
    try {
        const { category, difficulty } = req.body;
        
        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({ error: "Gemini API key not configured" });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: `Generate a quiz with exactly 10 very ${difficulty} questions about the category: ${category} in the context of Africa and its global impact.`,
            config: {
                systemInstruction: "You are an expert Africanist quiz master. Provide high-level, academic, and complex questions.",
                responseMimeType: "application/json",
                responseSchema: {
                    type: "OBJECT",
                    properties: {
                        title: { type: "STRING" },
                        description: { type: "STRING" },
                        questions: {
                            type: "ARRAY",
                            items: {
                                type: "OBJECT",
                                properties: {
                                    question: { type: "STRING" },
                                    options: {
                                        type: "ARRAY",
                                        items: { type: "STRING" },
                                        minItems: 4,
                                        maxItems: 4
                                    },
                                    correctIndex: { type: "INTEGER" },
                                    explanation: { type: "STRING" }
                                },
                                required: ["question", "options", "correctIndex", "explanation"]
                            },
                            minItems: 10,
                            maxItems: 10
                        }
                    },
                    required: ["title", "description", "questions"]
                }
            }
        });

        const quizData = JSON.parse(response.text);
        res.json(quizData);
    } catch (error: any) {
        console.error("Quiz Gen Error:", error);
        res.status(500).json({ error: error.message || "Failed to generate quiz" });
    }
});

app.post("/api/chat", async (req, res) => {
    try {
        const { message, history } = req.body;
        
        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({ error: "Gemini API key not configured" });
        }

        const contents = Array.isArray(history) ? [...history] : [];
        contents.push({ role: "user", parts: [{ text: message }] });
        
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents,
            config: {
                systemInstruction: SYSTEM_INSTRUCTION,
            }
        });

        res.json({ message: response.text });
    } catch (error: any) {
        console.error("Gemini Error:", error);
        res.status(500).json({ error: error.message || "Failed to get AI response" });
    }
});

// Vite Middleware for Dev / Static Files for Prod
async function startServer() {
    if (process.env.NODE_ENV !== "production") {
        const vite = await createViteServer({
            server: { middlewareMode: true },
            appType: "spa",
        });
        app.use(vite.middlewares);
    } else {
        const distPath = path.join(process.cwd(), 'dist');
        app.use(express.static(distPath));
        app.get('*', (req, res) => {
            res.sendFile(path.join(distPath, 'index.html'));
        });
    }

    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
}

startServer();
