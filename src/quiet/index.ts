import type { Pack } from '../pack.ts'
import { debrief } from './debrief.ts'
import { docs } from './docs.ts'
import { guide } from './guide.ts'
import { notebook } from './notebook.ts'
import { story } from './story.ts'
import { debrief2 } from './two-debrief.ts'
import { docs2 } from './two-docs.ts'
import { guide2 } from './two-guide.ts'
import { notebook2 } from './two-notebook.ts'
import { endings2, scenes2, start2, type Fact2 } from './two.ts'
import { who } from './who.ts'

export const pack: Pack<Fact2> = {
  id: 'quiet-score',
  title: 'The Quiet Score',
  role: 'Policy director for AI, Senate Commerce Committee',
  lead: 'Your boss is about to become a chairman. An engineer inside an AI lab says a bad test result was left out, and has picked you to tell.',
  start: { ...story.start, ...start2 },
  docs: { ...docs, ...docs2 },
  who,
  chapters: [
    { title: 'The gavel you don’t have', later: 'February', scenes: story.scenes, endings: story.endings, notebook, debrief, guide },
    { title: 'Seventy-two hours', later: 'May', scenes: scenes2, endings: endings2, notebook: notebook2, debrief: debrief2, guide: guide2 },
  ],
  typical: [['senator'], ['questions'], ['summary'], ['how', 'told'], ['limits'], ['bounded'], ['trade'], ['oyelaran', 'sato', 'bea', 'marsh'], ['config'], ['topic'], ['scale'], ['decline'], ['joint'], ['marsh'], ['hold']],
}
