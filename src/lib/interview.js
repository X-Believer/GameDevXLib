import { notes } from './catalog.js';

// The catalog already uses natural numeric sorting (gas-9 before gas-10).
export const questions = notes.filter(note => note.kind === '面试题' && note.categories.includes('gas'));
export const questionGroups = [...new Set(questions.map(question => question.group))];
