import React, { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Star,
  BookOpen,
  Building2,
  Users,
  Compass,
} from "lucide-react";
import {
  MISI_3_QUESTIONS,
  MISI_3_TOPICS,
  MissionStage,
  NARRATIONS,
  getStarsForScore,
} from "../../data/gameData";
import { NarrationBar, ReformasiSceneSvg } from "../HistoricalIllustrations";
import { soundFx } from "../../utils/soundFx";

interface Mission3Props {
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

export function Mission3Reformasi({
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
}: Mission3Props) {
  const [readTopics, setReadTopics] = useState<string[]>(["infrastruktur"]);
  const [activeTopicId, setActiveTopicId] = useState<"infrastruktur" | "sdm" | "visi2045">(
    "infrastruktur"
  );

  // Quiz state
  const [answers, setAnswers] = useState<Record<number, "A" | "B" | "C" | "D">>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const allRead = readTopics.length === MISI_3_TOPICS.length;
  const activeTopic =
    MISI_3_TOPICS.find((t) => t.id === activeTopicId) || MISI_3_TOPICS[0];

  const handleOpenTopic = (id: "infrastruktur" | "sdm" | "visi2045") => {
    soundFx.playClick();
    setActiveTopicId(id);
    if (!readTopics.includes(id)) {
      setReadTopics((prev) => [...prev, id]);
    }
  };

  const handleSelectOption = (questionId: number, key: "A" | "B" | "C" | "D") => {
    if (submitted) return;
    soundFx.playSnap();
    setAnswers((prev) => ({ ...prev, [questionId]: key }));
  };

  const handleCheck = () => {
    let correct = 0;
    for (const q of MISI_3_QUESTIONS) {
      if (answers[q.id] === q.correctKey) {
        correct += 1;
      }
    }
    const pct = Math.round((correct / MISI_3_QUESTIONS.length) * 100);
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
    setAnswers({});
    setSubmitted(false);
    setScore(0);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white border border-[#E5D9C3] px-4 py-3">
        <div>
          <p className="text-xs font-semibold text-emerald-700">
            Misi 3 · Masa Reformasi (1998–Sekarang)
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-[#122B40]">
            {stage === "MATERI"
              ? "3A. Pendalaman Materi: Era Perubahan & Pembangunan Modern"
              : "3B. Tantangan: Tentukan Arah Pembangunan!"}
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
              3A. Materi ({readTopics.length}/3)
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
              3B. Tantangan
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
        text={stage === "MATERI" ? NARRATIONS.misi3A : NARRATIONS.misi3B}
        isPlaying={isNarrating}
        isLoading={isLoadingNarration}
        isMuted={isMuted}
        onPlay={() => onPlayNarration(stage === "MATERI" ? NARRATIONS.misi3A : NARRATIONS.misi3B)}
        onStop={onStopNarration}
      />

      {stage === "MATERI" ? (
        <div className="rounded-2xl bg-white border border-[#E5D9C3] p-5 space-y-5 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5">
              <ReformasiSceneSvg className="w-full h-48 rounded-xl border border-[#E5D9C3]" />
            </div>
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold text-[#64748B]">
                Klik ketiga ikon fokus pembangunan Reformasi untuk membaca materi lengkap:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {MISI_3_TOPICS.map((topic) => {
                  const isActive = topic.id === activeTopicId;
                  const isRead = readTopics.includes(topic.id);
                  const Icon =
                    topic.id === "infrastruktur"
                      ? Building2
                      : topic.id === "sdm"
                        ? Users
                        : Compass;

                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => handleOpenTopic(topic.id)}
                      className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                        isActive
                          ? "border-emerald-600 bg-emerald-50/70 shadow-sm"
                          : "border-[#E5D9C3] bg-[#FAF5E8]/60 hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Icon className="w-5 h-5 text-emerald-700 shrink-0" />
                        <span className="text-xs sm:text-sm font-bold text-[#122B40]">
                          {topic.id === "infrastruktur"
                            ? "Infrastruktur"
                            : topic.id === "sdm"
                              ? "SDM"
                              : "Visi 2045"}
                        </span>
                      </div>
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          isRead ? "text-emerald-600" : "text-slate-300"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#E5D9C3] bg-[#FAF5E8]/50 p-5 space-y-3">
            <div className="text-xs font-semibold text-emerald-700">{activeTopic.tagline}</div>
            <h3 className="text-lg font-bold text-[#122B40]">{activeTopic.title}</h3>
            <p className="text-sm text-[#2A4158] leading-relaxed">{activeTopic.summary}</p>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              {activeTopic.highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-lg bg-white border border-[#E5D9C3] p-3 text-xs sm:text-sm font-medium text-[#122B40]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#F1E8D6]">
            <p className="text-xs text-[#475569]">
              {allRead
                ? "Semua materi Reformasi telah dipelajari. Siap menjawab kuis!"
                : `Baca ${3 - readTopics.length} topik lagi untuk membuka Kuis 3B.`}
            </p>
            <button
              type="button"
              disabled={!allRead}
              onClick={() => {
                soundFx.playClick();
                onChangeStage("TANTANGAN");
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
            >
              <span>Lanjut ke Tantangan 3B</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Challenge 3B: Multiple Choice Quiz */
        <div className="rounded-2xl bg-white border border-[#E5D9C3] p-5 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-[#122B40]">
                Kuis Pilihan Ganda: Arah Pembangunan Reformasi
              </h3>
              <p className="text-xs text-[#475569]">
                Pilih satu jawaban yang paling tepat untuk setiap pertanyaan.
              </p>
            </div>
            <span className="text-xs font-semibold text-[#64748B] tabular-nums">
              Terjawab: {Object.keys(answers).length}/{MISI_3_QUESTIONS.length}
            </span>
          </div>

          <div className="space-y-4">
            {MISI_3_QUESTIONS.map((q) => {
              const userAns = answers[q.id];
              const isCorrect = submitted && userAns === q.correctKey;
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-[#E5D9C3] bg-[#FAF5E8]/40 p-4 space-y-3"
                >
                  <p className="text-sm sm:text-base font-bold text-[#122B40]">
                    {q.id}. {q.question}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt) => {
                      const selected = userAns === opt.key;
                      const showRight = submitted && opt.key === q.correctKey;
                      const showWrong = submitted && selected && opt.key !== q.correctKey;

                      return (
                        <button
                          key={opt.key}
                          type="button"
                          disabled={submitted}
                          onClick={() => handleSelectOption(q.id, opt.key)}
                          className={`text-left rounded-lg border px-3.5 py-2.5 text-xs sm:text-sm font-medium transition-all flex items-start justify-between gap-2 cursor-pointer disabled:cursor-default ${
                            showRight
                              ? "border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold"
                              : showWrong
                                ? "border-red-500 bg-red-50 text-red-900"
                                : selected
                                  ? "border-emerald-600 bg-emerald-50/70 text-[#122B40] ring-1 ring-emerald-500"
                                  : "border-[#D9CBB2] bg-white hover:border-[#122B40] text-[#2A4158]"
                          }`}
                        >
                          <span>
                            <strong className="mr-1.5">{opt.key}.</strong>
                            {opt.text}
                          </span>
                          {showRight && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          )}
                          {showWrong && (
                            <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <p
                      className={`text-xs rounded-lg px-3 py-2 ${
                        isCorrect
                          ? "bg-emerald-100/70 text-emerald-900"
                          : "bg-amber-100/70 text-amber-900"
                      }`}
                    >
                      <strong>Pembahasan:</strong> {q.explanation}
                    </p>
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
                    ? "Hebat! Kamu menguasai arah pembangunan masa Reformasi. Misi 4 – Peneliti Sejarah kini terbuka!"
                    : "Capai minimal 70% untuk membuka Misi 4. Periksa kembali jawabanmu dan coba lagi!"}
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
                    <span>Selesai & Buka Misi 4</span>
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
              <button
                type="button"
                disabled={Object.keys(answers).length < MISI_3_QUESTIONS.length}
                onClick={handleCheck}
                className="rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white px-6 py-2.5 text-sm font-bold transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
              >
                Periksa Jawaban
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
