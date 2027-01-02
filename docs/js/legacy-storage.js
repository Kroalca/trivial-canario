// Converts data saved by the first release, whose stored keys and ids were in Spanish.
// The Spanish words below are that old format, not names used by the current code.
const TOPIC_IDS = {
  canarias: 'canaries', espana: 'spain', futbol: 'sports',
  ciencia: 'science', costumbres: 'customs', videojuegos: 'videogames',
};
// The old film, TV and music topic was split in two, so its seen questions are forgotten.
const LEVEL_IDS = { facil: 'easy', media: 'medium', dificil: 'hard' };

const isKnownTopic = (id) => String(id).split('-')[0] in TOPIC_IDS;

function convertId(id) {
  const [topic, level, index] = String(id).split('-');
  return `${TOPIC_IDS[topic]}-${LEVEL_IDS[level]}-${index}`;
}

/** Keeps team names, settings and seen questions. An unfinished game is not carried over. */
export function convertLegacyData({ ajustes, vistas } = {}) {
  return {
    ...(ajustes && {
      settings: {
        teamCount: ajustes.cuantos,
        names: ajustes.nombres,
        rounds: ajustes.rondas,
        seconds: ajustes.segundos,
      },
    }),
    ...(Array.isArray(vistas) && { seen: vistas.filter(isKnownTopic).map(convertId) }),
  };
}
