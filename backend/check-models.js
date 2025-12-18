import { GoogleGenerativeAI } from "@google/generative-ai";

// Using your provided key
const API_KEY = "AIzaSyCUbpE1tXwQLNU44wFltVhE3FycmG2eNvg";
const genAI = new GoogleGenerativeAI(API_KEY);

async function listSupportedModels() {
  console.log("🔍 Fetching your permitted models...");
  try {
    // We use a manual fetch because it's the most reliable way to see the raw API list
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`);
    const data = await response.json();

    if (data.error) {
      console.error("❌ API Error:", data.error.message);
      return;
    }

    console.log("\n✅ YOUR KEY SUPPORTS THESE MODELS:");
    const models = data.models
      .filter(m => m.supportedGenerationMethods.includes("generateContent"))
      .map(m => m.name.replace("models/", ""));

    models.forEach(name => console.log(`- ${name}`));
    
    console.log("\n💡 ACTION: Copy one of these names and put it in your .env or server.js");
  } catch (err) {
    console.error("❌ Failed to connect:", err.message);
  }
}

listSupportedModels();