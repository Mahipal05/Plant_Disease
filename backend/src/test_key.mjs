import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const API_KEY = process.env. AIzaSyCUbpE1tXwQLNU44wFltVhE3FycmG2eNvg

async function testKey() {
  if (!API_KEY) {
    console.log(" API KEY NOT LOADED");
    return;
  }

  try {
    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const result = await model.generateContent("Hello");
    console.log(" AI replied:", result.response.text());
  } catch (err) {
    console.error(" AI ERROR:", err);
  }
}

testKey();
