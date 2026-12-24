import type { Section } from '../pack.ts'
import type { Fact2 } from './two.ts'

const always = { all: [] }

export const notebook2: Section<Fact2>[] = [
  {
    title: 'In the room on April 15', empty: 'The Chairman.',
    items: [
      { text: 'Dr. Lena Voss, who runs Halcyon.', after: 'invite', when: { f: 'voss', is: 'date' } },
      { text: 'Marguerite Oyelaran, instead of Dr. Voss.', after: 'invite', when: { any: [{ f: 'voss', is: 'vp' }, { f: 'voss', is: 'threat' }] } },
      { text: 'Priscilla Ong of Bellwether, because we made her.', after: 'tester', when: { f: 'bell', is: 'friendly' } },
      { text: 'Grant Tolliver, for the other side.', after: 'panel', when: { any: [{ f: 'panel', is: 'swap' }, { f: 'panel', is: 'stack' }] } },
      { text: 'Not Grant Tolliver. He gets a day of his own.', after: 'panel', when: { f: 'panel', is: 'refuse' } },
    ],
  },
  {
    title: 'What we can back up', empty: 'Nothing new yet.',
    items: [
      { text: 'Twenty pages are missing, between October’s and November’s.', after: 'boxes', when: { all: [{ f: 'prod', is: 'gap' }, { any: [{ f: 'mail', is: 'none' }, { f: 'power', is: 'talk' }] }] } },
      { text: 'October: filters off, a hundred tries. The announced test: filters on, ten tries.', after: 'pause', when: { f: 'brief', is: 'terms' } },
      { text: 'Halcyon withheld an October 20 email about “rerun timing.” It’s not from a lawyer.', after: 'panel', when: { not: { f: 'power', is: 'none' } } },
      { text: 'Halcyon has promised, in public, to run the test again by the end of the summer.', after: 'hearing', when: { f: 'note', is: 'date' } },
      { text: 'Halcyon’s witness said she wasn’t aware of any decision not to rerun it.', after: 'hearing', when: { f: 'note', is: 'who' } },
    ],
  },
  {
    title: 'What we can’t', empty: 'Nothing right now.', warn: true,
    items: [
      { text: 'What October’s score would have been on a fair test.', after: 'boxes', when: always },
      { text: 'What the engineers told us. It was off the record.', after: 'pause', when: { f: 'brief', is: 'accept' } },
      { text: 'What Priscilla Ong told us. We can’t say she did.', after: 'tester', when: { f: 'bell', is: 'informal' } },
      { text: '“A clean test.” It wasn’t, and the Chairman doesn’t know.', after: 'match', when: { all: [{ any: [{ f: 'wrong', is: 'after' }, { f: 'wrong', is: 'soft' }] }, { f: 'note', is: 'none' }] } },
    ],
  },
  {
    title: 'What we’ve promised',
    items: [
      { text: 'Helen Marsh: we won’t describe R.’s chart to anyone without asking her.', after: 'boxes', when: { not: { f: 'night', is: 'chart' } } },
      { text: 'Halcyon: the request is on hold while we’re talking.', after: 'pause', when: { all: [{ f: 'brief', is: 'accept' }, { f: 'power', is: 'none' }] } },
      { text: 'Senator Haverford: we’ll sign his letter to the testing center.', after: 'power', when: { f: 'power', is: 'trade' } },
      { text: 'Isaac Roth: testimony, the minute it comes in.', after: 'panel', when: { all: [{ f: 'panel', is: 'swap' }, { f: 'night', is: 'none' }] } },
    ],
  },
]
