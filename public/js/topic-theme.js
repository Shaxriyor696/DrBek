// Shared per-topic palette for the dark hero blocks (dashboard "continue" card and the topic page hero).
// All topics share the iMedu navy behind their art (the topic pictures' backgrounds were recoloured to
// the same navy), and one blue accent (iMedu_rang_qollanmasi.pdf).
export const TOPIC_THEMES = {
  '01': ['#041A3F', '#0B2448', '#0B66D0'],
  '02': ['#041A3F', '#0B2448', '#0B66D0'],
  '03': ['#041A3F', '#0B2448', '#0B66D0'],
  '04': ['#041A3F', '#0B2448', '#0B66D0'],
  '05': ['#041A3F', '#0B2448', '#0B66D0'],
  '06': ['#041A3F', '#0B2448', '#0B66D0'],
  '07': ['#041A3F', '#0B2448', '#0B66D0'],
  '08': ['#041A3F', '#0B2448', '#0B66D0'],
  '09': ['#041A3F', '#0B2448', '#0B66D0'],
  '10': ['#041A3F', '#0B2448', '#0B66D0'],
  '11': ['#041A3F', '#0B2448', '#0B66D0'],
  '12': ['#041A3F', '#0B2448', '#0B66D0'],
  '13': ['#041A3F', '#0B2448', '#0B66D0'],
  '14': ['#041A3F', '#0B2448', '#0B66D0'],
  '15': ['#041A3F', '#0B2448', '#0B66D0'],
};
export function topicTheme(id) {
  const [bg1, bg2, acc] = TOPIC_THEMES[id] || TOPIC_THEMES['06'];
  // light accents (yellow, amber) need dark button text for contrast
  const n = parseInt(acc.slice(1), 16);
  const lum = (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255;
  return { bg1, bg2, acc, ink: lum > 0.62 ? bg1 : '#fff' };
}

// CSS custom properties for a hero element: style: themeVars(topicId)
// The hero button / accent is the same brand blue on every topic (only the banner art differs).
export const HERO_ACCENT = '#8CC4FF'; // "yorqin ko'k" — readable on the navy banners
export const HERO_ACCENT_INK = '#0B1F3F';
export const themeVars = (id) => { const t = topicTheme(id); return { '--hb1': t.bg1, '--hb2': t.bg2, '--acc': HERO_ACCENT, '--acc-ink': HERO_ACCENT_INK }; };
