import type { Section } from '../pack.ts'
import type { Fact } from './story.ts'

const always = { all: [] }

export const notebook: Section<Fact>[] = [
  {
    title: 'Who knows about R.', empty: 'Nobody. There’s no R. yet.', warn: true,
    items: [
      { text: 'You.', after: 'email', when: always },
      { text: 'Dana.', after: 'email', when: always },
      { text: 'The Senator, his chief of staff, Cole, and whoever they printed it for.', after: 'email', when: { f: 'reply', is: 'forward' } },
      { text: 'Halcyon, if it ever checks the laptop.', after: 'email', when: { not: { any: [{ f: 'final', is: 'own' }, { f: 'final', is: 'public' }, { f: 'final', is: 'quiet' }] } } },
      { text: 'Halcyon. It has the laptop.', after: 'final', when: { any: [{ f: 'final', is: 'own' }, { f: 'final', is: 'public' }, { f: 'final', is: 'quiet' }] } },
      { text: 'Helen Marsh, their lawyer.', after: 'promise', when: always },
      { text: 'The Senator, by name.', after: 'circle', when: { f: 'circle', is: 'full' } },
      { text: 'The Senator knows there’s a person, and not who.', after: 'circle', when: { f: 'circle', is: 'bounded' } },
      { text: 'Nadia Frost, partly. R. called her in December.', after: 'call', when: { f: 'qTold', is: true } },
      { text: 'Halcyon’s head of policy knows we’ve heard about October.', after: 'oyelaran', when: { f: 'oyelaran', is: 'told' } },
      { text: 'Isaac Roth knows it’s an engineer.', after: 'roth', when: { f: 'roth', is: 'source' } },
    ],
  },
  {
    title: 'What we can back up', empty: 'Nothing yet.',
    items: [
      { text: 'Halcyon said Bellwether found no critical capability “in the configuration we are releasing.”', after: 'email', when: always },
      { text: 'We’ve seen a chart with two numbers on it, 71 and 22, two weeks apart.', after: 'chart', when: always },
      { text: 'R. ran the October test. R. only saw the number for the second.', after: 'call', when: { f: 'qHow', is: true } },
      { text: 'Halcyon admits there was an October test, and says why it was thrown out.', after: 'final', when: always },
    ],
  },
  {
    title: 'What we can’t', empty: 'Nothing right now.',
    items: [
      { text: 'That October was “a clean test.” That’s R.’s word.', after: 'call', when: always },
      { text: 'What the numbers measure, or if both tests asked the same questions.', after: 'chart', when: always },
      { text: 'How much Bellwether was allowed to see.', after: 'call', when: { all: [{ f: 'qBell', is: true }, { not: { all: [{ f: 'letter', is: 'joint' }, { f: 'roth', is: 'topic' }, { not: { f: 'rules', is: 'drop' } }, { f: 'final', is: 'hold' }, { not: { f: 'chart', is: 'hid' } }] } }] } },
    ],
  },
  {
    title: 'What we’ve promised',
    items: [
      { text: 'R.: nobody will ever know.', after: 'promise', when: { f: 'promise', is: 'yes' } },
      { text: 'R.: nothing goes out until their lawyer’s seen it.', after: 'promise', when: { f: 'promise', is: 'limits' } },
      { text: 'The public: Halcyon’s chief executive, under oath, by mid-February.', after: 'hallway', when: { f: 'verb', is: 'hearing' } },
      { text: 'Isaac Roth: he’ll be the first to know.', after: 'roth', when: { f: 'roth', is: 'nothing' } },
      { text: 'Isaac Roth: a draft, before it goes.', after: 'roth', when: { all: [{ f: 'roth', is: 'topic' }, { f: 'letter', is: 'none' }] } },
    ],
  },
]
