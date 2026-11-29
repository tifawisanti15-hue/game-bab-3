import React, { useState } from "react";
import {
  Lock,
  CheckCircle2,
  Star,
  Info,
  Target,
  HelpCircle,
  BookOpen,
  Award,
  Volume2,
  VolumeX,
  ArrowLeft,
  X,
  Play,
} from "lucide-react";
import {
  ASSETS,
  MISSIONS,
  MissionId,
  NARRATIONS,
  getStarsForScore,
} from "../data/gameData";
import { NarrationBar } from "./HistoricalIllustrations";
import { soundFx } from "../utils/soundFx";

export interface MissionProgress {
  completed: boolean;
  score: number;
}

interface DashboardMapProps {
  progress: Record<MissionId, MissionProgress>;
  unlockedUpTo: MissionId;
  onSelectMission: (id: MissionId) => void;
  onOpenTimeline: () => void;
  onViewResult: () => void;
  onBackToTitle: () => void;
  onPlayNarration: (text: string) => void;
  onStopNarration: () => void;
  isNarrating: boolean;
  isLoadingNarration: boolean;
  isMuted: boolean;
  onToggleMute: () => void;
}

type InfoModalType = "INFORMASI" | "TUJUAN" | "PETUNJUK" | null;

export function DashboardMap({
  progress,
  unlockedUpTo,
  onSelectMission,
  onOpenTimeline,
  onViewResult,
  onBackToTitle,
  onPlayNarration,
  onStopNarration,
  isNarrating,
  isLoadingNarration,
  isMuted,
  onToggleMute,
}: DashboardMapProps) {
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);

  const completedCount = MISSIONS.filter((m) => progress[m.id].completed).length;
  const totalStars = MISSIONS.reduce((sum, m) => {
    if (!progress[m.id].completed) return sum;
    return sum + getStarsForScore(progress[m.id].score);
  }, 0);

  const allCompleted = completedCount === 5;
  const avgScore = Math.round(
    MISSIONS.reduce((sum, m) => sum + (progress[m.id].completed ? progress[m.id].score : 0), 0) / 5
  );

  return (
    <div className="min-h-screen bg-[#FAF5E8] text-[#122B40] flex flex-col">
      {/* Compact Game HUD Header */}
      <header className="bg-[#122B40] text-white px-4 sm:px-6 py-3 border-b border-[#244664]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                onBackToTitle();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Beranda</span>
            </button>
            <h1 className="text-base sm:text-lg font-bold tracking-tight whitespace-nowrap">
              Peta Petualangan Indonesia
            </h1>
          </div>

          {/* Progress Readout */}
          <div className="flex items-center gap-4 text-xs sm:text-sm font-semibold tabular-nums">
            <span>Misi: {completedCount}/5</span>
            <span className="text-amber-300 flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-300" />
              <span>{totalStars}/15</span>
            </span>
            <span>Rata-rata: {avgScore}%</span>
          </div>

          {/* Quick Utility Buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                onOpenTimeline();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4" />
              <span>Peta Timeline</span>
            </button>
            {allCompleted && (
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onViewResult();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Award className="w-4 h-4" />
                <span>Hasil Akhir</span>
              </button>
            )}
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={isMuted ? "Aktifkan suara" : "Matikan suara"}
              className="rounded-lg bg-white/10 hover:bg-white/20 p-2 transition-colors cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Game Map Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-4 space-y-4">
        <NarrationBar
          text={NARRATIONS.dashboard}
          isPlaying={isNarrating}
          isLoading={isLoadingNarration}
          isMuted={isMuted}
          onPlay={() => onPlayNarration(NARRATIONS.dashboard)}
          onStop={onStopNarration}
        />

        {/* Uploaded Adventure Map Canvas with Interactive Mission Hotspots */}
        <div className="relative w-full rounded-2xl overflow-hidden border-2 border-[#D9CBB2] bg-[#F3EAD6] shadow-md">
          <div className="relative aspect-video w-full">
            <img
              src={ASSETS.adventureMap}
              alt="Peta Petualangan 5 Misi Jelajah Pembangunan Indonesia"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover select-none"
            />

            {/* Top-right interactive map buttons matching map layout */}
            <div className="absolute top-[3%] right-[2%] flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setInfoModal("INFORMASI");
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-white/95 hover:bg-white text-[#122B40] border border-[#D9CBB2] px-2.5 py-1.5 text-[11px] sm:text-xs font-bold shadow-sm cursor-pointer whitespace-nowrap"
              >
                <Info className="w-3.5 h-3.5 text-sky-600" />
                <span>INFORMASI</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setInfoModal("TUJUAN");
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-white/95 hover:bg-white text-[#122B40] border border-[#D9CBB2] px-2.5 py-1.5 text-[11px] sm:text-xs font-bold shadow-sm cursor-pointer whitespace-nowrap"
              >
                <Target className="w-3.5 h-3.5 text-red-600" />
                <span>TUJUAN</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setInfoModal("PETUNJUK");
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-white/95 hover:bg-white text-[#122B40] border border-[#D9CBB2] px-2.5 py-1.5 text-[11px] sm:text-xs font-bold shadow-sm cursor-pointer whitespace-nowrap"
              >
                <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
                <span>PETUNJUK</span>
              </button>
            </div>

            {/* 5 Interactive Mission Hotspots positioned on the map */}
            {MISSIONS.map((mission) => {
              const isUnlocked = mission.id <= unlockedUpTo;
              const status = progress[mission.id];
              const stars = status.completed ? getStarsForScore(status.score) : 0;

              return (
                <button
                  key={mission.id}
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => {
                    soundFx.playClick();
                    onSelectMission(mission.id);
                  }}
                  style={{
                    left: `${mission.mapPin.xPercent}%`,
                    top: `${mission.mapPin.yPercent}%`,
                  }}
                  aria-label={`${mission.fullTitle} ${
                    !isUnlocked
                      ? "(Terkunci)"
                      : status.completed
                        ? `(Selesai, skor ${status.score}%)`
                        : "(Terbuka, klik untuk mulai)"
                  }`}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 min-w-[48px] min-h-[48px] flex flex-col items-center transition-transform duration-150 ${
                    isUnlocked
                      ? "cursor-pointer hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
                      : "cursor-not-allowed opacity-80"
                  }`}
                >
                  <div
                    className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center border-2 border-white shadow-lg text-white font-extrabold text-sm sm:text-base ${
                      status.completed
                        ? "bg-emerald-600"
                        : isUnlocked
                          ? mission.badgeBg
                          : "bg-slate-600"
                    }`}
                  >
                    {!isUnlocked ? (
                      <Lock className="w-5 h-5" />
                    ) : status.completed ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : (
                      <span>{mission.id}</span>
                    )}
                  </div>
                  <div className="mt-1 px-2 py-0.5 rounded bg-[#122B40]/90 text-white text-[10px] sm:text-xs font-semibold shadow whitespace-nowrap">
                    Misi {mission.id}
                    {status.completed && ` · ${stars}★`}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Accessible Mission Sequence Strip + Explorer Team Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {MISSIONS.map((mission) => {
              const isUnlocked = mission.id <= unlockedUpTo;
              const status = progress[mission.id];
              const stars = status.completed ? getStarsForScore(status.score) : 0;

              return (
                <button
                  key={mission.id}
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => {
                    soundFx.playClick();
                    onSelectMission(mission.id);
                  }}
                  className={`text-left rounded-xl border p-3.5 flex flex-col justify-between transition-all ${
                    isUnlocked
                      ? "bg-white border-[#D9CBB2] hover:border-[#122B40] hover:shadow-md cursor-pointer"
                      : "bg-[#EFE7D4] border-[#E0D4BE] text-slate-500 cursor-not-allowed opacity-75"
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#64748B] tabular-nums">Misi {mission.id} · {mission.period}</span>
                      {!isUnlocked ? (
                        <Lock className="w-4 h-4 text-slate-500" />
                      ) : status.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Play className="w-4 h-4 text-amber-600 fill-amber-600" />
                      )}
                    </div>
                    <h2 className="text-sm font-bold text-[#122B40] leading-snug">
                      {mission.shortTitle}
                    </h2>
                    <p className="text-xs text-[#475569] line-clamp-2">{mission.subtitle}</p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-[#F1E8D6] flex items-center justify-between text-xs font-semibold tabular-nums">
                    {status.completed ? (
                      <>
                        <span className="text-emerald-700">Skor {status.score}%</span>
                        <span className="flex items-center gap-0.5 text-amber-600">
                          {[1, 2, 3].map((n) => (
                            <Star
                              key={n}
                              className={`w-3.5 h-3.5 ${
                                n <= stars ? "fill-amber-500 text-amber-500" : "text-slate-300"
                              }`}
                            />
                          ))}
                        </span>
                      </>
                    ) : isUnlocked ? (
                      <span className="text-[#B91C1C]">Siap Dijalankan</span>
                    ) : (
                      <span>Terkunci</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Student Explorers Avatar Card */}
          <div className="lg:col-span-3 rounded-xl border border-[#D9CBB2] bg-white p-3 flex items-center gap-3">
            <img
              src={ASSETS.studentsPhoto}
              alt="Tim Penjelajah Siswa"
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-lg object-cover shrink-0 border border-[#E5D9C3]"
            />
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#122B40]">Tim Penjelajah</p>
              <p className="text-xs text-[#475569] leading-snug mt-0.5">
                {allCompleted
                  ? "Semua 5 misi selesai! Buka halaman Hasil Akhir."
                  : `Selesaikan Misi ${unlockedUpTo} (nilai minimal 70%) untuk membuka jalur berikutnya.`}
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Info / Tujuan / Petunjuk Modal */}
      {infoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white border border-[#D9CBB2] shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#122B40] text-white">
              <h3 className="text-base font-bold">
                {infoModal === "INFORMASI"
                  ? "Informasi Permainan"
                  : infoModal === "TUJUAN"
                    ? "Tujuan Pembelajaran"
                    : "Petunjuk Bermain"}
              </h3>
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setInfoModal(null);
                }}
                aria-label="Tutup modal"
                className="rounded-lg bg-white/10 hover:bg-white/20 p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 text-sm text-[#2A4158] space-y-3 leading-relaxed">
              {infoModal === "INFORMASI" && (
                <>
                  <p>
                    <strong>Jelajah Pembangunan Indonesia</strong> adalah game edukasi interaktif
                    untuk mata pelajaran <strong>IPS Kelas IX (Tema 3 Bab 1)</strong>.
                  </p>
                  <p>
                    Game ini mengajak kamu menelusuri perkembangan pembangunan bangsa Indonesia dari
                    masa Orde Lama (1945–1965), Orde Baru (1966–1998), Reformasi (1998–sekarang),
                    hingga Visi Indonesia Emas 2045.
                  </p>
                </>
              )}
              {infoModal === "TUJUAN" && (
                <ul className="list-disc pl-5 space-y-2">
                  <li>Mengidentifikasi fokus dan jejak pembangunan pada masa Orde Lama, Orde Baru, dan Reformasi.</li>
                  <li>Mengelompokkan kebijakan, pencapaian, serta permasalahan pembangunan di tiap era.</li>
                  <li>Membandingkan dinamika pembangunan dan dampaknya terhadap masyarakat serta lingkungan.</li>
                  <li>Merumuskan kontribusi generasi muda menuju Visi Indonesia 2045.</li>
                </ul>
              )}
              {infoModal === "PETUNJUK" && (
                <ol className="list-decimal pl-5 space-y-2">
                  <li>Klik titik <strong>Misi 1</strong> pada peta atau kartu misi di bawah peta.</li>
                  <li>Setiap misi memiliki dua tahap: <strong>Pendalaman Materi (A)</strong> dan <strong>Tantangan (B)</strong>.</li>
                  <li>Pelajari semua materi terlebih dahulu sebelum mengerjakan tantangan.</li>
                  <li>Capai nilai minimal <strong>70%</strong> pada setiap tantangan untuk membuka misi berikutnya.</li>
                  <li>Kamu juga dapat membuka <strong>Peta Timeline</strong> kapan saja sebagai referensi belajar.</li>
                </ol>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
