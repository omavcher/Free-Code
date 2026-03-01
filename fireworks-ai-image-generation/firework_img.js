import fs from "fs";
import fetch from "node-fetch";
import dotenv from "dotenv";

// ─────────────────────────────────────────────
//  Load environment variables from .env file
// ─────────────────────────────────────────────
dotenv.config();

const API_KEY = process.env.FIREWORKAI;

if (!API_KEY) {
  console.error("❌ Error: FIREWORKAI key not found in .env file!");
  console.error("   Rename .env.example → .env and add your API key.");
  process.exit(1);
}

// ─────────────────────────────────────────────
//  Configuration — change these as you like
// ─────────────────────────────────────────────
const CONFIG = {
  prompt: "A beautiful sunset over the ocean",   // Your image prompt
  width: 1024,                                    // Image width  (px)
  height: 1024,                                   // Image height (px)
  seed: 0,                                        // 0 = random each time
  outputFile: "output.jpg",                       // File name to save
};

// ─────────────────────────────────────────────
//  Main — Generate & Save Image
// ─────────────────────────────────────────────
(async () => {
  console.log("🚀 Sending image generation request to Fireworks AI...");
  console.log(`   Prompt : "${CONFIG.prompt}"`);
  console.log(`   Size   : ${CONFIG.width}x${CONFIG.height}`);

  const response = await fetch(
    "https://api.fireworks.ai/inference/v1/image_generation/accounts/fireworks/models/stable-diffusion-xl-1024-v1-0",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "image/jpeg",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        prompt: CONFIG.prompt,
        width: CONFIG.width,
        height: CONFIG.height,
        seed: CONFIG.seed,
      }),
    }
  );

  // Handle API errors
  if (!response.ok) {
    const errorText = await response.text();
    console.error(`❌ API Error [${response.status}]: ${errorText}`);
    process.exit(1);
  }

  // Convert response to buffer and save to disk
  const buffer = await response.arrayBuffer();

  fs.writeFile(CONFIG.outputFile, Buffer.from(buffer), (err) => {
    if (err) {
      console.error("❌ Failed to save image:", err.message);
    } else {
      console.log(`✅ Image saved successfully → ${CONFIG.outputFile}`);
    }
  });

})().catch(console.error);
