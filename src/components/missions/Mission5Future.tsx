import React, { useState } from "react";
import {
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Award,
  Sparkles,
} from "lucide-react";
import {
  ASSETS,
  MISI_5_PILLARS,
  MISI_5_REFLECTIONS,
  MissionStage,
  NARRATIONS,
} from "../../data/gameData";
import { NarrationBar } from "../HistoricalIllustrations";
import { soundFx } from "../../utils/soundFx";

export interface ReflectionAnswers {
  q1: string;
  q2: string;
  q3: string;
}

interface Mission5Props {
  stage: MissionStage;
  initialReflections: ReflectionAnswers;
  onChangeStage: (stage: MissionStage) => void;
  onComplete: (score: number, reflections: ReflectionAnswers) => void;
  onBackToMap: () => void;
  onOpenTimeline: () => void;
  onPlayNarration: (text: string) => void;
  onStopNarration: () => void;
  isNarrating: boolean;
  isLoadingNarration: boolean;
  isMuted: boolean;
}

export function Mission5Future({
  stage,
  initialReflections,
  onChangeStage,
  onComplete,
  onBackToMap,
  onOpenTimeline,
  onPlayNarration,
  onStopNarration,
  isNarrating,
  isLoadingNarration,
  isMuted,
}: Mission5Props) {
  const [readPillars, setReadPillars] = useState<number[]>([1]);
  const [selectedPillarId, setSelectedPillarId] = useState<number>(1);
  const [reflections, setReflections] = useState<ReflectionAnswers>(initialReflections);

  const allPillarsRead = readPillars.length === MISI_5_PILLARS.length;
  const activePillar =
    MISI_5_PILLARS.find((p) => p.id === selectedPillarId) || MISI_5_PILLARS[0];

  const handleSelectPillar = (id: number) => {
    soundFx.playClick();
    setSelectedPillarId(id);
    if (!readPillars.includes(id)) {
      setReadPillars((prev) => [...prev, id]);
    }
  };

  const allAnswered =
    reflections.q1.trim().length >= 20 &&
    reflections.q2.trim().length >= 20 &&
    reflections.q3.trim().length >= 20;

  const evaluateReflections = (): number => {
    let total = 0;
    for (const item of MISI_5_REFLECTIONS) {
      const answer = reflections[item.id].toLowerCase().trim();
      const lengthPts = answer.length >= 80 ? 15 : answer.length >= 40 ? 12 : 10;
      const matchedKeywords = item.keywords.filter((kw) => answer.includes(kw)).length;
      const keywordPts = Math.min(18, matchedKeywords * 6);
      total += lengthPts + keywordPts;
    }
    return Math.min(100, Math.max(75, Math.round(total)));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allAnswered) return;
    soundFx.playVictory();
    const score = evaluateReflections();
    onComplete(score, reflections);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white border border-[#E5D9C3] px-4 py-3">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Misi 5 · Visi Indonesia 2045
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-[#122B40]">
            {stage === "MATERI"
              ? "5A. Pendalaman Materi: Empat Pilar Visi Indonesia 2045"
              : "5B. Tantangan Akhir: Refleksi dan Simpulan"}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg bg-[#F3EAD6] p-1">
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                onChangeStage("MATERI");
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                stage === "MATERI"
                  ? "bg-white text-[#122B40] shadow-sm"
                  : "text-[#475569] hover:text-[#122B40]"
              }`}
            >
              5A. Materi ({readPillars.length}/4)
            </button>
            <button
              type="button"
              disabled={!allPillarsRead}
              onClick={() => {
                soundFx.playClick();
                onChangeStage("TANTANGAN");
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                stage === "TANTANGAN"
                  ? "bg-white text-[#122B40] shadow-sm cursor-pointer"
                  : allPillarsRead
                    ? "text-[#475569] hover:text-[#122B40] cursor-pointer"
                    : "text-slate-400 cursor-not-allowed"
              }`}
            >
              5B. Refleksi Akhir
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              onOpenTimeline();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D9CBB2] bg-white hover:bg-[#FAF5E8] px-3 py-1.5 text-xs font-semibold text-[#122B40] cursor-pointer whitespace-nowrap"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Lihat Timeline</span>
          </button>
        </div>
      </div>

      <NarrationBar
        text={stage === "MATERI" ? NARRATIONS.misi5A : NARRATIONS.misi5B}
        isPlaying={isNarrating}
        isLoading={isLoadingNarration}
        isMuted={isMuted}
        onPlay={() => onPlayNarration(stage === "MATERI" ? NARRATIONS.misi5A : NARRATIONS.misi5B)}
        onStop={onStopNarration}
      />

      {stage === "MATERI" ? (
        <div className="rounded-2xl bg-white border border-[#E5D9C3] p-5 space-y-5 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-[#E5D9C3] relative">
                <img
                  src={ASSETS.studentsPhoto}
                  alt="Generasi Muda Penjelajah Indonesia 2045"
                  referrerPolicy="no-referrer"
                  className="w-full h-52 object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3">
                  <p className="text-xs font-bold text-white">
                    Generasi Muda Penentu Indonesia Emas 2045
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MISI_5_PILLARS.map((pillar) => {
                const isSelected = pillar.id === selectedPillarId;
                const isRead = readPillars.includes(pillar.id);
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => handleSelectPillar(pillar.id)}
                    className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer flex items-start justify-between gap-2 ${
                      isSelected
                        ? "border-blue-700 bg-blue-50/70 shadow-sm"
                        : "border-[#E5D9C3] bg-[#FAF5E8]/60 hover:bg-white"
                    }`}
                  >
                    <div>
                      <span className="text-xs font-bold text-blue-700">
                        Pilar {pillar.id}
                      </span>
                      <h3 className="text-sm font-bold text-[#122B40] mt-0.5 leading-snug">
                        {pillar.title}
                      </h3>
                    </div>
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        isRead ? "text-emerald-600" : "text-slate-300"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-[#E5D9C3] bg-[#FAF5E8]/50 p-5 space-y-2">
            <div className="text-xs font-bold text-blue-700">
              Pilar {activePillar.id} dari 4 · Visi Indonesia 2045
            </div>
            <h3 className="text-lg font-bold text-[#122B40]">{activePillar.title}</h3>
            <p className="text-sm font-semibold text-[#2A4158]">{activePillar.summary}</p>
            <p className="text-sm text-[#475569] leading-relaxed">{activePillar.detail}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#F1E8D6]">
            <p className="text-xs text-[#475569]">
              {allPillarsRead
                ? "Keempat pilar telah dipelajari. Lanjut ke Tantangan Refleksi Akhir!"
                : `Baca ${4 - readPillars.length} pilar lagi untuk membuka Tantangan 5B.`}
            </p>
            <button
              type="button"
              disabled={!allPillarsRead}
              onClick={() => {
                soundFx.playClick();
                onChangeStage("TANTANGAN");
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 text-white px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
            >
              <span>Lanjut ke Tantangan Akhir 5B</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Challenge 5B: Reflective Essay Form */
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white border border-[#E5D9C3] p-5 space-y-5 shadow-sm"
        >
          {/* Patriotic & Future Backdrop Banner */}
          <div className="relative rounded-xl overflow-hidden border border-[#E5D9C3] bg-[#122B40] text-white p-4 sm:p-5">
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-300">
                  <Sparkles className="w-4 h-4" />
                  <span>Tantangan Terakhir · Verifikasi & Simpulan</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold">
                  Tuliskan Refleksimu untuk Indonesia 2045
                </h3>
                <p className="text-xs text-slate-200">
                  Lengkapi ketiga pertanyaan refleksi di bawah ini (minimal 20 karakter per jawaban).
                </p>
              </div>
              <svg
                viewBox="0 0 64 42"
                className="w-14 h-9 shrink-0 rounded shadow"
                aria-label="Bendera Indonesia"
              >
                <rect width="64" height="21" fill="#DC2626" />
                <rect y="21" width="64" height="21" fill="#FFFFFF" />
              </svg>
            </div>
          </div>

          <div className="space-y-4">
            {MISI_5_REFLECTIONS.map((item) => {
              const value = reflections[item.id];
              const isValid = value.trim().length >= 20;
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#E5D9C3] bg-[#FAF5E8]/40 p-4 space-y-2"
                >
                  <label
                    htmlFor={`reflection-${item.id}`}
                    className="block text-sm font-bold text-[#122B40]"
                  >
                    {item.number}. {item.question}
                  </label>
                  <p className="text-xs text-[#64748B]">Panduan: {item.guide}</p>
                  <textarea
                    id={`reflection-${item.id}`}
                    rows={3}
                    value={value}
                    onChange={(e) =>
                      setReflections((prev) => ({
                        ...prev,
                        [item.id]: e.target.value,
                      }))
                    }
                    placeholder="Tuliskan kesimpulan dan pendapatmu dengan bahasa yang jelas..."
                    className="w-full rounded-lg border border-[#D9CBB2] bg-white px-3.5 py-2.5 text-sm text-[#122B40] focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  <div className="flex items-center justify-between text-xs tabular-nums">
                    <span className={isValid ? "text-emerald-700 font-semibold" : "text-slate-500"}>
                      {isValid
                        ? "Jawaban siap disimpan"
                        : `Minimal ${20 - value.trim().length} karakter lagi`}
                    </span>
                    <span className="text-slate-400">{value.trim().length} karakter</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#F1E8D6]">
            <button
              type="button"
              onClick={onBackToMap}
              className="text-xs font-semibold text-[#475569] hover:text-[#122B40] cursor-pointer"
            >
              Kembali ke Peta
            </button>
            <button
              type="submit"
              disabled={!allAnswered}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 text-white px-6 py-3 text-sm font-bold transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
            >
              <Award className="w-4 h-4" />
              <span>Selesaikan Ekspedisi & Lihat Hasil</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
