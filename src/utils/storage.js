const STORAGE_KEY = 'brainspark_save_v1';

export function getTodayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const DEFAULT_STATE = {
  lang: 'en', // 'en' | 'hi'
  muted: false,
  ageMode: 'all', // 'all' | 'kids' | 'pro'
  xp: 0,
  streak: 0,
  lastDailyDate: null,
  completedLevels: {}, // { [puzzleId]: stars (1-3) }
  dailyCompletedDates: [], // ['YYYY-MM-DD']
};

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveProgress(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function computeBadges(state) {
  const completedCount = Object.keys(state.completedLevels).length;
  const totalStars = Object.values(state.completedLevels).reduce((a, b) => a + b, 0);
  const threeStarsCount = Object.values(state.completedLevels).filter((s) => s === 3).length;

  return [
    {
      id: 'first_spark',
      emoji: '🌟',
      unlocked: completedCount >= 1,
      title: { en: 'First Spark', hi: 'पहली चिंगारी' },
      desc: { en: 'Solve your very first puzzle', hi: 'अपनी पहली पहेली हल करें' },
    },
    {
      id: 'curious_mind',
      emoji: '🦉',
      unlocked: completedCount >= 5,
      title: { en: 'Curious Mind', hi: 'जिज्ञासु दिमाग' },
      desc: { en: 'Solve 5 logic & knowledge puzzles', hi: '5 लॉजिक और ज्ञान पहेलियाँ हल करें' },
    },
    {
      id: 'sharp_thinker',
      emoji: '🧠',
      unlocked: completedCount >= 12,
      title: { en: 'Sharp Thinker', hi: 'तेज़ दिमाग' },
      desc: { en: 'Solve 12 puzzles across chapters', hi: '12 पहेलियाँ सफलतापूर्वक हल करें' },
    },
    {
      id: 'perfectionist',
      emoji: '🏆',
      unlocked: threeStarsCount >= 5,
      title: { en: '3-Star Master', hi: '3-स्टार मास्टर' },
      desc: { en: 'Earn 3 stars on 5 different puzzles', hi: '5 पहेलियों में पूरे 3 स्टार पाएं' },
    },
    {
      id: 'daily_hero',
      emoji: '🔥',
      unlocked: state.streak >= 1,
      title: { en: 'Daily Explorer', hi: 'डेली एक्सप्लोरर' },
      desc: { en: 'Complete a Daily Brain Boost', hi: 'डेली ब्रेन बूस्ट पूरा करें' },
    },
    {
      id: 'star_collector',
      emoji: '✨',
      unlocked: totalStars >= 30,
      title: { en: 'Star Collector', hi: 'स्टार कलेक्टर' },
      desc: { en: 'Collect 30 total stars', hi: 'कुल 30 स्टार इकट्ठा करें' },
    },
  ];
}
