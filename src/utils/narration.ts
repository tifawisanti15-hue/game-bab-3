import { NARRATIONS } from "../data/gameData";

type NarrationListener = (state: {
  isPlaying: boolean;
  isLoading: boolean;
  activeText: string | null;
}) => void;

const NARRATION_STATIC_MAP = new Map<string, string>(
  Object.entries(NARRATIONS).map(([key, text]) => [text, `/audio/${key}.wav`])
);

function formatIndonesianForBrowserSpeech(text: string): string {
  return text
    .replace(/\bKKN\b/g, "Ka Ka En")
    .replace(/\bSDM\b/g, "Es De Em")
    .replace(/\bKIP\b/g, "Ka I Pe")
    .replace(/\bKIS\b/g, "Ka I Es")
    .replace(/\bIKN\b/g, "I Ka En")
    .replace(/\bGBK\b/g, "Ge Be Ka")
    .replace(/\bKAA\b/g, "Ka A A");
}

function getVoicesAsync(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      resolve([]);
      return;
    }
    const existing = window.speechSynthesis.getVoices();
    if (existing.length > 0) {
      resolve(existing);
      return;
    }
    const timeout = window.setTimeout(() => {
      resolve(window.speechSynthesis.getVoices());
    }, 400);
    window.speechSynthesis.onvoiceschanged = () => {
      window.clearTimeout(timeout);
      resolve(window.speechSynthesis.getVoices());
    };
  });
}

class NarrationManager {
  private audioCache = new Map<string, string>();
  private currentAudio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private isLoading = false;
  private activeText: string | null = null;
  private muted = false;
  private listeners = new Set<NarrationListener>();
  private requestCounter = 0;

  subscribe(listener: NarrationListener): () => void {
    this.listeners.add(listener);
    listener({
      isPlaying: this.isPlaying,
      isLoading: this.isLoading,
      activeText: this.activeText,
    });
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit() {
    for (const listener of this.listeners) {
      listener({
        isPlaying: this.isPlaying,
        isLoading: this.isLoading,
        activeText: this.activeText,
      });
    }
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (muted) {
      this.stop();
    }
  }

  isMuted(): boolean {
    return this.muted;
  }

  stop() {
    this.requestCounter += 1;
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    this.isPlaying = false;
    this.isLoading = false;
    this.activeText = null;
    this.emit();
  }

  async play(text: string): Promise<void> {
    if (this.muted) return;
    this.stop();
    const requestId = ++this.requestCounter;
    this.activeText = text;
    this.isLoading = true;
    this.emit();

    try {
      let audioUrl = this.audioCache.get(text);

      // 1. Check pre-generated native Indonesian female WAV asset
      if (!audioUrl) {
        const staticPath = NARRATION_STATIC_MAP.get(text);
        if (staticPath) {
          try {
            const staticRes = await fetch(staticPath);
            if (requestId !== this.requestCounter) return;
            const ct = staticRes.headers.get("content-type") || "";
            if (staticRes.ok && ct.includes("audio")) {
              const blob = await staticRes.blob();
              if (blob.size > 1000) {
                audioUrl = URL.createObjectURL(blob);
                this.audioCache.set(text, audioUrl);
              }
            }
          } catch {
            // Fall through to live /api/tts
          }
        }
      }

      // 2. Fallback to live /api/tts endpoint if not pre-generated
      if (!audioUrl) {
        const res = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
        });

        if (requestId !== this.requestCounter) return;

        if (res.ok) {
          const data = (await res.json()) as { audioBase64?: string };
          if (data.audioBase64) {
            const byteChars = atob(data.audioBase64);
            const byteNums = new Uint8Array(byteChars.length);
            for (let i = 0; i < byteChars.length; i += 1) {
              byteNums[i] = byteChars.charCodeAt(i);
            }
            const blob = new Blob([byteNums], { type: "audio/wav" });
            audioUrl = URL.createObjectURL(blob);
            this.audioCache.set(text, audioUrl);
          }
        }
      }

      if (requestId !== this.requestCounter) return;

      if (audioUrl) {
        const audio = new Audio(audioUrl);
        this.currentAudio = audio;
        this.isLoading = false;
        this.isPlaying = true;
        this.emit();

        audio.onended = () => {
          if (requestId === this.requestCounter) {
            this.isPlaying = false;
            this.activeText = null;
            this.currentAudio = null;
            this.emit();
          }
        };
        audio.onerror = () => {
          if (requestId === this.requestCounter) {
            this.playBrowserFallback(text, requestId);
          }
        };

        await audio.play().catch(() => {
          if (requestId === this.requestCounter) {
            this.playBrowserFallback(text, requestId);
          }
        });
        return;
      }

      await this.playBrowserFallback(text, requestId);
    } catch {
      if (requestId === this.requestCounter) {
        await this.playBrowserFallback(text, requestId);
      }
    }
  }

  private async playBrowserFallback(text: string, requestId: number) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      this.isLoading = false;
      this.isPlaying = false;
      this.activeText = null;
      this.emit();
      return;
    }

    const voices = await getVoicesAsync();
    if (requestId !== this.requestCounter) return;

    const utterance = new SpeechSynthesisUtterance(formatIndonesianForBrowserSpeech(text));
    utterance.lang = "id-ID";
    utterance.pitch = 1.15;
    utterance.rate = 1.02;

    const idFemale =
      voices.find(
        (v) =>
          v.lang.toLowerCase().startsWith("id") &&
          /gadis|damayanti|female|woman|perempuan|putri|sari|google bahasa indonesia/i.test(
            v.name
          )
      ) || voices.find((v) => v.lang.toLowerCase().startsWith("id"));

    if (idFemale) {
      utterance.voice = idFemale;
    }

    this.isLoading = false;
    this.isPlaying = true;
    this.emit();

    utterance.onend = () => {
      if (requestId === this.requestCounter) {
        this.isPlaying = false;
        this.activeText = null;
        this.emit();
      }
    };
    utterance.onerror = () => {
      if (requestId === this.requestCounter) {
        this.isPlaying = false;
        this.activeText = null;
        this.emit();
      }
    };

    window.speechSynthesis.speak(utterance);
  }
}

export const narration = new NarrationManager();
