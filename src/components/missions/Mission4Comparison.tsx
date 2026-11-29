import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Star,
  BookOpen,
} from "lucide-react";
import {
  AspectKey,
  MISI_4_COMPARISON,
  MISI_4_MATRIX_CARDS,
  MissionStage,
  NARRATIONS,
  PeriodName,
  getStarsForScore,
} from "../../data/gameData";
import { NarrationBar } from "../HistoricalIllustrations";
import { soundFx } from "../../utils/soundFx";

interface Mission4Props {
  stage: MissionStage;
  onChangeStage: (stage: MissionStage) => void;
  onComplete: (score: number) => void;
  onBackToMap: () => void;
  onOpenTimeline: () => void;
  onPlayNarration: (text: string) => void;
  onStopNarration: () => void;
  isNarrating: boolean;
  isLoadingNarration: boolean;
  isMuted: boolean;
}

const PERIODS: PeriodName[] = ["Orde Lama", "Orde Baru", "Reformasi"];
const ASPECTS: { key: AspectKey; label: string }[] = [
  { key: "fokus", label: "Fokus Kebijakan" },
  { key: "pencapaian", label: "Pencapaian" },
  { key: "permasalahan", label: "Permasalahan" },
];

export function Mission4Comparison({
  stage,
  onChangeStage,
  onComplete,
  onBackToMap,
  onOpenTimeline,
  onPlayNarration,
  onStopNarration,
  isNarrating,
  isLoadingNarration,
  isMuted,
}: Mission4Props) {
  const [viewedPeriods, setViewedPeriods] = useState<PeriodName[]>(["Orde Lama"]);
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodName>("Orde Lama");
  const [showFullTable, setShowFullTable] = useState(false);

  // Challenge 4B state
  const shuffledCards = useMemo(() => {
    return [...MISI_4_MATRIX_CARDS].sort((a, b) => a.text.localeCompare(b.text));
  }, []);

  const [cells, setCells] = useState<Record<string, string>>({});
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const allReviewed = viewedPeriods.length === PERIODS.length;
  const activePanel =
    MISI_4_COMPARISON.find((p) => p.period === selectedPeriod) || MISI_4_COMPARISON[0];

  const handleSelectPeriod = (p: PeriodName) => {
    soundFx.playClick();
    setSelectedPeriod(p);
    if (!viewedPeriods.includes(p)) {
      setViewedPeriods((prev) => [...prev, p]);
    }
  };

  const cellKey = (period: PeriodName, aspect: AspectKey) => `${period}::${aspect}`;

  const assignToCell = (cardId: string, period: PeriodName, aspect: AspectKey) => {
    if (submitted) return;
    soundFx.playSnap();
    const key = cellKey(period, aspect);
    setCells((prev) => {
      const next = { ...prev };
      // Remove card if it was in another cell
      for (const existingKey of Object.keys(next)) {
        if (next[existingKey] === cardId) {
          delete next[existingKey];
        }
      }
      next[key] = cardId;
      return next;
    });
    setSelectedCardId(null);
  };

  const clearCell = (key: string) => {
    if (submitted) return;
    soundFx.playClick();
    setCells((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleCheck = () => {
    let correct = 0;
    for (const item of MISI_4_MATRIX_CARDS) {
      const key = cellKey(item.period, item.aspect);
      if (cells[key] === item.id) {
        correct += 1;
      }
    }
    const pct = Math.round((correct / MISI_4_MATRIX_CARDS.length) * 100);
    setScore(pct);
    setSubmitted(true);
    if (pct >= 70) {
      soundFx.playUnlock();
    } else {
      soundFx.playWrong();
    }
  };

  const handleReset = () => {
    soundFx.playClick();
    setCells({});
    setSelectedCardId(null);
    setSubmitted(false);
    setScore(0);
  };

  const assignedCardIds = new Set(Object.values(cells));
  const unassignedCards = shuffledCards.filter((c) => !assignedCardIds.has(c.id));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white border border-[#E5D9C3] px-4 py-3">
        <div>
          <p className="text-xs font-semibold text-teal-700">
            Misi 4 · Peneliti Sejarah (Analisis Tiga Masa)
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-[#122B40]">
            {stage === "MATERI"
              ? "4A. Pendalaman Materi: Membandingkan Pembangunan Tiga Masa"
              : "4B. Tantangan: Lengkapi Tabel Perbandingan Sejarah"}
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
              4A. Materi ({viewedPeriods.length}/3)
            </button>
            <button
              type="button"
              disabled={!allReviewed}
              onClick={() => {
                soundFx.playClick();
                onChangeStage("TANTANGAN");
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                stage === "TANTANGAN"
                  ? "bg-white text-[#122B40] shadow-sm cursor-pointer"
                  : allReviewed
                    ? "text-[#475569] hover:text-[#122B40] cursor-pointer"
                    : "text-slate-400 cursor-not-allowed"
              }`}
            >
              4B. Tantangan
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
        text={stage === "MATERI" ? NARRATIONS.misi4A : NARRATIONS.misi4B}
        isPlaying={isNarrating}
        isLoading={isLoadingNarration}
        isMuted={isMuted}
        onPlay={() => onPlayNarration(stage === "MATERI" ? NARRATIONS.misi4A : NARRATIONS.misi4B)}
        onStop={onStopNarration}
      />

      {stage === "MATERI" ? (
        <div className="rounded-2xl bg-white border border-[#E5D9C3] p-5 space-y-5 shadow-sm">
          {/* 3 Period Panels */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {MISI_4_COMPARISON.map((item) => {
              const isSelected = item.period === selectedPeriod;
              const isViewed = viewedPeriods.includes(item.period);
              return (
                <button
                  key={item.period}
                  type="button"
                  onClick={() => handleSelectPeriod(item.period)}
                  className={`rounded-xl border p-4 text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                    isSelected
                      ? "border-teal-600 bg-teal-50/70 shadow-sm"
                      : "border-[#E5D9C3] bg-[#FAF5E8]/60 hover:bg-white"
                  }`}
                >
                  <div>
                    <div className="text-xs font-semibold text-teal-700 tabular-nums">
                      {item.years}
                    </div>
                    <div className="text-base font-bold text-[#122B40]">{item.period}</div>
                  </div>
                  <CheckCircle2
                    className={`w-5 h-5 shrink-0 ${
                      isViewed ? "text-emerald-600" : "text-slate-300"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Period 4-Aspect Card */}
          <div className="rounded-xl border border-[#E5D9C3] bg-[#FAF5E8]/50 p-5 space-y-3">
            <h3 className="text-lg font-bold text-[#122B40]">
              Ringkasan Periode: {activePanel.period} ({activePanel.years})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="rounded-lg bg-white border border-[#E5D9C3] p-3.5">
                <p className="text-xs font-bold text-teal-700">Fokus Kebijakan</p>
                <p className="text-sm text-[#122B40] mt-1">{activePanel.fokus}</p>
              </div>
              <div className="rounded-lg bg-white border border-[#E5D9C3] p-3.5">
                <p className="text-xs font-bold text-emerald-700">Pencapaian Utama</p>
                <p className="text-sm text-[#122B40] mt-1">{activePanel.pencapaian}</p>
              </div>
              <div className="rounded-lg bg-white border border-[#E5D9C3] p-3.5">
                <p className="text-xs font-bold text-red-700">Permasalahan Utama</p>
                <p className="text-sm text-[#122B40] mt-1">{activePanel.permasalahan}</p>
              </div>
              <div className="rounded-lg bg-white border border-[#E5D9C3] p-3.5">
                <p className="text-xs font-bold text-amber-700">Dampak Lingkungan</p>
                <p className="text-sm text-[#122B40] mt-1">{activePanel.dampakLingkungan}</p>
              </div>
            </div>
          </div>

          {/* Full Comparison Table Toggle */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setShowFullTable((v) => !v);
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-[#122B40] px-4 py-2 text-xs font-bold text-[#122B40] hover:bg-[#122B40] hover:text-white transition-colors cursor-pointer"
            >
              <span>
                {showFullTable
                  ? "Tutup Tabel Perbandingan Lengkap"
                  : "Buka Tabel Perbandingan Lengkap (4 Aspek)"}
              </span>
            </button>

            {showFullTable && (
              <div className="overflow-x-auto rounded-xl border border-[#E5D9C3]">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#122B40] text-white">
                      <th className="p-3 font-bold">Periode</th>
                      <th className="p-3 font-bold">Fokus Kebijakan</th>
                      <th className="p-3 font-bold">Pencapaian Utama</th>
                      <th className="p-3 font-bold">Permasalahan Utama</th>
                      <th className="p-3 font-bold">Dampak Lingkungan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MISI_4_COMPARISON.map((row) => (
                      <tr key={row.period} className="border-t border-[#E5D9C3] bg-white">
                        <td className="p-3 font-bold text-[#122B40] whitespace-nowrap">
                          {row.period}
                        </td>
                        <td className="p-3 text-[#2A4158]">{row.fokus}</td>
                        <td className="p-3 text-[#2A4158]">{row.pencapaian}</td>
                        <td className="p-3 text-[#2A4158]">{row.permasalahan}</td>
                        <td className="p-3 text-[#2A4158]">{row.dampakLingkungan}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#F1E8D6]">
            <p className="text-xs text-[#475569]">
              {allReviewed
                ? "Ketiga periode telah diamati. Siap menjadi Peneliti Sejarah!"
                : `Amati ${3 - viewedPeriods.length} panel periode lagi untuk membuka Tantangan 4B.`}
            </p>
            <button
              type="button"
              disabled={!allReviewed}
              onClick={() => {
                soundFx.playClick();
                onChangeStage("TANTANGAN");
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 text-white px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
            >
              <span>Lanjut ke Tantangan 4B</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Challenge 4B: Interactive Matrix */
        <div className="rounded-2xl bg-white border border-[#E5D9C3] p-5 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-[#122B40]">
                Tabel Perbandingan Interaktif (3 Periode × 3 Aspek)
              </h3>
              <p className="text-xs text-[#475569]">
                Seret kartu informasi ke kotak tabel yang sesuai, atau klik kartu lalu klik sel tabel.
              </p>
            </div>
            <span className="text-xs font-semibold text-[#64748B] tabular-nums">
              Terisi: {Object.keys(cells).length}/{MISI_4_MATRIX_CARDS.length}
            </span>
          </div>

          {unassignedCards.length > 0 && (
            <div className="rounded-xl bg-[#FAF5E8] border border-[#E5D9C3] p-3.5 space-y-2">
              <p className="text-xs font-bold text-[#64748B]">
                Kartu Informasi Sejarah ({unassignedCards.length} tersisa):
              </p>
              <div className="flex flex-wrap gap-2">
                {unassignedCards.map((card) => {
                  const isSelected = selectedCardId === card.id;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      draggable={!submitted}
                      onDragStart={(e) => e.dataTransfer.setData("text/plain", card.id)}
                      onClick={() => {
                        soundFx.playClick();
                        setSelectedCardId(isSelected ? null : card.id);
                      }}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold text-left max-w-xs transition-all cursor-grab active:cursor-grabbing ${
                        isSelected
                          ? "border-teal-600 bg-teal-100 text-[#122B40] ring-2 ring-teal-400"
                          : "border-[#D9CBB2] bg-white text-[#122B40] hover:border-teal-600 shadow-sm"
                      }`}
                    >
                      {card.text}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Interactive Table */}
          <div className="overflow-x-auto rounded-xl border border-[#D9CBB2]">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#122B40] text-white text-xs sm:text-sm">
                  <th className="p-3 font-bold w-36">Periode</th>
                  {ASPECTS.map((asp) => (
                    <th key={asp.key} className="p-3 font-bold">
                      {asp.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PERIODS.map((period) => (
                  <tr key={period} className="border-t border-[#E5D9C3]">
                    <td className="p-3 font-bold text-sm text-[#122B40] bg-[#FAF5E8]/60 align-top">
                      {period}
                    </td>
                    {ASPECTS.map((asp) => {
                      const key = cellKey(period, asp.key);
                      const placedCardId = cells[key];
                      const placedCard = MISI_4_MATRIX_CARDS.find((c) => c.id === placedCardId);
                      const isCorrect =
                        submitted &&
                        placedCard &&
                        placedCard.period === period &&
                        placedCard.aspect === asp.key;
                      const isWrong = submitted && !isCorrect;

                      return (
                        <td
                          key={key}
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={(e) => {
                            e.preventDefault();
                            const cid = e.dataTransfer.getData("text/plain");
                            if (cid) assignToCell(cid, period, asp.key);
                          }}
                          onClick={() => {
                            if (submitted) return;
                            if (selectedCardId) {
                              assignToCell(selectedCardId, period, asp.key);
                            } else if (placedCardId) {
                              clearCell(key);
                            }
                          }}
                          className={`p-2.5 align-top border-l border-[#E5D9C3] min-h-[84px] transition-colors ${
                            isCorrect
                              ? "bg-emerald-50"
                              : isWrong
                                ? "bg-red-50"
                                : selectedCardId
                                  ? "bg-teal-50/40 cursor-pointer hover:bg-teal-50"
                                  : "bg-white"
                          }`}
                        >
                          {placedCard ? (
                            <div className="rounded-lg border border-[#D9CBB2] bg-white p-2.5 text-xs font-medium text-[#122B40] flex items-start justify-between gap-2 shadow-xs">
                              <span>{placedCard.text}</span>
                              {submitted ? (
                                isCorrect ? (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                ) : (
                                  <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                                )
                              ) : (
                                <span className="text-[10px] text-slate-400 shrink-0">ubah</span>
                              )}
                            </div>
                          ) : (
                            <div className="h-16 rounded-lg border border-dashed border-[#CBD5E1] flex items-center justify-center text-[11px] text-slate-400 text-center px-2">
                              {selectedCardId ? "Klik untuk isi sel ini" : "Kosong"}
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {submitted ? (
            <div
              className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                score >= 70
                  ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                  : "bg-amber-50 border-amber-300 text-amber-900"
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-bold text-base tabular-nums">
                  <span>Skor Kamu: {score}%</span>
                  <span className="flex items-center gap-0.5 text-amber-500">
                    {[1, 2, 3].map((n) => (
                      <Star
                        key={n}
                        className={`w-4 h-4 ${
                          n <= getStarsForScore(score) ? "fill-amber-500" : "text-slate-300"
                        }`}
                      />
                    ))}
                  </span>
                </div>
                <p className="text-xs sm:text-sm">
                  {score >= 70
                    ? "Luar biasa! Perbandingan tiga era berhasil disusun. Misi 5 – Masa Depan Indonesia kini terbuka!"
                    : "Capai minimal 70% untuk membuka Misi 5. Periksa kembali penempatan sel yang masih keliru!"}
                </p>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-current px-4 py-2 text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Ulangi</span>
                </button>
                {score >= 70 && (
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      onComplete(score);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#122B40] hover:bg-[#1C3F5E] text-white px-5 py-2 text-xs font-bold cursor-pointer whitespace-nowrap"
                  >
                    <span>Selesai & Buka Misi 5</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between pt-2 border-t border-[#F1E8D6]">
              <button
                type="button"
                onClick={onBackToMap}
                className="text-xs font-semibold text-[#475569] hover:text-[#122B40] cursor-pointer"
              >
                Kembali ke Peta
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D9CBB2] px-4 py-2 text-xs font-semibold text-[#122B40] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  disabled={Object.keys(cells).length < MISI_4_MATRIX_CARDS.length}
                  onClick={handleCheck}
                  className="rounded-xl bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 text-white px-6 py-2.5 text-sm font-bold transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                >
                  Periksa Jawaban
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
