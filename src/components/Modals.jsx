import React from 'react';
import { X, ShieldCheck, CheckCircle2, RotateCcw } from 'lucide-react';
import { UI } from '../data/translations';
import { computeBadges } from '../utils/storage';

export function BadgesModal({ lang, progress, onClose }) {
  const badges = computeBadges(progress);
  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
        <div className="bg-gradient-to-r from-indigo-600 to-sky-500 p-5 text-white flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold">{UI.badges[lang]}</h2>
            <p className="text-xs text-indigo-100 font-semibold">
              {unlockedCount} / {badges.length}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 max-h-[65vh] overflow-y-auto grid grid-cols-2 gap-3">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`p-3.5 rounded-2xl border text-center transition ${
                badge.unlocked
                  ? 'bg-amber-50/80 border-amber-200 shadow-sm'
                  : 'bg-slate-50 border-slate-200 opacity-55 grayscale'
              }`}
            >
              <div className="text-3xl mb-1.5">{badge.emoji}</div>
              <div className="text-sm font-extrabold text-slate-800">{badge.title[lang]}</div>
              <div className="text-[11px] font-semibold text-slate-500 mt-0.5 leading-snug">
                {badge.desc[lang]}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-extrabold text-sm hover:bg-indigo-700 active:scale-95 transition"
          >
            {UI.close[lang]}
          </button>
        </div>
      </div>
    </div>
  );
}

export function PrivacyModal({ lang, onClose, onResetProgress }) {
  const handleReset = () => {
    if (window.confirm(UI.resetConfirm[lang])) {
      onResetProgress();
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
        <div className="bg-gradient-to-r from-emerald-600 to-teal-500 p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6" />
            <h2 className="text-lg font-extrabold">{UI.privacyTitle[lang]}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-3">
          {UI.privacyPoints[lang].map((point, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 font-semibold">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span>{point}</span>
            </div>
          ))}

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {UI.resetProgress[lang]}
            </button>

            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-extrabold text-sm hover:bg-emerald-700 active:scale-95 transition"
            >
              {UI.close[lang]}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
