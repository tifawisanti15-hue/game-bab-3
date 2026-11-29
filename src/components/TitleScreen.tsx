import React, { useEffect } from "react";
import { Play, BookOpen, Volume2, VolumeX, Map as MapIcon } from "lucide-react";
import { ASSETS, NARRATIONS } from "../data/gameData";
import { soundFx } from "../utils/soundFx";

interface TitleScreenProps {
  onStart: () => void;
  onOpenTimeline: () => void;
  onPlayNarration: (text: string) => void;
  isNarrating: boolean;
  isMuted: boolean;
  onToggleMute: () => void;
}

export function TitleScreen({
  onStart,
  onOpenTimeline,
  onPlayNarration,
  isNarrating,
  isMuted,
  onToggleMute,
}: TitleScreenProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        const activeTag = document.activeElement?.tagName.toLowerCase();
        if (activeTag !== "button" && activeTag !== "a") {
          e.preventDefault();
          onStart();
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onStart]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#122B40] flex flex-col justify-between">
      {/* Animated Archipelago Adventure Backdrop using Uploaded Map */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          src={ASSETS.adventureMap}
          alt="Peta Petualangan Pembangunan Indonesia"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover animate-gentle-pan opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E2235]/90 via-[#122B40]/75 to-[#0B1B2A]/95" />
      </div>

      {/* Minimal Top Utility Controls */}
      <div className="relative z-10 flex items-center justify-between px-6 py-4 max-w-6xl mx-auto w-full">
        <div className="text-xs sm:text-sm font-semibold text-amber-200 tracking-wide">
          IPS Kelas IX · Tema 3 Bab 1
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              onOpenTimeline();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4" />
            <span>Lihat Timeline</span>
          </button>
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              onPlayNarration(NARRATIONS.title);
            }}
            disabled={isMuted}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white px-3.5 py-2 text-xs font-semibold disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Volume2 className="w-4 h-4" />
            <span>{isNarrating ? "Narasi Aktif" : "Putar Narasi"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onToggleMute();
            }}
            aria-label={isMuted ? "Aktifkan suara" : "Matikan suara"}
            className="inline-flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white p-2 transition-colors cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Hero Lockup + Student Explorers Visual */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-6 py-6">
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Bespoke Title Lockup & Primary Start CTA */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            {/* Bespoke inline SVG crest */}
            <div className="inline-flex items-center gap-3">
              <svg
                viewBox="0 0 64 42"
                className="w-12 h-8 shrink-0 rounded shadow-sm"
                aria-hidden="true"
              >
                <rect width="64" height="21" fill="#DC2626" />
                <rect y="21" width="64" height="21" fill="#FFFFFF" />
              </svg>
              <span className="text-sm font-semibold text-amber-300 tracking-wide">
                Petualangan Sejarah Nusantara
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.08] tracking-tight [text-wrap:balance]">
              JELAJAH PEMBANGUNAN INDONESIA
            </h1>

            <p className="text-base sm:text-lg text-slate-200 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Ikuti ekspedisi 5 misi melintasi masa Orde Lama, Orde Baru, hingga Era Reformasi
              dan temukan peran generasi muda menuju Visi Indonesia 2045.
            </p>

            {/* Primary CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                type="button"
                onClick={onStart}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white px-8 py-4 text-base sm:text-lg font-bold shadow-lg shadow-amber-950/40 transition-transform active:scale-[0.98] cursor-pointer whitespace-nowrap"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>MULAI PETUALANGAN</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onOpenTimeline();
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-4 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <MapIcon className="w-4 h-4" />
                <span>Peta Timeline Materi</span>
              </button>
            </div>

            <p className="text-xs text-slate-300">
              Tekan Enter atau klik Mulai Petualangan · Dilengkapi narasi suara Bahasa Indonesia
            </p>
          </div>

          {/* Right: Uploaded Student Adventure Illustration + Mini Map Preview */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="rounded-2xl overflow-hidden border-2 border-amber-400/50 bg-[#0F2438] shadow-2xl">
              <div className="relative aspect-[16/10] w-full">
                <img
                  src={ASSETS.studentsPhoto}
                  alt="Tim Penjelajah Siswa SMP Indonesia"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4">
                  <p className="text-sm font-bold text-white">Tim Ekspedisi Siswa Kelas IX</p>
                  <p className="text-xs text-amber-200">
                    5 Misi Sejarah · Materi Interaktif · Tantangan & Refleksi 2045
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Subtle Bottom Attribution Line */}
      <footer className="relative z-10 px-6 py-3 text-center text-xs text-slate-300/80">
        Materi: Pembangunan Bangsa Indonesia dari Masa ke Masa · LKM IPS Kelas IX
      </footer>
    </div>
  );
}
