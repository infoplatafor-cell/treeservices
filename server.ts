import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Increase payload limits to handle tree leaf snapshot uploads
app.use(express.json({ limit: "15mb" }));
app.use(express.urlencoded({ extended: true, limit: "15mb" }));

// Initialize Google GenAI client (server-side only)
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.warn("WARNING: GEMINI_API_KEY is not defined in process.env. The AI diagnostic tools might fail.");
}

const ai = new GoogleGenAI({
  apiKey: apiKey || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// API endpoint for TreeDoctor AI Diagnostics
app.post("/api/diagnose", async (req, res) => {
  try {
    const { species, description, imageBase64, imageMime } = req.body;

    if (!description) {
      return res.status(400).json({ error: "Please describe the tree's symptoms or observations." });
    }

    let prompt = `Act as a certified arborist and world-class forest phytosanitary expert.
Analyze the following tree query:
- Declared or suspected species: ${species || "Not specified / Unknown"}
- Symptoms and description of the problem: ${description}

Please provide a professional and rigorous diagnosis structured in Markdown with the following sections in English:
1. **Identification and Status Analysis**: What seems to be affecting the tree (pests, fungi, rot, water stress, wilt, etc.) and whether the species matches the description or photo.
2. **Urgency Level (Low / Medium / High / Critical)**: Justify the risk level based on potential structural failures, falling branches in high-traffic areas, or pest spread.
3. **Recommended Treatment Plan**: Specific immediate steps and remedies the owner can take.
4. **Professional Arborist Evaluation**: Indicate whether immediate professional intervention is required (e.g., high-altitude corrective pruning via climbing, controlled crane removal if the structural core is compromised, or deep-root soil injections).

Please maintain a professional, expert, and reassuring yet precise tone regarding safety risks.`;

    const contents: any[] = [];

    // If a base64 image of the tree is provided, add it to contents
    if (imageBase64 && imageMime) {
      const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");
      contents.push({
        inlineData: {
          mimeType: imageMime,
          data: cleanBase64,
        },
      });
      prompt += "\nPlease carefully examine the attached photograph to identify visual signs of decay, borers, fungal spots, foliar necrosis, or structural defects.";
    }

    contents.push({ text: prompt });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
    });

    const diagnosisText = response.text || "Could not generate a diagnosis. Please try again.";
    res.json({ diagnosis: diagnosisText });
  } catch (error: any) {
    console.error("Error in /api/diagnose:", error);
    res.status(500).json({ error: "Error processing diagnosis: " + (error.message || error) });
  }
});

// Set up Vite Middleware for Development vs Static Assets for Production
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode with static assets...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

setupVite().catch((err) => {
  console.error("Failed to start Vite server:", err);
  process.exit(1);
});
