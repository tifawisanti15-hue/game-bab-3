import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Star,
  BookOpen,
  Info,
} from "lucide-react";
import {
  MISI_1_CARDS,
  MISI_1_PAIRS,
  MissionStage,
  NARRATIONS,
  getStarsForScore,
} from "../../data/gameData";
import {
  EkonomiTerpimpinSvg,
  GbkSvg,
  KaaSvg,
  MonasSvg,
  NarrationBar,
} from "../HistoricalIllustrations";
import { soundFx } from "../../utils/soundFx";

interface Mission1Props {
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

export function Mission1OrdeLama({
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
}: Mission1Props) {
  const [readIds, setReadIds] = useState<string[]>([MISI_1_CARDS[0].id]);
  const [selectedCardId, setSelectedCardId] = useState<string>(MISI_1_CARDS[0].id);

  // Challenge 1B state
  const shuffledDescriptions = useMemo(() => {
    return [...MISI_1_PAIRS].sort((a, b) => a.description.localeCompare(b.description));
  }, []);

  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const selectedCard = MISI_1_CARDS.find((c) => c.id === selectedCardId) || MISI_1_CARDS[0];
  const allRead = readIds.length === MISI_1_CARDS.length;

  const handleSelectMateriCard = (id: string) => {
    soundFx.playClick();
    setSelectedCardId(id);
    if (!readIds.includes(id)) {
      setReadIds((prev) => [...prev, id]);
    }
  };

  const renderCardSvg = (key: "monas" | "gbk" | "kaa" | "ekonomi") => {
    switch (key) {
      case "monas":
        return <MonasSvg className="w-full h-44" />;
      case "gbk":
        return <GbkSvg className="w-full h-44" />;
      case "kaa":
        return <KaaSvg className="w-full h-44" />;
      default:
        return <EkonomiTerpimpinSvg className="w-full h-44" />;
    }
  };

  const handleAssign = (eventId: string, descId: string) => {
    if (submitted) return;
    soundFx.playSnap();
    setAssignments((prev) => {
      const next = { ...prev };
      // Ensure 1-to-1 pairing by clearing previous assignment of same description
      for (const k of Object.keys(next)) {
        if (next[k] === descId) {
          delete next[k];
        }
      }
      next[eventId] = descId;
      return next;
    });
    setSelectedEventId(null);
  };

  const handleCheck = () => {
    let correct = 0;
    for (const pair of MISI_1_PAIRS) {
      if (assignments[pair.id] === pair.id) {
        correct += 1;
      }
    }
    const pct = Math.round((correct / MISI_1_PAIRS.length) * 100);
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
    setAssignments({});
    setSelectedEventId(null);
    setSubmitted(false);
    setScore(0);
  };

  return (
    <div className="space-y-5">
      {/* Stage Switcher Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white border border-[#E5D9C3] px-4 py-3">
        <div>
          <p className="text-xs font-semibold text-[#B91C1C]">
            Misi 1 · Masa Orde Lama (1945–1965)
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-[#122B40]">
            {stage === "MATERI"
              ? "1A. Pendalaman Materi: Gerbang Kemerdekaan"
              : "1B. Tantangan: Kenali Jejak Orde Lama"}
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
              1A. Materi ({readIds.length}/{MISI_1_CARDS.length})
            </button>
            <button
              type="button"
              disabled={!allRead}
              onClick={() => {
                soundFx.playClick();
                onChangeStage("TANTANGAN");
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                stage === "TANTANGAN"
                  ? "bg-white text-[#122B40] shadow-sm cursor-pointer"
                  : allRead
                    ? "text-[#475569] hover:text-[#122B40] cursor-pointer"
                    : "text-slate-400 cursor-not-allowed"
              }`}
            >
              1B. Tantangan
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
        text={stage === "MATERI" ? NARRATIONS.misi1A : NARRATIONS.misi1B}
        isPlaying={isNarrating}
        isLoading={isLoadingNarration}
        isMuted={isMuted}
        onPlay={() => onPlayNarration(stage === "MATERI" ? NARRATIONS.misi1A : NARRATIONS.misi1B)}
        onStop={onStopNarration}
      />

      {stage === "MATERI" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Interactive Timeline Cards */}
          <div className="lg:col-span-5 space-y-2.5">
            <p className="text-xs font-semibold text-[#64748B]">
              Klik semua kartu peristiwa (4/4) untuk membuka Tantangan 1B:
            </p>
            {MISI_1_CARDS.map((card) => {
              const isSelected = card.id === selectedCardId;
              const isRead = readIds.includes(card.id);
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleSelectMateriCard(card.id)}
                  className={`w-full text-left rounded-xl border p-3.5 transition-all cursor-pointer flex items-start justify-between gap-3 ${
                    isSelected
                      ? "bg-white border-[#B91C1C] shadow-sm"
                      : "bg-white/80 border-[#E5D9C3] hover:bg-white"
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold text-[#B91C1C] tabular-nums">
                      {card.year}
                    </div>
                    <h3 className="text-sm font-bold text-[#122B40] mt-0.5">{card.title}</h3>
                    <p className="text-xs text-[#475569] mt-1">{card.summary}</p>
                  </div>
                  <CheckCircle2
                    className={`w-5 h-5 shrink-0 mt-0.5 ${
                      isRead ? "text-emerald-600" : "text-slate-300"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Detail Viewer */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E5D9C3] p-5 flex flex-col justify-between shadow-sm">
            <div className="space-y-4">
              <div className="rounded-xl overflow-hidden border border-[#E5D9C3]">
                {renderCardSvg(selectedCard.visualKey)}
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#B91C1C]">
                  <span>Tahun {selectedCard.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>Jejak Pembangunan Orde Lama</span>
                </div>
                <h3 className="text-xl font-bold text-[#122B40]">{selectedCard.title}</h3>
                <p className="text-sm sm:text-base text-[#2A4158] leading-relaxed">
                  {selectedCard.detail}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#F1E8D6] flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#475569] flex items-center gap-1.5">
                <Info className="w-4 h-4 text-[#B91C1C]" />
                <span>
                  {allRead
                    ? "Semua materi telah dipelajari. Kamu siap mengerjakan tantangan!"
                    : `Pelajari ${MISI_1_CARDS.length - readIds.length} kartu lagi untuk membuka tantangan.`}
                </span>
              </p>
              <button
                type="button"
                disabled={!allRead}
                onClick={() => {
                  soundFx.playClick();
                  onChangeStage("TANTANGAN");
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#B91C1C] hover:bg-[#991B1B] disabled:bg-slate-300 text-white px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
              >
                <span>Lanjut ke Tantangan 1B</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Challenge 1B: Matching / Drag & Drop */
        <div className="rounded-2xl bg-white border border-[#E5D9C3] p-5 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-[#122B40]">
                Pasangkan Peristiwa dengan Keterangan yang Tepat
              </h3>
              <p className="text-xs text-[#475569]">
                Seret kartu keterangan ke peristiwa, atau klik kartu peristiwa lalu klik keterangannya.
              </p>
            </div>
            <span className="text-xs font-semibold text-[#64748B] tabular-nums">
              Terpasang: {Object.keys(assignments).length}/{MISI_1_PAIRS.length}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left column: Events */}
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                Kartu Peristiwa
              </p>
              {MISI_1_PAIRS.map((pair) => {
                const assignedDescId = assignments[pair.id];
                const assignedDesc = MISI_1_PAIRS.find((p) => p.id === assignedDescId);
                const isSelected = selectedEventId === pair.id;
                const isCorrect = submitted && assignedDescId === pair.id;
                const isWrong = submitted && assignedDescId !== pair.id;

                return (
                  <div
                    key={pair.id}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const descId = e.dataTransfer.getData("text/plain");
                      if (descId) handleAssign(pair.id, descId);
                    }}
                    onClick={() => {
                      if (submitted) return;
                      soundFx.playClick();
                      setSelectedEventId(isSelected ? null : pair.id);
                    }}
                    className={`rounded-xl border-2 p-3.5 transition-all cursor-pointer ${
                      isCorrect
                        ? "border-emerald-500 bg-emerald-50"
                        : isWrong
                          ? "border-red-500 bg-red-50"
                          : isSelected
                            ? "border-[#B91C1C] bg-amber-50/60"
                            : "border-[#E5D9C3] bg-[#FAF5E8]/60 hover:border-[#122B40]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#122B40]">{pair.event}</span>
                      {submitted &&
                        (isCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                        ))}
                    </div>
                    <div className="mt-2 min-h-[36px] rounded-lg border border-dashed border-[#CBD5E1] bg-white px-3 py-2 text-xs text-[#2A4158] flex items-center justify-between">
                      {assignedDesc ? (
                        <span>{assignedDesc.description}</span>
                      ) : (
                        <span className="text-slate-400">
                          {isSelected
                            ? "Klik salah satu kartu keterangan di kanan..."
                            : "Letakkan keterangan di sini"}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right column: Descriptions */}
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                Pilihan Keterangan
              </p>
              {shuffledDescriptions.map((item) => {
                const alreadyUsed = Object.values(assignments).includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    draggable={!submitted}
                    onDragStart={(e) => {
                      e.dataTransfer.setData("text/plain", item.id);
                    }}
                    onClick={() => {
                      if (submitted) return;
                      if (selectedEventId) {
                        handleAssign(selectedEventId, item.id);
                      } else {
                        // Assign to first empty slot if user clicks description directly
                        const firstEmpty = MISI_1_PAIRS.find((p) => !assignments[p.id]);
                        if (firstEmpty) {
                          handleAssign(firstEmpty.id, item.id);
                        }
                      }
                    }}
                    disabled={submitted}
                    className={`w-full text-left rounded-xl border p-3.5 text-sm font-medium transition-all cursor-grab active:cursor-grabbing ${
                      alreadyUsed
                        ? "border-slate-200 bg-slate-100 text-slate-400"
                        : "border-[#D9CBB2] bg-white hover:border-[#B91C1C] text-[#122B40] shadow-sm"
                    }`}
                  >
                    {item.description}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feedback & Actions */}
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
                    ? "Hebat! Nilai minimal 70% tercapai. Misi 2 – Jejak Pembangunan (Orde Baru) kini terbuka!"
                    : "Nilai minimal untuk membuka misi berikutnya adalah 70%. Ayo coba susun ulang pasangan yang tepat!"}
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
                    <span>Selesai & Buka Misi 2</span>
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
                  disabled={Object.keys(assignments).length < MISI_1_PAIRS.length}
                  onClick={handleCheck}
                  className="rounded-xl bg-[#B91C1C] hover:bg-[#991B1B] disabled:bg-slate-300 text-white px-6 py-2.5 text-sm font-bold transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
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
