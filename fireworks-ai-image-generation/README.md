# 🎨 Fireworks AI — Image Generation

Generate stunning AI images using **Fireworks AI Stable Diffusion XL** and save them directly to your local machine with a single Node.js script.

---

## 📁 Project Structure

```
fireworks-ai-image-generation/
├── firework_img.js     ← Main script (generate + save image)
├── .env.example        ← Rename to .env and add your API key
├── package.json
└── .gitignore
```

---

## ⚡ Quick Start

### 1. Clone this repo
```bash
git clone https://github.com/omavcher/Free-Code.git
cd Free-Code/fireworks-ai-image-generation
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up your API key
```bash
# Rename the example file
cp .env.example .env
```
Then open `.env` and paste your Fireworks AI key:
```
FIREWORKAI=your_api_key_here
```
> 🔑 Get your free API key at [fireworks.ai](https://fireworks.ai)

### 4. Run the script
```bash
npm start
# or
node firework_img.js
```

---

## ⚙️ Configuration

Open `firework_img.js` and edit the `CONFIG` object at the top:

```js
const CONFIG = {
  prompt: "A beautiful sunset over the ocean",  // ← Change your prompt here
  width: 1024,                                   // Image width in pixels
  height: 1024,                                  // Image height in pixels
  seed: 0,                                       // 0 = random result every run
  outputFile: "output.jpg",                      // Output file name
};
```

---

## 📦 Dependencies

| Package      | Purpose                        |
|-------------|-------------------------------|
| `node-fetch` | Make HTTP requests in Node.js |
| `dotenv`     | Load API key from `.env` file |

---

## 🔍 How It Works

1. Reads your `FIREWORKAI` API key from `.env`
2. Sends a POST request to the **Stable Diffusion XL 1024** model on Fireworks AI
3. Receives a JPEG image as binary response
4. Saves the image to `output.jpg` in the current folder

---

## 🧠 Model Used

**`stable-diffusion-xl-1024-v1-0`**  
- Resolution: 1024 × 1024  
- Provider: [Fireworks AI](https://fireworks.ai)  

---

## 📄 License

MIT — free to use, modify, and share.
