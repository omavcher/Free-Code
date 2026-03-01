import fs from "fs";
import fetch from "node-fetch";
import dotenv from "dotenv";

// ─────────────────────────────────────────────
//  Load environment variables from .env file
// ─────────────────────────────────────────────
dotenv.config();

const API_KEY = process.env.SERVAM_AI;

if (!API_KEY) {
  console.error("❌ Error: SERVAM_AI key not found in .env file!");
  console.error("   Rename .env.example → .env and add your API key.");
  process.exit(1);
}

// ─────────────────────────────────────────────
//  Configuration — change these as you like
// ─────────────────────────────────────────────
const CONFIG = {
  text: "Hello! This is a streaming text-to-speech example using Sarvam AI.",
  target_language_code: "hi-IN",   // Language: hi-IN, en-IN, ta-IN, etc.
  speaker: "shubh",                // Voice: anushka, shubh, meera, etc.
  model: "bulbul:v3",              // Model version
  pace: 1.1,                       // Speed: 0.5 (slow) → 2.0 (fast)
  speech_sample_rate: 22050,       // Audio quality
  output_audio_codec: "mp3",       // Output format: mp3 | wav
  enable_preprocessing: true,      // Clean up text before TTS
  outputFile: "output.mp3",        // Local file to save audio
};

const API_URL = "https://api.sarvam.ai/text-to-speech/stream";

// ─────────────────────────────────────────────
//  Main — Stream TTS and Save to File
// ─────────────────────────────────────────────
(async () => {
  console.log("🚀 Sending Text-to-Speech request to Sarvam AI...");
  console.log(`   Text     : "${CONFIG.text}"`);
  console.log(`   Language : ${CONFIG.target_language_code}`);
  console.log(`   Speaker  : ${CONFIG.speaker}`);
  console.log(`   Output   : ${CONFIG.outputFile}`);
  console.log("");

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "api-subscription-key": API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text: CONFIG.text,
      target_language_code: CONFIG.target_language_code,
      speaker: CONFIG.speaker,
      model: CONFIG.model,
      pace: CONFIG.pace,
      speech_sample_rate: CONFIG.speech_sample_rate,
      output_audio_codec: CONFIG.output_audio_codec,
      enable_preprocessing: CONFIG.enable_preprocessing,
    }),
  });

  // Handle API errors
  if (!response.ok) {
    const errorText = await response.text();
    console.error(`❌ API Error [${response.status}]: ${errorText}`);
    process.exit(1);
  }

  // ── Stream audio chunks directly into a file ──
  const fileStream = fs.createWriteStream(CONFIG.outputFile);
  const reader = response.body;

  let totalBytes = 0;

  // Pipe the response stream into the file
  await new Promise((resolve, reject) => {
    reader.on("data", (chunk) => {
      totalBytes += chunk.length;
      process.stdout.write(`\r   Streaming... ${(totalBytes / 1024).toFixed(1)} KB received`);
      fileStream.write(chunk);
    });

    reader.on("end", () => {
      fileStream.end();
      resolve();
    });

    reader.on("error", (err) => {
      fileStream.destroy();
      reject(err);
    });
  });

  console.log(`\n✅ Audio saved successfully → ${CONFIG.outputFile} (${(totalBytes / 1024).toFixed(1)} KB)`);
  console.log("   💡 Open output.mp3 in any media player to listen!");

})().catch((err) => {
  console.error("❌ Unexpected Error:", err.message);
  process.exit(1);
});
