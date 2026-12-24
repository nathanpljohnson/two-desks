import type { Section } from '../pack.ts'
import type { Fact2 } from './two.ts'

export const notebook2: Section<Fact2>[] = [
  {
    title: 'The bill so far', empty: 'One sentence, in pencil.',
    items: [
      { text: 'Hospitals have to report. The vendor doesn’t.', after: 'cover', when: { f: 'cover', is: 'hospital' } },
      { text: 'Both the hospital and the vendor have to report.', after: 'cover', when: { f: 'cover', is: 'both' } },
      { text: 'Vendors have to report. The hospital doesn’t.', after: 'cover', when: { f: 'cover', is: 'vendor' } },
      { text: 'It covers the big labs, which leaves out Corvane and Tamarack.', after: 'cover', when: { all: [{ f: 'cover', is: 'labs' }, { f: 'tate', is: 'none' }] } },
      { text: 'It covers hospitals and vendors now, since Senator Carraway asked why it didn’t.', after: 'price', when: { f: 'cover', is: 'labs' } },
      { text: 'The penalty is Medicare money, so it goes to Finance.', after: 'home', when: { f: 'home', is: 'finance' } },
      { text: 'It’s a public health duty, so it goes to the Health Committee.', after: 'home', when: { f: 'home', is: 'health' } },
      { text: 'The FTC enforces it, so it goes to Commerce.', after: 'home', when: { f: 'home', is: 'commerce' } },
      { text: 'Families can sue, so it probably goes to Judiciary.', after: 'home', when: { f: 'home', is: 'judiciary' } },
      { text: 'It’s headed for a committee where you have no friends.', after: 'inbox', when: { all: [{ f: 'home', is: 'elsewhere' }, { f: 'late', is: false }] } },
      { text: 'It’s two bills now, and only one is going to the Health Committee.', after: 'inbox', when: { all: [{ f: 'home', is: 'elsewhere' }, { f: 'late', is: true }] } },
      { text: 'From Teresa Boyle: a named person gets the warnings, and staff are told when a safety step is off.', after: 'nurse', when: { f: 'nurse', is: 'owner' } },
      { text: 'It bans turning off human approval. Teresa says nobody reads the approvals.', after: 'nurse', when: { f: 'nurse', is: 'ban' } },
      { text: 'Only serious harm and real near misses have to be reported.', after: 'blocks2', when: { f: 'cAgency', is: true } },
      { text: 'Reports are secret.', after: 'secret', when: { f: 'conf', is: 'secret' } },
      { text: 'The nurse’s name is private. The product and the count are public.', after: 'secret', when: { f: 'conf', is: 'split' } },
      { text: 'Reports are public.', after: 'secret', when: { f: 'conf', is: 'public' } },
    ],
  },
  {
    title: 'Loose ends', empty: 'Nothing right now.', warn: true,
    items: [
      { text: 'The model bill came from the people who pay for Wen’s fellowship.', after: 'want', when: { f: 'spec', is: 'draft' } },
      { text: 'Nobody has asked the spending committee for any money.', after: 'blocks2', when: { f: 'cMoney', is: false } },
      { text: 'You haven’t told the hospital association about the bill.', after: 'blocks2', when: { f: 'cAddis', is: false } },
      { text: 'Nobody has asked the health department how many reports it could read.', after: 'blocks2', when: { f: 'cAgency', is: false } },
      { text: 'Joanne Amsel hasn’t been told there’s a bill.', after: 'blocks2', when: { all: [{ f: 'cJoanne', is: false }, { not: { f: 'promise', is: 'friday' } }, { f: 'ruth', is: 'none' }] } },
    ],
  },
  {
    title: 'You promised',
    items: [
      { text: 'To call Joanne Amsel every Friday at four, news or not.', after: 'want', when: { f: 'promise', is: 'friday' } },
      { text: 'Joanne Amsel: “We’re going to find out what happened to your mother.”', after: 'want', when: { f: 'promise', is: 'findout' } },
      { text: 'Not to say the health department supports the bill.', after: 'blocks2', when: { f: 'cAgency', is: true } },
    ],
  },
]
