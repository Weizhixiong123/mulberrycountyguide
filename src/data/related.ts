import { guides as g } from './nav';
const next: Record<string,(typeof g.one)[]> = {
 [g.one.href]:[g.two,g.tapes,g.badges],
 [g.two.href]:[g.quiz,g.codes,g.badges],
 [g.homework.href]:[g.one,g.closet,g.codes],
 [g.codes.href]:[g.tapes,g.badges,g.quiz],
 [g.closet.href]:[g.two,g.badges,g.homework],
 [g.quiz.href]:[g.two,g.tapes,g.codes],
 [g.tapes.href]:[g.codes,g.two,g.badges],
 [g.badges.href]:[g.homework,g.quiz,g.closet],
 '/about/':[g.one,g.two],
};
export const relatedFor = (path:string) => next[path] ?? [];
