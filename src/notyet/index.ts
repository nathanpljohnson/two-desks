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
  id: 'not-yet',
  title: 'Not Yet',
  role: 'Senior AI advisor to a senator',
  lead: 'A woman has died at a hospital back home, and a nurse says the AI did it. Your boss goes on television at five.',
  start: { ...story.start, ...start2 },
  docs: { ...docs, ...docs2 },
  who,
  chapters: [
    { title: 'The AI overrode us', later: 'February', scenes: story.scenes, endings: story.endings, notebook, debrief, guide },
    { title: 'Pick one to keep', later: 'May', scenes: scenes2, endings: endings2, notebook: notebook2, debrief: debrief2, guide: guide2 },
  ],
  typical: [['family'], ['careful'], ['friday'], ['narrow'], ['count', 'death', 'billf'], ['named'], ['ostrander', 'luis', 'joanne', 'state'], ['who'], ['walk'], ['bounded'], ['letter'], ['tell']],
}
