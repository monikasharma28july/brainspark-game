import React, { useState } from 'react';
import { Lightbulb, ArrowRight, Star, Sparkles, Home, RotateCcw, BookOpen } from 'lucide-react';
import { UI } from '../data/translations';
import { sound } from '../utils/sound';

export default function PuzzlePlayer({
  puzzles,
  sessionTitle,
  lang,
  muted,
  onPuzzleSolved,
  onSessionComplete,
  onExit,
}) {
  const [index, setIndex] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [wrongIndices, setWrongIndices] = useState([]);
  const [solvedStars, setSolvedStars] = useState(null); // null while solving, 1-3 once solved
  const [sessionStars, setSessionStars] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);
  const [finished, setFinished] = useState(false);

  const puzzle = puzzles[index];
  if (!puzzle) return null;

  const catInfo = UI.categories[puzzle.category];

  const handleToggleHint = () => {
    if (!showHint) {
      sound.hint(muted);
      setShowHint(true);
    }
  };

  const handleOptionClick = (optIdx) => {
    if (solvedStars !== null) return;

    if (optIdx === puzzle.correctIndex) {
      // Calculate stars: 3 if first try & no hint, 2 if 1 mistake or hint, 1 otherwise
      const penalty = wrongIndices.length + (showHint ? 1 : 0);
      const stars = Math.max(1, 3 - penalty);
      const xpGain = stars * 15;

      sound.correct(muted);
      setSolvedStars(stars);
      setSessionStars((s) => s + stars);
      setSessionXp((x) => x + xpGain);
      onPuzzleSolved(puzzle.id, stars, xpGain);
    } else {
      if (!wrongIndices.includes(optIdx)) {
        sound.wrong(muted);
        setWrongIndices((prev) => [...prev, optIdx]);
      }
    }
  };

  const handleNext = () => {
    sound.tap(muted);
    if (index + 1 < puzzles.length) {
      setIndex((i) => i + 1);
      setShowHint(false);
      setWrongIndices([]);
      setSolvedStars(null);
    } else {
      sound.celebrate(muted);
      setFinished(true);
      onSessionComplete();
    }
  };

  const handleReplay = () => {
    sound.tap(muted);
    setIndex(0);
    setShowHint(false);
    setWrongIndices([]);
    setSolvedStars(null);
    setSessionStars(0);
    setSessionXp(0);
    setFinished(false);
  };

  if (finished) {
    const maxStars = puzzles.length * 3;
    return (
      <div className="p-5 pb-12 animate-popIn">
        <div className="bg-white rounded-3xl border border-amber-200 shadow-xl p-6 text-center space-y-5">
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-amber-300 to-orange-400 flex items-center justify-center text-4xl shadow-md">
            🏆
          </div>

          <div>
            <h2 className="text-2xl font-black text-slate-800">{UI.sessionComplete[lang]}</h2>
            <p className="text-sm font-bold text-indigo-600 mt-1">{sessionTitle}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
              <div className="flex items-center justify-center gap-1 text-2xl font-black text-amber-600">
                <Star className="w-6 h-6 fill-amber-500 text-amber-500" />
                {sessionStars}/{maxStars}
              </div>
              <div className="text-xs font-extrabold text-amber-800 mt-1">
                {UI.starsEarned[lang]}
              </div>
            </div>

            <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-4">
              <div className="flex items-center justify-center gap-1 text-2xl font-black text-indigo-600">
                <Sparkles className="w-6 h-6 text-indigo-500" />
                +{sessionXp}
              </div>
              <div className="text-xs font-extrabold text-indigo-800 mt-1">
                {UI.xpEarned[lang]}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <button
              onClick={handleReplay}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-sm active:scale-95 transition"
            >
              <RotateCcw className="w-4 h-4" />
              {UI.playAgain[lang]}
            </button>
            <button
              onClick={onExit}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm shadow-md active:scale-95 transition"
            >
              <Home className="w-4 h-4" />
              {UI.backHome[lang]}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 pb-12 space-y-4 animate-fadeIn">
      {/* Top progress & meta */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-extrabold text-slate-500">
          <span className="truncate max-w-[65%]">{sessionTitle}</span>
          <span>
            {index + 1} / {puzzles.length}
          </span>
        </div>
        <div className="h-2.5 bg-amber-100 rounded-full overflow-hidden border border-amber-200/70">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-sky-500 rounded-full transition-all duration-300"
            style={{ width: `${((index + (solvedStars ? 1 : 0)) / puzzles.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Puzzle Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-md p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-extrabold border border-indigo-100">
            <span>{catInfo.emoji}</span>
            <span>{catInfo[lang]}</span>
          </span>
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${
              puzzle.difficulty === 'kids'
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-amber-50 text-amber-700 border border-amber-200'
            }`}
          >
            {puzzle.difficulty === 'kids' ? UI.kidsTag[lang] : UI.proTag[lang]}
          </span>
        </div>

        <div>
          <h2 className="text-lg font-black text-slate-800">{puzzle.title[lang]}</h2>
          <p className="text-[15px] font-bold text-slate-700 mt-1.5 leading-relaxed">
            {puzzle.question[lang]}
          </p>
        </div>

        {/* Visual Sequence / Scene */}
        {puzzle.visual && (
          <div className="flex flex-wrap items-center justify-center gap-2 bg-amber-50/80 border border-amber-200/70 rounded-2xl p-3.5">
            {puzzle.visual.items.map((item, idx) => (
              <div
                key={idx}
                className={`min-w-[44px] h-11 px-2.5 rounded-xl flex items-center justify-center font-black text-base ${
                  item === '❓' || item.includes('❓')
                    ? 'bg-indigo-600 text-white shadow-sm animate-pulse'
                    : item === '+' || item === '=' || item === '|'
                      ? 'text-slate-500 font-extrabold text-lg bg-transparent min-w-[20px] px-1'
                      : 'bg-white text-slate-800 border border-amber-200 shadow-xs'
                }`}
              >
                {item}
              </div>
            ))}
          </div>
        )}

        {/* Answer Options */}
        <div className="space-y-2.5 pt-1">
          {puzzle.options.map((opt, optIdx) => {
            const isCorrect = optIdx === puzzle.correctIndex;
            const isWrong = wrongIndices.includes(optIdx);
            const showAsCorrect = solvedStars !== null && isCorrect;

            let btnStyle =
              'bg-slate-50 hover:bg-indigo-50/70 border-slate-200 text-slate-800';
            if (showAsCorrect) {
              btnStyle =
                'bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-200';
            } else if (isWrong) {
              btnStyle = 'bg-rose-50 border-rose-300 text-rose-700 opacity-75';
            }

            return (
              <button
                key={optIdx}
                onClick={() => handleOptionClick(optIdx)}
                disabled={solvedStars !== null || isWrong}
                className={`w-full text-left px-4 py-3.5 rounded-2xl border-2 font-extrabold text-sm transition active:scale-[0.98] flex items-center justify-between gap-2 ${btnStyle}`}
              >
                <span>{opt[lang]}</span>
                {showAsCorrect && <span className="text-lg">✅</span>}
                {isWrong && <span className="text-base">❌</span>}
              </button>
            );
          })}
        </div>

        {/* Gentle wrong feedback */}
        {wrongIndices.length > 0 && solvedStars === null && (
          <p className="text-xs font-extrabold text-rose-600 text-center animate-fadeIn">
            {UI.tryAgain[lang]}
          </p>
        )}

        {/* Hint Button / Box */}
        {solvedStars === null && (
          <div className="pt-1">
            {!showHint ? (
              <button
                onClick={handleToggleHint}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-700 bg-amber-50 hover:bg-amber-100 px-3.5 py-2 rounded-xl border border-amber-200 transition"
              >
                <Lightbulb className="w-4 h-4 text-amber-500" />
                {UI.hintBtn[lang]}
              </button>
            ) : (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 text-xs font-bold text-amber-900 animate-fadeIn">
                <div className="flex items-center gap-1.5 font-black text-amber-700 mb-1">
                  <Lightbulb className="w-4 h-4" />
                  {UI.hintLabel[lang]}
                </div>
                {puzzle.hint[lang]}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Solved Educational "Did You Know?" Card */}
      {solvedStars !== null && (
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-300 rounded-3xl p-5 shadow-md space-y-3 animate-popIn">
          <div className="flex items-center justify-between">
            <span className="text-base font-black text-emerald-800">
              🎉 {UI.correctShout[lang]}
            </span>
            <div className="flex items-center gap-1">
              {[1, 2, 3].map((s) => (
                <Star
                  key={s}
                  className={`w-5 h-5 ${
                    s <= solvedStars
                      ? 'fill-amber-400 text-amber-500'
                      : 'text-slate-300 fill-slate-200'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="bg-white/90 rounded-2xl p-3.5 border border-emerald-200/80">
            <div className="flex items-center gap-1.5 text-xs font-black text-teal-700 mb-1">
              <BookOpen className="w-4 h-4" />
              {UI.didYouKnow[lang]}
            </div>
            <p className="text-xs font-bold text-slate-700 leading-relaxed">
              {puzzle.fact[lang]}
            </p>
          </div>

          <button
            onClick={handleNext}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-md active:scale-[0.98] transition"
          >
            <span>
              {index + 1 < puzzles.length ? UI.nextPuzzle[lang] : UI.finishSet[lang]}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
