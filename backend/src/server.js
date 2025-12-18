import express from "express";
import cors from "cors";
import multer from "multer";
import { GoogleGenerativeAI } from "@google/generative-ai";

const app = express();
const PORT = 4000;

const API_KEY = "AIzaSyDC43_UvpECNvIaFR785FX2Gh7Af9B-p0Y";
const genAI = new GoogleGenerativeAI(API_KEY);
const upload = multer({ storage: multer.memoryStorage() });

app.use(cors());
app.use(express.json());

// List of current active models to try in order
const MODELS_TO_TRY = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-3-flash-preview"];

app.get("/", (req, res) => {
  res.send(" Plant Doctor API is running! Use the React app to send images.");
});

async function analyzeWithFallback(fileData, mimeType) {
  let lastError = null;

  for (const modelName of MODELS_TO_TRY) {
    try {
      console.log(` Attempting analysis with: ${modelName}`);
      const model = genAI.getGenerativeModel({ model: modelName });
      
      // const prompt = "Identify this plant disease. Return JSON: {\"disease\": \"...\", \"problem\": \"...\", \"solution\": \"...\"}";
      
// Strict prompt to avoid special characters
    const prompt = "Identify the plant disease. Provide answer in PLAIN TEXT point-wise. " + 
                   "DO NOT use asterisks, stars, or extra commas. " +
                   "Return ONLY this JSON format: " + 
                   "{\"disease\": \"Name only\", \"problem\": \"Simple description\", \"solution\": \"Point 1 Point 2 Point 3\"}";

      const result = await model.generateContent([
        { text: prompt },
        { inlineData: { mimeType, data: fileData } }
      ]);

      const text = result.response.text();
      return JSON.parse(text.match(/\{[\s\S]*\}/)[0]);
    } catch (err) {
      console.error(` ${modelName} failed:`, err.message);
      lastError = err;
      // If it's a 404, we move to the next model in the list
      continue; 
    }
  }
  throw lastError;
}

app.post("/analyze-multipart", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ details: "No file." });
    
    const base64Data = req.file.buffer.toString("base64");
    const data = await analyzeWithFallback(base64Data, req.file.mimetype);
    
    res.json(data);
  } catch (err) {
    let message = err.message;
    if (message.includes("429")) message = "Quota full. Please wait 1 minute.";
    if (message.includes("404")) message = "Models are updating. Please try again in 5 minutes.";
    
    res.status(500).json({ details: message });
  }
});

app.listen(PORT, () => console.log(` Server on http://localhost:${PORT}`));

