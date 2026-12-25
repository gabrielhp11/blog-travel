// Match the topic assignments used by the Wellness directory.
const wellnessOverrides = new Map([
  ['manjuba-caps','mens-health'],
  ['elixolve-sleep-strips','sleep'], ['gluconite','sleep'],
  ['gluconite-vs-elixolve-sleep-strips','sleep'], ['curcumitol-q','joint-health'],
  ['advanced-amino-formula','nutrition'], ['collagen','collagen'],
  ['yara-hair-vitamins','hair'], ['vigorsana','mens-health'], ['ketosana','metabolic-health']
]);

// Labels are ordered English, Portuguese, German, French.
const topics = {
  sleep:['Sleep','Sono','Schlaf','Sommeil'],
  'brain-health':['Brain','Cérebro','Gehirn','Cerveau'],
  'gut-health':['Digestion','Digestão','Verdauung','Digestion'],
  'metabolic-health':['Metabolic health','Metabolismo','Stoffwechsel','Métabolisme'],
  nutrition:['Nutrition','Nutrição','Ernährung','Nutrition'],
  longevity:['Longevity','Longevidade','Langlebigkeit','Longévité'],
  'mens-health':['Men’s health','Saúde masculina','Männergesundheit','Santé masculine'],
  'womens-health':['Women’s health','Saúde feminina','Frauengesundheit','Santé féminine'],
  'joint-health':['Joints','Articulações','Gelenke','Articulations'],
  collagen:['Collagen','Colágeno','Kollagen','Collagène'],
  'vision-health':['Vision','Visão','Sehgesundheit','Vision'],
  hair:['Hair','Cabelo','Haare','Cheveux'],
  business:['Business','Negócios','Geschäft','Affaires'],
  education:['Courses & skills','Cursos e habilidades','Kurse und Fähigkeiten','Cours et compétences'],
  travel:['Travel','Viagens','Reisen','Voyages'],
  entertainment:['Entertainment','Entretenimento','Unterhaltung','Divertissement'],
  other:['Other guides','Outros guias','Weitere Ratgeber','Autres guides']
};

const paths = {
  sleep:'M20.9 13.3A9 9 0 0 1 10.7 3.1a9 9 0 1 0 10.2 10.2Z',
  'brain-health':'M12 6a3 3 0 0 0-6 0 3 3 0 0 0-2 5 3.5 3.5 0 0 0 1 6.5 3.5 3.5 0 0 0 7 0V6a3 3 0 0 1 6 0 3 3 0 0 1 2 5 3.5 3.5 0 0 1-1 6.5 3.5 3.5 0 0 1-7 0M8 9l-2-2m10 2 2-2M8 14l-3 3.5m11-3.5 3 3.5',
  'gut-health':'M9 3v5a2 2 0 0 0 3.4 1.4C15 7 20 8 20 13a7 7 0 0 1-7 7H9a2 2 0 0 0-2 2m6-19v3c4-1 9 1 9 7a9 9 0 0 1-9 9H9',
  'metabolic-health':'M2 12h5l3-7 4 14 3-7h5',
  nutrition:'M20 4c-8 0-13 3-13 9a4 4 0 0 0 4 4c6 0 9-5 9-13ZM4 20l11-11',
  longevity:'M6 3h12M6 21h12M8 3v4a4 4 0 0 0 2 3.5l2 1.5-2 1.5A4 4 0 0 0 8 17v4m8-18v4a4 4 0 0 1-2 3.5l-2 1.5 2 1.5a4 4 0 0 1 2 3.5v4',
  'mens-health':'M15 3h6v6m0-6-7 7M15 14a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z',
  'womens-health':'M12 3a6 6 0 1 1 0 12 6 6 0 0 1 0-12Zm0 12v7m-4-3h8',
  'joint-health':'m8 13 5-5a2.7 2.7 0 1 1 4-3.5 2.7 2.7 0 0 1 3.5 4L15 14m-1 3-5 5a2.7 2.7 0 1 1-3.5-4 2.7 2.7 0 0 1 3.5-4L9 10',
  collagen:'M12 2v8m-4-4h8m3 6v6m-3-3h6M7 12v8m-3-4h6',
  'vision-health':'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  hair:'M5 21c0-8 3-14 8-18M10 21c0-7 3-12 8-16m-8 16c0-4 3-7 6-9',
  business:'M3 8h18v12H3zM8 8V5h8v3M3 13h18m-11 0v2h4v-2',
  education:'m2 9 10-5 10 5-10 5L2 9Zm4 3v5c4 3 8 3 12 0v-5m4-3v8',
  travel:'M3 12 21 4l-8 18-2-8-8-2Zm8 2L21 4',
  entertainment:'M7 8h10c3 0 5 8 5 10s-3 2-5-1l-2-2H9l-2 2c-2 3-5 3-5 1s2-10 5-10Zm1 2v4m-2-2h4m6-1h.1m2 2h.1',
  other:'M5 3h14v18H5zM8 8h8m-8 4h8m-8 4h5'
};
function topicFor(href) {
  const parts = String(href).split('/');
  const topic = parts[2];
  const slug = parts.at(-1).replace(/\.html$/, '');
  if (topic === 'wellness') {
    const key = wellnessOverrides.get(slug) || parts[3];
    return Object.hasOwn(topics, key) ? key : 'other';
  }
  return Object.hasOwn(topics, topic) ? topic : 'other';
}
function topicLabel(key, lang) {
  return (topics[key] || topics.other)[({en:0,pt:1,de:2,fr:3})[lang] ?? 0];
}
function topicIcon(key) {
  return `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key] || paths.other}"></path></svg>`;
}
module.exports = {wellnessOverrides, topics, topicFor, topicLabel, topicIcon};
