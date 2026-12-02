import React from 'react';
import { Flame, Play, CheckCircle2, ChevronRight, Star } from 'lucide-react';
import { UI } from '../data/translations';
import { CHAPTERS, PUZZLES } from '../data/puzzles';

export default function HomeScreen({
  lang,
  ageMode,
  onChangeAgeMode,
  progress,
  dailyDoneToday,
  onStartDaily,
  onStartChapter,
  onStartCategory,
}) {
  const filterByMode = (list) =>
    ageMode === 'all' ? list : list.filter((p) => p.difficulty === ageMode);

  return (
    <main className="p-4 pb-10 space-y-6 animate-fadeIn">
      {/* Daily Brain Boost Card */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-500 to-sky-500 text-white p-5 shadow-lg shadow-indigo-200/80">
        <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-white/10 pointer-events-none" />
        <div className="absolute -right-2 bottom-2 text-6xl opacity-20 pointer-events-none">🧠</div>

        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-extrabold">
            <Flame className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
            {progress.streak} {UI.streakLabel[lang]}
          </span>
          {dailyDoneToday && (
            <span className="inline-flex items-center gap-1 bg-emerald-400/25 border border-emerald-200/40 px-2.5 py-1 rounded-full text-[11px] font-extrabold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {UI.solved[lang]}
            </span>
          )}
        </div>

        <h2 className="text-xl font-black tracking-tight">{UI.dailyBoost[lang]}</h2>
        <p className="text-xs text-indigo-100 font-semibold mt-0.5 mb-4 max-w-[85%]">
          {UI.dailySub[lang]}
        </p>

        <button
          onClick={onStartDaily}
          className="inline-flex items-center gap-2 bg-amber-300 hover:bg-amber-200 text-slate-900 font-black text-sm px-4 py-2.5 rounded-2xl shadow-md active:scale-95 transition"
        >
          <Play className="w-4 h-4 fill-slate-900" />
          {dailyDoneToday ? UI.dailyDone[lang] : UI.startDaily[lang]}
        </button>
      </section>

      {/* Age / Difficulty Selector */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            {UI.ageModeLabel[lang]}
          </h3>
        </div>
        <div className="grid grid-cols-3 gap-2 bg-amber-100/70 p-1.5 rounded-2xl border border-amber-200/80">
          {['all', 'kids', 'pro'].map((modeKey) => {
            const active = ageMode === modeKey;
            return (
              <button
                key={modeKey}
                onClick={() => onChangeAgeMode(modeKey)}
                className={`py-2 px-2 rounded-xl text-xs font-extrabold transition ${
                  active
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {UI.modes[modeKey][lang]}
              </button>
            );
          })}
        </div>
      </section>

      {/* Learning Chapters */}
      <section className="space-y-3">
        <h3 className="text-sm font-black text-slate-800">{UI.chaptersTitle[lang]}</h3>
        <div className="space-y-3">
          {CHAPTERS.map((chapter) => {
            const chapterPuzzles = filterByMode(
              PUZZLES.filter((p) => p.chapter === chapter.id)
            );
            const solvedCount = chapterPuzzles.filter(
              (p) => progress.completedLevels[p.id]
            ).length;
            const totalCount = chapterPuzzles.length;
            const earnedStars = chapterPuzzles.reduce(
              (sum, p) => sum + (progress.completedLevels[p.id] || 0),
              0
            );
            const pct = totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;

            return (
              <button
                key={chapter.id}
                onClick={() => onStartChapter(chapter.id)}
                disabled={totalCount === 0}
                className={`w-full text-left p-4 rounded-3xl border transition active:scale-[0.99] shadow-sm hover:shadow-md ${chapter.bgLight}`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-13 h-13 rounded-2xl bg-gradient-to-br ${chapter.color} flex items-center justify-center text-2xl shadow-sm shrink-0`}
                  >
                    {chapter.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-black text-slate-800 text-base truncate">
                        {chapter.title[lang]}
                      </h4>
                      <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
                    </div>
                    <p className="text-xs font-semibold text-slate-600 truncate">
                      {chapter.subtitle[lang]}
                    </p>
                    <div className="mt-2.5 flex items-center gap-2">
                      <div className="flex-1 h-2 bg-white/80 rounded-full overflow-hidden border border-black/5">
                        <div
                          className={`h-full bg-gradient-to-r ${chapter.color} rounded-full transition-all duration-500`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-[11px] font-extrabold text-slate-700 whitespace-nowrap">
                        {solvedCount}/{totalCount}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-[11px] font-extrabold text-amber-700">
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                        {earnedStars}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quick Practice by Skill */}
      <section className="space-y-3">
        <h3 className="text-sm font-black text-slate-800">{UI.quickCategories[lang]}</h3>
        <div className="grid grid-cols-2 gap-2.5">
          {Object.entries(UI.categories).map(([catKey, catInfo]) => {
            const count = filterByMode(
              PUZZLES.filter((p) => p.category === catKey)
            ).length;
            return (
              <button
                key={catKey}
                onClick={() => onStartCategory(catKey)}
                disabled={count === 0}
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-slate-200/80 hover:border-indigo-300 shadow-sm active:scale-95 transition text-left"
              >
                <span className="text-2xl">{catInfo.emoji}</span>
                <div>
                  <div className="text-xs font-black text-slate-800">{catInfo[lang]}</div>
                  <div className="text-[11px] font-bold text-slate-400">{count} puzzles</div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
