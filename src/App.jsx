import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HomeScreen from './components/HomeScreen';
import PuzzlePlayer from './components/PuzzlePlayer';
import { BadgesModal, PrivacyModal } from './components/Modals';
import { PUZZLES, CHAPTERS, getDailyPuzzles } from './data/puzzles';
import { UI } from './data/translations';
import { loadProgress, saveProgress, getTodayKey } from './utils/storage';
import { sound } from './utils/sound';

export default function App() {
  const [progress, setProgress] = useState(() => loadProgress());
  const [activeSession, setActiveSession] = useState(null); // { title, puzzles, isDaily }
  const [showBadges, setShowBadges] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const lang = progress.lang;
  const muted = progress.muted;
  const todayKey = getTodayKey();
  const dailyDoneToday = progress.dailyCompletedDates.includes(todayKey);

  const totalStars = Object.values(progress.completedLevels).reduce((a, b) => a + b, 0);

  const handleToggleLang = () => {
    sound.tap(muted);
    setProgress((prev) => ({
      ...prev,
      lang: prev.lang === 'en' ? 'hi' : 'en',
    }));
  };

  const handleToggleMute = () => {
    setProgress((prev) => ({
      ...prev,
      muted: !prev.muted,
    }));
  };

  const handleChangeAgeMode = (mode) => {
    sound.tap(muted);
    setProgress((prev) => ({
      ...prev,
      ageMode: mode,
    }));
  };

  const handleStartDaily = () => {
    sound.tap(muted);
    setActiveSession({
      title: UI.dailyBoost[lang],
      puzzles: getDailyPuzzles(todayKey),
      isDaily: true,
    });
  };

  const handleStartChapter = (chapterId) => {
    sound.tap(muted);
    const chapter = CHAPTERS.find((c) => c.id === chapterId);
    const filtered = PUZZLES.filter(
      (p) =>
        p.chapter === chapterId &&
        (progress.ageMode === 'all' || p.difficulty === progress.ageMode)
    );
    if (filtered.length === 0) return;
    setActiveSession({
      title: chapter.title[lang],
      puzzles: filtered,
      isDaily: false,
    });
  };

  const handleStartCategory = (catKey) => {
    sound.tap(muted);
    const filtered = PUZZLES.filter(
      (p) =>
        p.category === catKey &&
        (progress.ageMode === 'all' || p.difficulty === progress.ageMode)
    );
    if (filtered.length === 0) return;
    setActiveSession({
      title: UI.categories[catKey][lang],
      puzzles: filtered,
      isDaily: false,
    });
  };

  const handlePuzzleSolved = (puzzleId, stars, xpGain) => {
    setProgress((prev) => {
      const prevStars = prev.completedLevels[puzzleId] || 0;
      const bestStars = Math.max(prevStars, stars);
      return {
        ...prev,
        xp: prev.xp + xpGain,
        completedLevels: {
          ...prev.completedLevels,
          [puzzleId]: bestStars,
        },
      };
    });
  };

  const handleSessionComplete = () => {
    if (activeSession?.isDaily) {
      setProgress((prev) => {
        if (prev.dailyCompletedDates.includes(todayKey)) return prev;
        return {
          ...prev,
          streak: prev.streak + 1,
          lastDailyDate: todayKey,
          dailyCompletedDates: [...prev.dailyCompletedDates, todayKey],
        };
      });
    }
  };

  const handleResetProgress = () => {
    setProgress({
      lang: progress.lang,
      muted: progress.muted,
      ageMode: 'all',
      xp: 0,
      streak: 0,
      lastDailyDate: null,
      completedLevels: {},
      dailyCompletedDates: [],
    });
    setActiveSession(null);
  };

  return (
    <div className="min-h-screen bg-[#FFF9F0] flex justify-center">
      {/* Mobile-first app container */}
      <div className="w-full max-w-[480px] min-h-screen bg-[#FFF9F0] sm:border-x sm:border-amber-200/70 sm:shadow-xl flex flex-col">
        <Header
          lang={lang}
          onToggleLang={handleToggleLang}
          muted={muted}
          onToggleMute={handleToggleMute}
          xp={progress.xp}
          totalStars={totalStars}
          onOpenBadges={() => {
            sound.tap(muted);
            setShowBadges(true);
          }}
          onOpenPrivacy={() => {
            sound.tap(muted);
            setShowPrivacy(true);
          }}
          onGoHome={() => {
            sound.tap(muted);
            setActiveSession(null);
          }}
          showBack={Boolean(activeSession)}
        />

        <div className="flex-1">
          {activeSession ? (
            <PuzzlePlayer
              puzzles={activeSession.puzzles}
              sessionTitle={activeSession.title}
              lang={lang}
              muted={muted}
              onPuzzleSolved={handlePuzzleSolved}
              onSessionComplete={handleSessionComplete}
              onExit={() => {
                sound.tap(muted);
                setActiveSession(null);
              }}
            />
          ) : (
            <HomeScreen
              lang={lang}
              ageMode={progress.ageMode}
              onChangeAgeMode={handleChangeAgeMode}
              progress={progress}
              dailyDoneToday={dailyDoneToday}
              onStartDaily={handleStartDaily}
              onStartChapter={handleStartChapter}
              onStartCategory={handleStartCategory}
            />
          )}
        </div>

        {showBadges && (
          <BadgesModal
            lang={lang}
            progress={progress}
            onClose={() => setShowBadges(false)}
          />
        )}

        {showPrivacy && (
          <PrivacyModal
            lang={lang}
            onClose={() => setShowPrivacy(false)}
            onResetProgress={handleResetProgress}
          />
        )}
      </div>
    </div>
  );
}
