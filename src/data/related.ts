import { guides as g } from './nav';
const next: Record<string,(typeof g.one)[]> = {
 [g.one.href]:[g.two,g.tapes,g.badges],
 [g.two.href]:[g.endings,g.quiz,g.codes],
 [g.homework.href]:[g.one,g.closet,g.codes],
 [g.codes.href]:[g.tapes,g.badges,g.quiz],
 [g.closet.href]:[g.endings,g.two,g.badges],
 [g.quiz.href]:[g.two,g.tapes,g.codes],
 [g.tapes.href]:[g.codes,g.two,g.badges],
 [g.badges.href]:[g.homework,g.quiz,g.closet],
 [g.endings.href]:[g.two,g.tapes,g.badges],
 '/about/':[g.one,g.two],
};
export const relatedFor = (path:string) => next[path] ?? [];
