import canaries from './canaries.js';
import spain from './spain.js';
import sports from './sports.js';
import entertainment from './entertainment.js';
import science from './science.js';
import customs from './customs.js';
import videogames from './videogames.js';

const TOPICS = { canaries, spain, sports, entertainment, science, customs, videogames };

const createQuestion = (topic, level) => ([text, [correct, ...wrong], fact], index) =>
  Object.freeze({ id: `${topic}-${level}-${index}`, topic, level, text, correct, wrong, fact });

export const QUESTIONS = Object.freeze(
  Object.entries(TOPICS).flatMap(([topic, levels]) =>
    Object.entries(levels).flatMap(([level, rows]) => rows.map(createQuestion(topic, level)))
  )
);
