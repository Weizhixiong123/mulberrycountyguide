export const SITE_NAME = 'Mulberry County Guide';
export const SITE_TAGLINE = 'Unofficial Roblox wiki';
export const GAME_NAME = 'Mulberry County';
export const DEVELOPER = 'Jackool Studios';
export const ROBLOX_URL = 'https://www.roblox.com/games/104767169570582/Mulberry-County';
export const guides = {
  one: { href:'/volume-1-walkthrough/', label:'Volume 1 walkthrough', note:'The Miller House, from chores to the cornfield', icon:'beginning' },
  two: { href:'/volume-2-walkthrough/', label:'Volume 2 walkthrough', note:'The Silo Program, from the cabin to the final trail', icon:'marked' },
  homework: { href:'/homework-answers/', label:'Homework answers', note:'Math, Biology and Astronomy for Star Student', icon:'student' },
  codes: { href:'/codes/', label:'File and tape codes', note:'Where to enter the four and seven digits', icon:'files' },
  quiz: { href:'/efi2-answers/', label:'EFI2 quiz answers', note:'All ten questions on the training tape', icon:'employee' },
  closet: { href:'/closet-and-cornfield/', label:'Closet and cornfield', note:'Keep the door shut and navigate the maze', icon:'closet' },
  tapes: { href:'/secret-tapes/', label:'Secret tapes', note:'Find the lobby recording and Session 54', icon:'tape' },
  endings: { href:'/endings/', label:'Endings explained', note:'How each volume ends and what Volume 3 sets up', icon:'icon' },
  badges: { href:'/badges/', label:'Badge checklist', note:'Track your progress across both volumes', icon:'key' },
};
const g = guides;
export type NavLink = { href:string; label:string };
const home = {href:'/',label:'Home'};
export const MAIN_NAV = [home,{...g.one,label:'Volume 1'},{...g.two,label:'Volume 2'},{...g.homework,label:'Homework'},{...g.codes,label:'Codes'},{...g.badges,label:'Badges'}];
export const SIDEBAR: { title:string; links:NavLink[] }[] = [
 {title:'Walkthroughs', links:[g.one,g.two,g.closet,g.endings]},
 {title:'Puzzle answers', links:[g.homework,g.quiz,g.codes]},
 {title:'Collectibles', links:[g.tapes,g.badges]},
 {title:'Site',links:[home,{href:'/about/',label:'About and sources'}]},
];
export const SEARCH_WORDS = [
 ['ending|endings|finale|cliffhanger|three|3|release|silo program end',g.endings.href],
 ['8137|7416527|code|password|section|digits?|lock|classified',g.codes.href],
 ['efi|employee|training',g.quiz.href],
 ['biology|astronomy|homework|math|student|school|quiz',g.homework.href],
 ['closet|maze|corn|fate',g.closet.href],
 ['fletcher|tape|54|vhs',g.tapes.href],
 ['badge|achievement',g.badges.href],
 ['silo|two|2|cabin|crawl|angel|bunker|angler|piece|marked',g.two.href],
 ['henry|miller|horse|woods|chores|basement|one|1',g.one.href],
];
export const SEARCH_DEFAULT = g.one.href;
