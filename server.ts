import "dotenv/config";
import express from "express";
import path from "node:path";
import fs from "node:fs";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === "production";

const ttsCache = new Map<string, string>();
const MAX_CACHE_ITEMS = 60;
const diskCacheDir = path.resolve(__dirname, ".tts-cache");

function ensureDiskCacheDir() {
  try {
    if (!fs.existsSync(diskCacheDir)) {
      fs.mkdirSync(diskCacheDir, { recursive: true });
    }
  } catch {
    // Ignore disk cache creation failure
  }
}

function readDiskCache(key: string): string | null {
  try {
    const filePath = path.join(diskCacheDir, `${key}.b64`);
    if (fs.existsSync(filePath)) {
      return fs.readFileSync(filePath, "utf-8");
    }
  } catch {
    // Ignore disk read errors
  }
  return null;
}

function writeDiskCache(key: string, base64: string) {
  try {
    ensureDiskCacheDir();
    const filePath = path.join(diskCacheDir, `${key}.b64`);
    fs.writeFileSync(filePath, base64, "utf-8");
  } catch {
    // Ignore disk write errors
  }
}

function getGenAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    apiVersion: "v1beta",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function formatIndonesianSpeechText(rawText: string): string {
  return rawText
    .replace(/\bKKN\b/g, "Ka Ka En")
    .replace(/\bSDM\b/g, "Es De Em")
    .replace(/\bKIP\b/g, "Ka I Pe")
    .replace(/\bKIS\b/g, "Ka I Es")
    .replace(/\bIKN\b/g, "I Ka En")
    .replace(/\bGBK\b/g, "Ge Be Ka")
    .replace(/\bKAA\b/g, "Ka A A");
}

const INDONESIAN_FEMALE_STYLE =
  "Native Indonesian female speaker (Bahasa Indonesia). Cheerful, proud, warm, and enthusiastic young Indonesian educator voice with natural native Indonesian pronunciation, clear articulation, and proud emotion for Indonesia.";

async function generateIndonesianTts(
  ai: GoogleGenAI,
  spokenText: string
): Promise<{ base64Audio: string; modelUsed: string }> {
  const attempts: Array<{
    model: string;
    useMetadata: boolean;
    voiceName: string;
  }> = [
    { model: "gemini-3.8-flash-tts", useMetadata: true, voiceName: "Kore" },
    { model: "gemini-3.8-flash-lite-tts", useMetadata: true, voiceName: "Kore" },
    { model: "gemini-2.5-flash-preview-tts", useMetadata: false, voiceName: "Kore" },
  ];

  let lastError: unknown = null;

  for (const attempt of attempts) {
    try {
      const part = attempt.useMetadata
        ? {
            text: spokenText,
            speechMetadata: {
              style: INDONESIAN_FEMALE_STYLE,
            },
          }
        : {
            text: spokenText,
          };

      const response = await ai.models.generateContent({
        model: attempt.model,
        contents: [
          {
            role: "user",
            parts: [part],
          },
        ],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: attempt.voiceName },
            },
          },
        },
      });

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (base64Audio) {
        return { base64Audio, modelUsed: attempt.model };
      }
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error("Semua model TTS tidak dapat menghasilkan audio.");
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.post("/api/tts", async (req, res) => {
    try {
      const text = typeof req.body?.text === "string" ? req.body.text.trim() : "";
      if (!text || text.length > 1500) {
        return res.status(400).json({ error: "Teks narasi tidak valid." });
      }

      const cacheKey = crypto.createHash("sha256").update(`id-female-v3:${text}`).digest("hex");
      const memCached = ttsCache.get(cacheKey);
      if (memCached) {
        return res.json({ audioBase64: memCached, mimeType: "audio/wav", cached: true });
      }

      const diskCached = readDiskCache(cacheKey);
      if (diskCached) {
        ttsCache.set(cacheKey, diskCached);
        return res.json({ audioBase64: diskCached, mimeType: "audio/wav", cached: true });
      }

      const ai = getGenAIClient();
      if (!ai) {
        return res.status(503).json({
          error: "Layanan suara Gemini belum aktif, menggunakan suara peramban.",
        });
      }

      const spokenText = formatIndonesianSpeechText(text);
      const { base64Audio, modelUsed } = await generateIndonesianTts(ai, spokenText);

      if (ttsCache.size >= MAX_CACHE_ITEMS) {
        const oldestKey = ttsCache.keys().next().value;
        if (oldestKey) {
          ttsCache.delete(oldestKey);
        }
      }
      ttsCache.set(cacheKey, base64Audio);
      writeDiskCache(cacheKey, base64Audio);

      return res.json({ audioBase64: base64Audio, mimeType: "audio/wav", modelUsed });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Terjadi kesalahan pada layanan TTS.";
      console.error("TTS API error:", message);
      return res.status(500).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    const publicPath = path.resolve(__dirname, "public");
    if (fs.existsSync(publicPath)) {
      app.use(express.static(publicPath));
    }
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get("*all", (_req, res) => {
        res.sendFile(path.join(distPath, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Jelajah Pembangunan Indonesia server running on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
