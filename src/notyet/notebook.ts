import type { Cond } from '../engine.ts'
import type { Section } from '../pack.ts'
import type { Fact } from './story.ts'

type Note = { text: string; after: string; known: Cond<Fact>; heard?: Cond<Fact> }

const told: Cond<Fact> = { any: [{ f: 'ticket', is: 'tell' }, { f: 'reach', is: 'walk' }, { f: 'reach', is: 'text' }, { f: 'after', is: 'now' }, { f: 'after', is: 'later' }] }

const notes: Note[] = [
  { text: 'A nurse says the AI “overrode” staff. Nobody has explained the word.', after: 'morning', known: { f: 'mNurse', is: true } },
  { text: '212 transfers ran late, by the hospital’s own count.', after: 'statement', known: { f: 'mCount', is: true } },
  { text: 'No one has said the delay caused Ruth Amsel’s death.', after: 'statement', known: { any: [{ f: 'mDeath', is: true }, { f: 'line', is: 'careful' }] } },
  { text: 'Wexmoor’s statement covers its own model and nothing else.', after: 'statement', known: { any: [{ f: 'mHalden', is: true }, { f: 'halden', is: 'narrow' }] } },
  { text: 'The big AI bill wouldn’t reach Corvane or the hospital.', after: 'statement', known: { any: [{ f: 'mBill', is: true }, { not: { f: 'advice', is: 'none' } }] } },
  { text: 'She backed the 2023 grant that helped buy Larkspur.', after: 'statement', known: { f: 'mGrant', is: true }, heard: { not: { all: [{ f: 'sure', is: 'none' }, { f: 'after', is: 'none' }] } } },
  { text: 'The state has an open review, with no end date.', after: 'statement', known: { any: [{ f: 'mReview', is: true }, { f: 'line', is: 'silent' }, { f: 'advice', is: 'notyet' }] } },
  { text: 'Nineteen other hospitals use Larkspur.', after: 'statement', known: { f: 'mOthers', is: true } },
  { text: 'We don’t know what caused it, or who approved the settings.', after: 'gap', known: { f: 'gap', is: 'named' } },
  { text: 'A December 22 hospital memo says the nurse approval step was turned off.', after: 'phone', known: told },
  { text: 'Corvane support suggested turning it off.', after: 'ticket', known: { f: 'ticket', is: 'tell' } },
]

export const notebook: Section<Fact>[] = [
  { title: 'What the Senator knows from you', empty: 'Nothing yet.', items: notes.map(n => ({ text: n.text, after: n.after, when: n.known })) },
  { title: 'You know, and haven’t told her', empty: 'Nothing right now.', warn: true, items: notes.map(n => ({ text: n.text, after: n.after, when: { not: n.heard ? { any: [n.known, n.heard] } : n.known } })) },
  {
    title: 'You promised',
    items: [
      { text: 'To call Joanne Amsel on Friday at four, news or not.', after: 'joanne', when: { f: 'promise', is: 'friday' } },
      { text: 'Joanne Amsel: “We’re going to find out what happened to your mother.”', after: 'joanne', when: { f: 'promise', is: 'findout' } },
    ],
  },
]
