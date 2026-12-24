import type { Cond } from './engine.ts'
import type { Face, Place } from './art.ts'

export type Look = { place: Place; people?: string[]; caller?: string; voice?: string; voices?: Record<string, string>; instead?: { when: Cond<string>; people: string[] }; after?: { place: Place; people: string[] } }

export const faces: Record<string, Face> = {
  'Senator Ada Calloway': { hair: 1, style: 'bob', shirt: 3, glasses: 'square', old: true },
  'Priya Venn': { skin: 1, hair: 3, style: 'long', shirt: 0 },
  'Luis Ferrer': { skin: 1, hair: 3, style: 'part', shirt: 2, beard: 'lip' },
  'Rosa Lind': { hair: 3, style: 'curls', shirt: 0, rings: true },
  'Marcus Bell': { skin: 1, hair: 3, style: 'crop', shirt: 0, tie: true },
  'Wen Li': { hair: 3, style: 'short', shirt: 1, glasses: 'round' },
  'The defense advisor': { hair: 2, style: 'tail', shirt: 3 },
  'Neil Ostrander': { hair: 1, style: 'part', shirt: 3, tie: true },
  'Joanne Amsel': { hair: 2, style: 'bun', shirt: 1, glasses: 'round' },
  'Teresa Boyle': { skin: 1, hair: 3, style: 'bun', shirt: 0 },
  'Glenn Addis': { hair: 1, style: 'bald', shirt: 2, tie: true, old: true },
  'Margaret Dunn': { hair: 0, style: 'bun', shirt: 2, glasses: 'square', old: true },
  'Jonah Reyes': { skin: 1, hair: 3, style: 'curls', shirt: 0, tie: true },
  'Tom Brandvold': { hair: 1, style: 'short', shirt: 3, tie: true, old: true },
  'R.': { hair: 3, style: 'short', shirt: 3, hidden: true },
  'Dana Whitlow': { skin: 1, hair: 1, style: 'round', shirt: 3, glasses: 'square', old: true },
  'Cole Abbott': { hair: 2, style: 'part', shirt: 0, tie: true },
  'Isaac Roth': { hair: 3, style: 'short', shirt: 2, beard: 'full', tie: true },
  'Helen Marsh': { hair: 2, style: 'bob', shirt: 3 },
  'Nadia Frost': { skin: 1, hair: 3, style: 'tail', shirt: 1 },
  'Bea Castellan': { skin: 1, hair: 1, style: 'bun', shirt: 0, old: true, rings: true },
  'Marguerite Oyelaran': { skin: 1, hair: 3, style: 'round', shirt: 0, rings: true },
  'Dr. Lena Voss': { hair: 2, style: 'crop', shirt: 3, rings: true },
  'Dr. Anil Sato': { hair: 1, style: 'short', shirt: 1, glasses: 'round', old: true },
  'Priscilla Ong': { hair: 3, style: 'bob', shirt: 2 },
}

const ada = 'Senator Ada Calloway'
const tom = 'Tom Brandvold'
const dunn = 'Margaret Dunn'

export const bosses: Record<string, { name: string; as: string[] }> = {
  'not-yet': { name: ada, as: ['Senator'] },
  'quiet-score': { name: tom, as: ['Senator', 'Chairman'] },
}

export const looks: Record<string, Record<string, Look>> = {
  'not-yet': {
    morning: { place: 'desk', people: ['Priya Venn'] },
    line: { place: 'office', people: [ada, 'Rosa Lind'], voice: ada, after: { place: 'tv', people: [ada] } },
    joanne: { place: 'kitchen', caller: 'Joanne Amsel', voice: 'Joanne Amsel' },
    statement: { place: 'tunnel', voices: { deny: '' } },
    memo: { place: 'desk' },
    gap: { place: 'doorway', people: ['Priya Venn'] },
    blocks: { place: 'desk', people: ['Marcus Bell'], voice: 'Marcus Bell', voices: { luis: 'Luis Ferrer', joanne: 'Joanne Amsel', state: '' } },
    ostrander: { place: 'cafe', people: ['Neil Ostrander'], voice: 'Neil Ostrander' },
    wen: { place: 'meeting', people: ['Wen Li'], voice: 'Wen Li', voices: { use: ada } },
    phone: { place: 'hall', people: ['Marcus Bell'], voices: { walk: ada } },
    sure: { place: 'hall', people: [ada], voice: ada },
    watching: { place: 'press', people: [ada], voice: ada },
    decide: { place: 'office', people: [ada], voice: ada },
    ticket: { place: 'desk', voices: { tell: ada } },
    want: { place: 'office', people: [ada], voice: ada, voices: { page: dunn } },
    cover: { place: 'desk', caller: dunn, voice: dunn },
    home: { place: 'desk', caller: dunn, voice: dunn },
    nurse: { place: 'fire', people: ['Teresa Boyle'], voice: 'Teresa Boyle' },
    blocks2: { place: 'desk', voices: { carraway: 'Jonah Reyes', joanne: 'Joanne Amsel', addis: 'Glenn Addis', agency: '', tate: '' } },
    secret: { place: 'meeting', people: ['Glenn Addis'], voice: 'Glenn Addis' },
    inbox: { place: 'desk', people: ['Jonah Reyes'], voice: 'Jonah Reyes' },
    soft: { place: 'desk', people: ['Rosa Lind'], voices: { ask: 'Jonah Reyes', alone: 'Jonah Reyes' } },
    study: { place: 'hall', voices: { take: ada } },
    price: { place: 'office', people: [ada, 'Priya Venn'], voice: ada },
    ruth: { place: 'desk', people: ['Rosa Lind'], voices: { ask: 'Joanne Amsel' } },
    review: { place: 'desk', voice: 'Joanne Amsel', voices: { proved: ada, duty: ada, none: ada } },
  },
  'quiet-score': {
    letterhead: { place: 'desk', people: [tom], voice: tom, voices: { chair: 'Isaac Roth', ask: 'Isaac Roth' } },
    hallway: { place: 'tunnel', people: [tom, 'Nadia Frost'], voice: tom },
    email: { place: 'kitchen', voices: { all: 'Dana Whitlow', forward: 'Dana Whitlow', dana: 'Dana Whitlow' } },
    call: { place: 'doorway', caller: 'R.', voice: 'R.' },
    promise: { place: 'doorway', caller: 'R.', voice: 'R.' },
    circle: { place: 'office', people: [tom], voice: tom },
    rules: { place: 'office', people: ['Dana Whitlow'], voice: 'Dana Whitlow', voices: { trade: 'Isaac Roth' } },
    blocks: { place: 'storage', voices: { sato: 'Dr. Anil Sato', bea: 'Bea Castellan', marsh: 'Helen Marsh', judiciary: '' } },
    oyelaran: { place: 'meeting', people: ['Marguerite Oyelaran'], voice: 'Marguerite Oyelaran' },
    roth: { place: 'doorway', people: ['Isaac Roth'], voice: 'Isaac Roth' },
    chart: { place: 'office', people: [tom], voice: tom },
    press: { place: 'desk', caller: 'Nadia Frost', voice: 'Nadia Frost' },
    letter: { place: 'meeting', people: ['Dana Whitlow', 'Cole Abbott'] },
    before: { place: 'meeting', people: ['Dana Whitlow', 'Cole Abbott'], voices: { marsh: 'Helen Marsh' } },
    final: { place: 'doorway', caller: 'Helen Marsh', voice: 'Helen Marsh' },
    boxes: { place: 'storage', people: ['Cole Abbott'] },
    pause: { place: 'desk', caller: 'Marguerite Oyelaran', voice: 'Marguerite Oyelaran' },
    blocks3: { place: 'desk', voices: { sato: 'Dr. Anil Sato', bell: 'Priscilla Ong', roth: 'Isaac Roth', bea: 'Bea Castellan', count: '', marsh: 'Helen Marsh' } },
    tester: { place: 'doorway', people: ['Priscilla Ong'], voice: 'Priscilla Ong' },
    match: { place: 'office', people: [tom], voice: tom },
    invite: { place: 'office', people: ['Dana Whitlow', tom], voice: tom },
    panel: { place: 'doorway', people: ['Isaac Roth'], voice: 'Isaac Roth' },
    power: { place: 'office', people: [tom], voice: tom, voices: { trade: 'Isaac Roth', vote: 'Isaac Roth' } },
    night: { place: 'kitchen', voices: { chart: 'Helen Marsh' } },
    hearing: { place: 'hearing', people: [tom, 'Marguerite Oyelaran'], instead: { when: { f: 'voss', is: 'date' }, people: [tom, 'Dr. Lena Voss'] } },
    mail: { place: 'desk', voice: 'Nadia Frost', voices: { both: 'Isaac Roth', keep: '' } },
  },
}

// Lines the rules in beats.ts would give to the wrong person, by how they start.
export const fixes: Record<string, Record<string, string>> = {
  'not-yet': {
    'Rosa writes a good one, and it’s accurate.': ada,
    'Marcus gets you to the door': ada,
    'Carraway’s gracious.': 'Jonah Reyes',
    'The defense advisor stops by.': 'The defense advisor',
    '“Carraway’s in?': 'Rosa Lind',
    '“The delay possibly contributed': '',
  },
  'quiet-score': {
    '“Chairman! What’s first?”': 'Nadia Frost',
    'They find a lawyer that night anyway.': 'Helen Marsh',
    'The next morning, an attorney': 'Helen Marsh',
    'The Senator isn’t thrilled.': '',
    '“It happens to honest people.': 'Dr. Anil Sato',
    '“R. may be wrong about the test”': tom,
    '“Were you going to mention it?”': 'Isaac Roth',
    '“The testing center,” you say.': '',
  },
}
