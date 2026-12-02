import React from 'react';
import { Volume2, VolumeX, Award, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { UI } from '../data/translations';

export default function Header({
  lang,
  onToggleLang,
  muted,
  onToggleMute,
  xp,
  totalStars,
  onOpenBadges,
  onOpenPrivacy,
  onGoHome,
  showBack,
}) {
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-amber-200/70 px-4 py-3">
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={onGoHome}
          className="flex items-center gap-2 text-left group focus:outline-none"
          title={UI.backHome[lang]}
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-sky-500 flex items-center justify-center text-white shadow-md shadow-indigo-200 group-active:scale-95 transition-transform">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold tracking-tight text-slate-800 leading-none">
              {UI.appName[lang]}
            </h1>
            <span className="text-[11px] font-bold text-indigo-600">
              {showBack ? `← ${UI.backHome[lang]}` : 'Logic & Gyan'}
            </span>
          </div>
        </button>

        <div className="flex items-center gap-1.5">
          <div
            className="flex items-center gap-1 bg-amber-100 text-amber-800 px-2.5 py-1.5 rounded-full text-xs font-extrabold border border-amber-200"
            title={UI.starsEarned[lang]}
          >
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>{totalStars}</span>
          </div>

          <button
            onClick={onToggleLang}
            className="px-2.5 py-1.5 rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-extrabold border border-indigo-200 active:scale-95 transition"
            aria-label="Switch Language"
          >
            {lang === 'en' ? 'EN / हिं' : 'हिं / EN'}
          </button>

          <button
            onClick={onOpenBadges}
            className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 active:scale-95 transition"
            title={UI.badges[lang]}
            aria-label={UI.badges[lang]}
          >
            <Award className="w-4 h-4" />
          </button>

          <button
            onClick={onToggleMute}
            className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 active:scale-95 transition"
            title={muted ? 'Unmute' : 'Mute'}
            aria-label={muted ? 'Unmute' : 'Mute'}
          >
            {muted ? <VolumeX className="w-4 h-4 text-rose-500" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            onClick={onOpenPrivacy}
            className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 active:scale-95 transition"
            title={UI.privacy[lang]}
            aria-label={UI.privacy[lang]}
          >
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </button>
        </div>
      </div>

      {/* Subtle XP bar */}
      <div className="mt-2 flex items-center justify-between text-[11px] font-bold text-slate-500">
        <span>{UI.tagline[lang]}</span>
        <span className="text-indigo-600 font-extrabold">{xp} XP</span>
      </div>
    </header>
  );
}
