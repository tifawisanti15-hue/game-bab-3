import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Star,
  BookOpen,
  Landmark,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";
import {
  MISI_2_CARDS,
  MISI_2_MATERI,
  MissionStage,
  NARRATIONS,
  OrdeBaruCategory,
  getStarsForScore,
} from "../../data/gameData";
import { NarrationBar, OrdeBaruSceneSvg } from "../HistoricalIllustrations";
import { soundFx } from "../../utils/soundFx";

interface Mission2Props {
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

const CATEGORIES: OrdeBaruCategory[] = ["Kebijakan", "Pencapaian", "Permasalahan"];

export function Mission2OrdeBaru({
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
}: Mission2Props) {
  const [openedTabs, setOpenedTabs] = useState<OrdeBaruCategory[]>(["Kebijakan"]);
  const [activeTab, setActiveTab] = useState<OrdeBaruCategory>("Kebijakan");

  // Challenge 2B state
  const shuffledCards = useMemo(() => {
    return [...MISI_2_CARDS].sort((a, b) => a.label.localeCompare(b.label));
  }, []);

  const [placements, setPlacements] = useState<Record<string, OrdeBaruCategory>>({});
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const allTabsOpened = openedTabs.length === CATEGORIES.length;
  const activeMateri =
    MISI_2_MATERI.find((m) => m.category === activeTab) || MISI_2_MATERI[0];

  const handleOpenTab = (cat: OrdeBaruCategory) => {
    soundFx.playClick();
    setActiveTab(cat);
    if (!openedTabs.includes(cat)) {
      setOpenedTabs((prev) => [...prev, cat]);
    }
  };

  const assignCardToCategory = (cardId: string, cat: OrdeBaruCategory) => {
    if (submitted) return;
    soundFx.playSnap();
    setPlacements((prev) => ({ ...prev, [cardId]: cat }));
    setSelectedCardId(null);
  };

  const removeCard = (cardId: string) => {
    if (submitted) return;
    soundFx.playClick();
    setPlacements((prev) => {
      const next = { ...prev };
      delete next[cardId];
      return next;
    });
  };

  const handleCheck = () => {
    let correct = 0;
    for (const card of MISI_2_CARDS) {
      if (placements[card.id] === card.category) {
        correct += 1;
      }
    }
    const pct = Math.round((correct / MISI_2_CARDS.length) * 100);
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
    setPlacements({});
    setSelectedCardId(null);
    setSubmitted(false);
    setScore(0);
  };

  const unassignedCards = shuffledCards.filter((c) => !placements[c.id]);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white border border-[#E5D9C3] px-4 py-3">
        <div>
          <p className="text-xs font-semibold text-amber-700">
            Misi 2 · Masa Orde Baru (1966–1998)
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-[#122B40]">
            {stage === "MATERI"
              ? "2A. Pendalaman Materi: Jejak Pembangunan Orde Baru"
              : "2B. Tantangan: Klasifikasi Kebijakan, Pencapaian & Permasalahan"}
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
              2A. Materi ({openedTabs.length}/3)
            </button>
            <button
              type="button"
              disabled={!allTabsOpened}
              onClick={() => {
                soundFx.playClick();
                onChangeStage("TANTANGAN");
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                stage === "TANTANGAN"
                  ? "bg-white text-[#122B40] shadow-sm cursor-pointer"
                  : allTabsOpened
                    ? "text-[#475569] hover:text-[#122B40] cursor-pointer"
                    : "text-slate-400 cursor-not-allowed"
              }`}
            >
              2B. Tantangan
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
        text={stage === "MATERI" ? NARRATIONS.misi2A : NARRATIONS.misi2B}
        isPlaying={isNarrating}
        isLoading={isLoadingNarration}
        isMuted={isMuted}
        onPlay={() => onPlayNarration(stage === "MATERI" ? NARRATIONS.misi2A : NARRATIONS.misi2B)}
        onStop={onStopNarration}
      />

      {stage === "MATERI" ? (
        <div className="rounded-2xl bg-white border border-[#E5D9C3] p-5 space-y-5 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5">
              <OrdeBaruSceneSvg className="w-full h-48 rounded-xl border border-[#E5D9C3]" />
            </div>
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold text-[#64748B]">
                Klik ketiga ikon kategori di bawah ini untuk membuka seluruh materi Orde Baru:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {CATEGORIES.map((cat) => {
                  const isActive = activeTab === cat;
                  const isOpened = openedTabs.includes(cat);
                  const Icon =
                    cat === "Kebijakan"
                      ? Landmark
                      : cat === "Pencapaian"
                        ? TrendingUp
                        : AlertTriangle;

                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleOpenTab(cat)}
                      className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                        isActive
                          ? "border-amber-600 bg-amber-50/70 shadow-sm"
                          : "border-[#E5D9C3] bg-[#FAF5E8]/60 hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-5 h-5 text-amber-700 shrink-0" />
                        <span className="text-sm font-bold text-[#122B40]">{cat}</span>
                      </div>
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          isOpened ? "text-emerald-600" : "text-slate-300"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#E5D9C3] bg-[#FAF5E8]/50 p-5 space-y-4">
            <div>
              <h3 className="text-lg font-bold text-[#122B40]">{activeMateri.heading}</h3>
              <p className="text-sm text-[#475569] mt-0.5">{activeMateri.lead}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activeMateri.points.map((pt) => (
                <div
                  key={pt.title}
                  className="rounded-xl bg-white border border-[#E5D9C3] p-4 space-y-1.5"
                >
                  <h4 className="text-sm font-bold text-[#122B40]">{pt.title}</h4>
                  <p className="text-xs sm:text-sm text-[#2A4158] leading-relaxed">{pt.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#F1E8D6]">
            <p className="text-xs text-[#475569]">
              {allTabsOpened
                ? "Semua bagian materi Orde Baru sudah dibuka. Lanjut ke papan klasifikasi!"
                : `Buka ${3 - openedTabs.length} bagian lagi untuk mengaktifkan Tantangan 2B.`}
            </p>
            <button
              type="button"
              disabled={!allTabsOpened}
              onClick={() => {
                soundFx.playClick();
                onChangeStage("TANTANGAN");
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:bg-slate-300 text-white px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
            >
              <span>Lanjut ke Tantangan 2B</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Challenge 2B: 3-column Classification Board */
        <div className="rounded-2xl bg-white border border-[#E5D9C3] p-5 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-[#122B40]">
                Papan Klasifikasi Pembangunan Orde Baru
              </h3>
              <p className="text-xs text-[#475569]">
                Seret kartu informasi ke kolom yang sesuai, atau klik kartu lalu klik kolom tujuan.
              </p>
            </div>
            <span className="text-xs font-semibold text-[#64748B] tabular-nums">
              Ditempatkan: {Object.keys(placements).length}/{MISI_2_CARDS.length}
            </span>
          </div>

          {/* Unassigned Pool */}
          {unassignedCards.length > 0 && (
            <div className="rounded-xl bg-[#FAF5E8] border border-[#E5D9C3] p-3.5 space-y-2">
              <p className="text-xs font-bold text-[#64748B]">
                Kartu Informasi ({unassignedCards.length} tersisa):
              </p>
              <div className="flex flex-wrap gap-2">
                {unassignedCards.map((card) => {
                  const isSelected = selectedCardId === card.id;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      draggable={!submitted}
                      onDragStart={(e) => {
                        e.dataTransfer.setData("text/plain", card.id);
                      }}
                      onClick={() => {
                        soundFx.playClick();
                        setSelectedCardId(isSelected ? null : card.id);
                      }}
                      className={`rounded-lg border px-3 py-2 text-xs sm:text-sm font-semibold transition-all cursor-grab active:cursor-grabbing ${
                        isSelected
                          ? "border-amber-600 bg-amber-100 text-[#122B40] ring-2 ring-amber-400"
                          : "border-[#D9CBB2] bg-white text-[#122B40] hover:border-amber-600 shadow-sm"
                      }`}
                    >
                      {card.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3 Classification Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CATEGORIES.map((cat) => {
              const itemsInCol = shuffledCards.filter((c) => placements[c.id] === cat);
              return (
                <div
                  key={cat}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const cardId = e.dataTransfer.getData("text/plain");
                    if (cardId) assignCardToCategory(cardId, cat);
                  }}
                  onClick={() => {
                    if (selectedCardId) {
                      assignCardToCategory(selectedCardId, cat);
                    }
                  }}
                  className={`min-h-[220px] rounded-xl border-2 p-3.5 flex flex-col gap-2.5 transition-colors ${
                    selectedCardId
                      ? "border-dashed border-amber-500 bg-amber-50/40 cursor-pointer"
                      : "border-[#D9CBB2] bg-[#FAF5E8]/40"
                  }`}
                >
                  <div className="flex items-center justify-between pb-2 border-b border-[#E5D9C3]">
                    <h4 className="text-sm font-bold text-[#122B40]">{cat}</h4>
                    <span className="text-xs font-semibold text-[#64748B] tabular-nums">
                      {itemsInCol.length} kartu
                    </span>
                  </div>

                  {itemsInCol.length === 0 ? (
                    <div className="flex-1 flex items-center justify-center text-center text-xs text-slate-400 px-2">
                      {selectedCardId
                        ? "Klik di sini untuk memasukkan kartu"
                        : "Letakkan kartu kategori " + cat}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {itemsInCol.map((card) => {
                        const isCorrect = submitted && card.category === cat;
                        const isWrong = submitted && card.category !== cat;
                        return (
                          <div
                            key={card.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (!submitted) removeCard(card.id);
                            }}
                            className={`rounded-lg border p-2.5 text-xs font-semibold flex items-center justify-between gap-2 ${
                              isCorrect
                                ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                                : isWrong
                                  ? "border-red-500 bg-red-50 text-red-900"
                                  : "border-[#D9CBB2] bg-white text-[#122B40] hover:bg-slate-50 cursor-pointer"
                            }`}
                          >
                            <span>{card.label}</span>
                            {submitted ? (
                              isCorrect ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                              ) : (
                                <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                              )
                            ) : (
                              <span className="text-[11px] text-slate-400">lepas</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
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
                    ? "Mantap! Nilai minimal 70% terpenuhi. Misi 3 – Era Perubahan (Reformasi) kini terbuka!"
                    : "Masih ada kartu yang kurang tepat. Capai minimal 70% untuk membuka Misi 3!"}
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
                    <span>Selesai & Buka Misi 3</span>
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
                  disabled={Object.keys(placements).length < MISI_2_CARDS.length}
                  onClick={handleCheck}
                  className="rounded-xl bg-amber-600 hover:bg-amber-700 disabled:bg-slate-300 text-white px-6 py-2.5 text-sm font-bold transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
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
