import React, { useState } from "react";
import {
  RotateCcw,
  Map as MapIcon,
  Star,
  CheckCircle2,
  Copy,
  Check,
  BookOpen,
} from "lucide-react";
import {
  ASSETS,
  MISSIONS,
  MISI_5_REFLECTIONS,
  MissionId,
  NARRATIONS,
  getPredicate,
  getStarsForScore,
} from "../data/gameData";
import { MissionProgress } from "./DashboardMap";
import { ReflectionAnswers } from "./missions/Mission5Future";
import { NarrationBar, TrophyMedalSvg } from "./HistoricalIllustrations";
import { soundFx } from "../utils/soundFx";

interface ResultScreenProps {
  progress: Record<MissionId, MissionProgress>;
  reflections: ReflectionAnswers;
  onRestart: () => void;
  onBackToDashboard: () => void;
  onOpenTimeline: () => void;
  onPlayNarration: (text: string) => void;
  onStopNarration: () => void;
  isNarrating: boolean;
  isLoadingNarration: boolean;
  isMuted: boolean;
}

export function ResultScreen({
  progress,
  reflections,
  onRestart,
  onBackToDashboard,
  onOpenTimeline,
  onPlayNarration,
  onStopNarration,
  isNarrating,
  isLoadingNarration,
  isMuted,
}: ResultScreenProps) {
  const [copied, setCopied] = useState(false);

  const completedCount = MISSIONS.filter((m) => progress[m.id].completed).length;
  const totalStars = MISSIONS.reduce(
    (sum, m) => sum + (progress[m.id].completed ? getStarsForScore(progress[m.id].score) : 0),
    0
  );

  // Weighted 20% per mission (total 100%)
  const finalScore = Math.round(
    MISSIONS.reduce((sum, m) => sum + progress[m.id].score * 0.2, 0)
  );
  const predicate = getPredicate(finalScore);

  const handleCopyReport = async () => {
    soundFx.playClick();
    const lines = [
      `HASIL JELAJAH PEMBANGUNAN INDONESIA (IPS KELAS IX)`,
      `Skor Akhir: ${finalScore}/100 | Predikat: ${predicate.title} | Bintang: ${totalStars}/15`,
      ``,
      `Rincian Skor Misi (Bobot masing-masing 20%):`,
      ...MISSIONS.map((m) => `- Misi ${m.id} (${m.shortTitle}): ${progress[m.id].score}%`),
      ``,
      `Refleksi Misi 5:`,
      ...MISI_5_REFLECTIONS.map(
        (r) => `${r.number}. ${r.question}\nJawaban: ${reflections[r.id]}`
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored silently if clipboard blocked
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF5E8] text-[#122B40] py-6 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-5">
        <NarrationBar
          text={NARRATIONS.result}
          isPlaying={isNarrating}
          isLoading={isLoadingNarration}
          isMuted={isMuted}
          onPlay={() => onPlayNarration(NARRATIONS.result)}
          onStop={onStopNarration}
        />

        {/* Victory Hero Card with Unlocked Map Backdrop */}
        <div className="rounded-2xl overflow-hidden border-2 border-[#D9CBB2] bg-white shadow-md">
          <div className="relative bg-[#122B40] text-white p-6 sm:p-8 overflow-hidden">
            <img
              src={ASSETS.adventureMap}
              alt="Peta Indonesia yang Telah Terbuka Seluruhnya"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-20"
            />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
                <TrophyMedalSvg className="w-24 h-24 sm:w-28 sm:h-28 shrink-0" />
                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-amber-300 tracking-wide">
                    Ekspedisi Selesai · {completedCount}/5 Misi Dituntaskan
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-extrabold">{predicate.title}</h1>
                  <p className="text-sm text-slate-200 max-w-lg">{predicate.message}</p>
                </div>
              </div>

              <div className="shrink-0 rounded-xl bg-white/10 border border-white/20 px-6 py-4 text-center tabular-nums">
                <div className="text-xs font-semibold text-amber-200">Skor Akhir</div>
                <div className="text-4xl font-extrabold text-white">{finalScore}</div>
                <div className="mt-1 flex items-center justify-center gap-1 text-amber-300 text-xs font-bold">
                  <Star className="w-4 h-4 fill-amber-300" />
                  <span>{totalStars} / 15 Bintang</span>
                </div>
              </div>
            </div>
          </div>

          {/* Score Breakdown (5 x 20%) */}
          <div className="p-5 sm:p-6 space-y-6">
            <div className="space-y-3">
              <h2 className="text-base font-bold text-[#122B40]">
                Rincian Pencapaian Misi (Bobot 20% per Misi)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {MISSIONS.map((m) => {
                  const s = progress[m.id].score;
                  const stars = getStarsForScore(s);
                  return (
                    <div
                      key={m.id}
                      className="rounded-xl border border-[#E5D9C3] bg-[#FAF5E8]/50 p-3.5 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs font-semibold text-[#64748B]">
                        <span>Misi {m.id} · 20%</span>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      </div>
                      <h3 className="text-sm font-bold text-[#122B40] leading-snug">
                        {m.shortTitle}
                      </h3>
                      <div className="pt-1 flex items-center justify-between text-xs font-bold tabular-nums">
                        <span className="text-[#122B40]">{s}%</span>
                        <span className="flex items-center gap-0.5 text-amber-500">
                          {[1, 2, 3].map((n) => (
                            <Star
                              key={n}
                              className={`w-3.5 h-3.5 ${
                                n <= stars ? "fill-amber-500" : "text-slate-300"
                              }`}
                            />
                          ))}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Student Reflection Summary for Teacher Review */}
            <div className="rounded-xl border border-[#E5D9C3] bg-[#FAF5E8]/40 p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-[#122B40]">
                    Ringkasan Refleksi Misi 5 (Untuk Penilaian Guru)
                  </h2>
                  <p className="text-xs text-[#475569]">
                    Salin hasil refleksi ini apabila perlu dikumpulkan kepada guru IPS.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyReport}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D9CBB2] bg-white hover:bg-[#FAF5E8] px-3.5 py-2 text-xs font-bold text-[#122B40] cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Salin Laporan</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {MISI_5_REFLECTIONS.map((r) => (
                  <div
                    key={r.id}
                    className="rounded-lg bg-white border border-[#E5D9C3] p-3.5 space-y-1.5"
                  >
                    <p className="text-xs font-bold text-[#122B40]">
                      {r.number}. {r.question}
                    </p>
                    <p className="text-xs text-[#2A4158] leading-relaxed whitespace-pre-wrap">
                      {reflections[r.id] || "-"}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#F1E8D6]">
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onOpenTimeline();
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-[#D9CBB2] bg-white hover:bg-[#FAF5E8] px-4 py-2.5 text-sm font-semibold text-[#122B40] cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" />
                <span>Lihat Peta Timeline</span>
              </button>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    onBackToDashboard();
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#122B40] bg-white hover:bg-[#122B40] hover:text-white text-[#122B40] px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MapIcon className="w-4 h-4" />
                  <span>KEMBALI KE DASHBOARD</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    onRestart();
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white px-6 py-2.5 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>ULANGI PERMAINAN</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
