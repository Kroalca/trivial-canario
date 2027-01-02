import canaries from './canaries.js';
import spain from './spain.js';
import sports from './sports.js';
import cinema from './cinema.js';
import music from './music.js';
import history from './history.js';
import generalCulture from './general-culture.js';
import science from './science.js';
import marineLife from './marine-life.js';
import landAnimals from './land-animals.js';
import sayings from './sayings.js';
import customs from './customs.js';
import videogames from './videogames.js';
import flags from './flags.js';

const TOPICS = {
  canaries, spain, 'general-culture': generalCulture, history, sports, cinema, music, science,
  'marine-life': marineLife, 'land-animals': landAnimals, sayings, customs, videogames, flags,
};

/** The optional last item of a row is a picture, or a sound when it is an .mp3. */
const createQuestion = (topic, level) => ([text, [correct, ...wrong], fact, media = null], index) => {
  const isAudio = media?.endsWith('.mp3') ?? false;
  return Object.freeze({
    id: `${topic}-${level}-${index}`, topic, level, text, correct, wrong, fact,
    image: isAudio ? null : media,
    audio: isAudio ? media : null,
  });
};

export const QUESTIONS = Object.freeze(
  Object.entries(TOPICS).flatMap(([topic, levels]) =>
    Object.entries(levels).flatMap(([level, rows]) => rows.map(createQuestion(topic, level)))
  )
);
