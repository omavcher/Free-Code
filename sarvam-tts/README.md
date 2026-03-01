# 🔊 Sarvam AI — Streaming Text-to-Speech (TTS)

Convert any text to natural-sounding speech using **Sarvam AI's `bulbul:v3` model** and save it as an `.mp3` file on your local machine. Supports **Hindi, Tamil, Telugu, English** and more Indian languages.

---

## 📁 Project Structure

```
sarvam-tts/
├── sarvam.js       ← Main script (stream TTS → save as MP3)
├── .env.example    ← Rename to .env and add your API key
├── package.json
└── .gitignore
```

---

## ⚡ Quick Start

### 1. Clone this repo
```bash
git clone https://github.com/omavcher/Free-Code.git
cd Free-Code/sarvam-tts
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up your API key
```bash
cp .env.example .env
```
Open `.env` and paste your Sarvam AI key:
```
SERVAM_AI=your_sarvam_api_key_here
```
> 🔑 Get your free API key at [sarvam.ai](https://sarvam.ai)

### 4. Run the script
```bash
npm start
# or
node sarvam.js
```
The audio will be saved as **`output.mp3`** — open it in any media player!

---

## ⚙️ Configuration

Edit the `CONFIG` object at the top of `sarvam.js`:

```js
const CONFIG = {
  text: "Hello! This is a streaming text-to-speech example.", // ← Your text
  target_language_code: "hi-IN",  // Language code (see table below)
  speaker: "shubh",               // Voice name
  model: "bulbul:v3",             // Model version
  pace: 1.1,                      // Speed: 0.5 (slow) → 2.0 (fast)
  speech_sample_rate: 22050,      // Audio quality (Hz)
  output_audio_codec: "mp3",      // "mp3" or "wav"
  enable_preprocessing: true,     // Auto-clean text before TTS
  outputFile: "output.mp3",       // Output file name
};
```

---

## 🌐 Supported Languages

| Language | Code |
|----------|------|
| Hindi | `hi-IN` |
| English (India) | `en-IN` |
| Tamil | `ta-IN` |
| Telugu | `te-IN` |
| Kannada | `kn-IN` |
| Malayalam | `ml-IN` |
| Bengali | `bn-IN` |
| Marathi | `mr-IN` |
| Gujarati | `gu-IN` |
| Punjabi | `pa-IN` |

---

## 🎙️ Available Speakers

| Speaker | Style |
|---------|-------|
| `shubh` | Male, clear |
| `anushka` | Female, soft |
| `meera` | Female, energetic |
| `arjun` | Male, deep |

---

## 📦 Dependencies

| Package | Purpose |
|--------|---------|
| `node-fetch` | HTTP requests & response streaming |
| `dotenv` | Load API key from `.env` |

---

## 🔍 How It Works

1. Reads your `SERVAM_AI` API key from `.env`
2. Sends a POST request to `https://api.sarvam.ai/text-to-speech/stream`
3. **Streams** the audio response in real-time (no waiting for the full file)
4. Writes each audio chunk directly to `output.mp3` as it arrives
5. Logs progress with bytes received

---

## 🧠 Model Used

**`bulbul:v3`** by [Sarvam AI](https://sarvam.ai)  
- Optimized for Indian languages  
- Low-latency streaming support  
- Natural prosody and intonation  

---

## 📄 License

MIT — free to use, modify, and share.
