import React, { useEffect, useState } from "react";
import { ArrowLeft, Volume2, VolumeX } from "lucide-react";
import {
  MISSIONS,
  MissionId,
  MissionStage,
  NARRATIONS,
  ScreenState,
} from "./data/gameData";
import { TitleScreen } from "./components/TitleScreen";
import { DashboardMap, MissionProgress } from "./components/DashboardMap";
import { Mission1OrdeLama } from "./components/missions/Mission1OrdeLama";
import { Mission2OrdeBaru } from "./components/missions/Mission2OrdeBaru";
import { Mission3Reformasi } from "./components/missions/Mission3Reformasi";
import { Mission4Comparison } from "./components/missions/Mission4Comparison";
import { Mission5Future, ReflectionAnswers } from "./components/missions/Mission5Future";
import { ResultScreen } from "./components/ResultScreen";
import { TimelineModal } from "./components/HistoricalIllustrations";
import { narration } from "./utils/narration";
import { soundFx } from "./utils/soundFx";

const INITIAL_PROGRESS: Record<MissionId, MissionProgress> = {
  1: { completed: false, score: 0 },
  2: { completed: false, score: 0 },
  3: { completed: false, score: 0 },
  4: { completed: false, score: 0 },
  5: { completed: false, score: 0 },
};

const INITIAL_REFLECTIONS: ReflectionAnswers = {
  q1: "",
  q2: "",
  q3: "",
};

const STORAGE_KEY = "jelajah_pembangunan_indonesia_v1";

export default function App() {
  const [screen, setScreen] = useState<ScreenState>("TITLE");
  const [activeMission, setActiveMission] = useState<MissionId>(1);
  const [missionStage, setMissionStage] = useState<MissionStage>("MATERI");
  const [progress, setProgress] = useState<Record<MissionId, MissionProgress>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { progress?: Record<MissionId, MissionProgress> };
        if (parsed.progress) return parsed.progress;
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_PROGRESS;
  });
  const [reflections, setReflections] = useState<ReflectionAnswers>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { reflections?: ReflectionAnswers };
        if (parsed.reflections) return parsed.reflections;
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_REFLECTIONS;
  });

  const [timelineOpen, setTimelineOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [narrationState, setNarrationState] = useState({
    isPlaying: false,
    isLoading: false,
    activeText: null as string | null,
  });

  useEffect(() => {
    return narration.subscribe(setNarrationState);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ progress, reflections }));
    } catch {
      // Ignore storage errors
    }
  }, [progress, reflections]);

  const unlockedUpTo: MissionId = (() => {
    if (progress[4].completed) return 5;
    if (progress[3].completed) return 4;
    if (progress[2].completed) return 3;
    if (progress[1].completed) return 2;
    return 1;
  })();

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    soundFx.setMuted(next);
    narration.setMuted(next);
  };

  const handleStartAdventure = () => {
    soundFx.playOpeningJingle();
    setScreen("DASHBOARD");
    if (!isMuted) {
      narration.play(NARRATIONS.dashboard);
    }
  };

  const handleSelectMission = (id: MissionId) => {
    setActiveMission(id);
    setMissionStage("MATERI");
    setScreen("MISSION");
    const introMap: Record<MissionId, string> = {
      1: NARRATIONS.misi1A,
      2: NARRATIONS.misi2A,
      3: NARRATIONS.misi3A,
      4: NARRATIONS.misi4A,
      5: NARRATIONS.misi5A,
    };
    if (!isMuted) {
      narration.play(introMap[id]);
    }
  };

  const handleChangeMissionStage = (nextStage: MissionStage) => {
    setMissionStage(nextStage);
    const narrationMap: Record<MissionId, { MATERI: string; TANTANGAN: string }> = {
      1: { MATERI: NARRATIONS.misi1A, TANTANGAN: NARRATIONS.misi1B },
      2: { MATERI: NARRATIONS.misi2A, TANTANGAN: NARRATIONS.misi2B },
      3: { MATERI: NARRATIONS.misi3A, TANTANGAN: NARRATIONS.misi3B },
      4: { MATERI: NARRATIONS.misi4A, TANTANGAN: NARRATIONS.misi4B },
      5: { MATERI: NARRATIONS.misi5A, TANTANGAN: NARRATIONS.misi5B },
    };
    if (!isMuted) {
      narration.play(narrationMap[activeMission][nextStage]);
    }
  };

  const handleMissionComplete = (id: MissionId, score: number) => {
    setProgress((prev) => ({
      ...prev,
      [id]: {
        completed: true,
        score: Math.max(prev[id].score, score),
      },
    }));

    if (id < 5) {
      setScreen("DASHBOARD");
      if (!isMuted) {
        narration.play(NARRATIONS.dashboard);
      }
    } else {
      setScreen("RESULT");
      if (!isMuted) {
        narration.play(NARRATIONS.result);
      }
    }
  };

  const handleRestartGame = () => {
    narration.stop();
    setProgress(INITIAL_PROGRESS);
    setReflections(INITIAL_REFLECTIONS);
    setActiveMission(1);
    setMissionStage("MATERI");
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setScreen("TITLE");
  };

  const activeMissionMeta = MISSIONS.find((m) => m.id === activeMission) || MISSIONS[0];

  return (
    <>
      {screen === "TITLE" && (
        <TitleScreen
          onStart={handleStartAdventure}
          onOpenTimeline={() => setTimelineOpen(true)}
          onPlayNarration={(t) => narration.play(t)}
          isNarrating={narrationState.isPlaying}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
        />
      )}

      {screen === "DASHBOARD" && (
        <DashboardMap
          progress={progress}
          unlockedUpTo={unlockedUpTo}
          onSelectMission={handleSelectMission}
          onOpenTimeline={() => setTimelineOpen(true)}
          onViewResult={() => {
            setScreen("RESULT");
            if (!isMuted) narration.play(NARRATIONS.result);
          }}
          onBackToTitle={() => {
            narration.stop();
            setScreen("TITLE");
          }}
          onPlayNarration={(t) => narration.play(t)}
          onStopNarration={() => narration.stop()}
          isNarrating={narrationState.isPlaying}
          isLoadingNarration={narrationState.isLoading}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
        />
      )}

      {screen === "MISSION" && (
        <div className="min-h-screen bg-[#FAF5E8] text-[#122B40] flex flex-col">
          {/* Compact Mission Header */}
          <header className="bg-[#122B40] text-white px-4 sm:px-6 py-3 border-b border-[#244664]">
            <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    narration.stop();
                    setScreen("DASHBOARD");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Peta Misi</span>
                </button>
                <span className="text-sm sm:text-base font-bold truncate">
                  {activeMissionMeta.fullTitle}
                </span>
              </div>

              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? "Aktifkan suara" : "Matikan suara"}
                className="rounded-lg bg-white/10 hover:bg-white/20 p-2 transition-colors cursor-pointer shrink-0"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
          </header>

          <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-5">
            {activeMission === 1 && (
              <Mission1OrdeLama
                stage={missionStage}
                onChangeStage={handleChangeMissionStage}
                onComplete={(score) => handleMissionComplete(1, score)}
                onBackToMap={() => {
                  narration.stop();
                  setScreen("DASHBOARD");
                }}
                onOpenTimeline={() => setTimelineOpen(true)}
                onPlayNarration={(t) => narration.play(t)}
                onStopNarration={() => narration.stop()}
                isNarrating={narrationState.isPlaying}
                isLoadingNarration={narrationState.isLoading}
                isMuted={isMuted}
              />
            )}

            {activeMission === 2 && (
              <Mission2OrdeBaru
                stage={missionStage}
                onChangeStage={handleChangeMissionStage}
                onComplete={(score) => handleMissionComplete(2, score)}
                onBackToMap={() => {
                  narration.stop();
                  setScreen("DASHBOARD");
                }}
                onOpenTimeline={() => setTimelineOpen(true)}
                onPlayNarration={(t) => narration.play(t)}
                onStopNarration={() => narration.stop()}
                isNarrating={narrationState.isPlaying}
                isLoadingNarration={narrationState.isLoading}
                isMuted={isMuted}
              />
            )}

            {activeMission === 3 && (
              <Mission3Reformasi
                stage={missionStage}
                onChangeStage={handleChangeMissionStage}
                onComplete={(score) => handleMissionComplete(3, score)}
                onBackToMap={() => {
                  narration.stop();
                  setScreen("DASHBOARD");
                }}
                onOpenTimeline={() => setTimelineOpen(true)}
                onPlayNarration={(t) => narration.play(t)}
                onStopNarration={() => narration.stop()}
                isNarrating={narrationState.isPlaying}
                isLoadingNarration={narrationState.isLoading}
                isMuted={isMuted}
              />
            )}

            {activeMission === 4 && (
              <Mission4Comparison
                stage={missionStage}
                onChangeStage={handleChangeMissionStage}
                onComplete={(score) => handleMissionComplete(4, score)}
                onBackToMap={() => {
                  narration.stop();
                  setScreen("DASHBOARD");
                }}
                onOpenTimeline={() => setTimelineOpen(true)}
                onPlayNarration={(t) => narration.play(t)}
                onStopNarration={() => narration.stop()}
                isNarrating={narrationState.isPlaying}
                isLoadingNarration={narrationState.isLoading}
                isMuted={isMuted}
              />
            )}

            {activeMission === 5 && (
              <Mission5Future
                stage={missionStage}
                initialReflections={reflections}
                onChangeStage={handleChangeMissionStage}
                onComplete={(score, ans) => {
                  setReflections(ans);
                  handleMissionComplete(5, score);
                }}
                onBackToMap={() => {
                  narration.stop();
                  setScreen("DASHBOARD");
                }}
                onOpenTimeline={() => setTimelineOpen(true)}
                onPlayNarration={(t) => narration.play(t)}
                onStopNarration={() => narration.stop()}
                isNarrating={narrationState.isPlaying}
                isLoadingNarration={narrationState.isLoading}
                isMuted={isMuted}
              />
            )}
          </main>
        </div>
      )}

      {screen === "RESULT" && (
        <ResultScreen
          progress={progress}
          reflections={reflections}
          onRestart={handleRestartGame}
          onBackToDashboard={() => {
            narration.stop();
            setScreen("DASHBOARD");
          }}
          onOpenTimeline={() => setTimelineOpen(true)}
          onPlayNarration={(t) => narration.play(t)}
          onStopNarration={() => narration.stop()}
          isNarrating={narrationState.isPlaying}
          isLoadingNarration={narrationState.isLoading}
          isMuted={isMuted}
        />
      )}

      <TimelineModal open={timelineOpen} onClose={() => setTimelineOpen(false)} />
    </>
  );
}
