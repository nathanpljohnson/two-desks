import type { Doc } from '../engine.ts'

export const docs2: Record<string, Doc> = {
  priya2: {
    id: 'priya2', kind: 'Email', from: 'Priya Venn, legislative director', title: 'So it’s a bill',
    body: [
      'She’s decided she wants one. Here’s what we’re up against.',
      'We’re in the minority. She sits on Agriculture and Small Business, and neither one handles hospitals or software.',
      'So we need a partner from the majority, on a committee that does. That person will want something. Start thinking about what we can spare.',
      'The lawyers who draft bills work for all hundred senators. Bills that are already moving go first, and ours isn’t. Be nice to them.',
      'P',
    ],
  },
  model: {
    id: 'model', kind: 'Draft bill', from: 'The Safe Systems Fund', title: 'Model AI incident act (31 pp.)',
    body: [
      'We’re delighted to share ready-to-file language!',
      'Section 3 covers “any developer of a frontier model.” Section 9 lets any person bring a lawsuit for any violation. Section 14 authorizes $2,000,000,000.',
      'It’s beautifully formatted.',
      'Small print, page 31: The Safe Systems Fund supports fellowships in Congress.',
    ],
  },
  nine: {
    id: 'nine', kind: 'Email', from: 'Margaret Dunn, Office of the Legislative Counsel', title: 'Questions on your request',
    body: [
      'Thank you for this. Before I can draft, I need some decisions that are yours and not mine.',
      'Who has to report: the hospital, the company that sold the system, or both? Report what, and how soon? To whom?',
      'And what happens if they don’t? This last one matters more than people expect. Each kind of penalty amends a different law, and each of those laws belongs to a different committee.',
      'I can draft any of them. I can’t tell you which to want.',
    ],
  },
  logs: {
    id: 'logs', kind: 'Summary', from: 'State health department, February 16', title: 'What the system’s records show',
    body: [
      'The records we have show Larkspur warning the hospital that its bed counts looked out of date.',
      'The warnings went to the email address of someone who left the hospital last summer.',
      'No one opened them.',
      'We haven’t reached a conclusion about any patient.',
    ],
  },
  week2: {
    id: 'week2', kind: 'Calendar', from: 'Marcus Bell, scheduler', title: 'This week, such as it is',
    body: [
      'Four slots again. I tried for five. Five has been given to a delegation of beekeepers, whom she likes.',
      'Funding requests are due to Priya Friday. If it isn’t on her list, it isn’t in anybody’s bill.',
    ],
  },
  addis: {
    id: 'addis', kind: 'Letter', from: 'Glenn Addis, the hospital association', title: 'To every Senate office, on hospital error reports',
    body: [
      'Our members want to do the right thing. We also remember what happens when a hospital does.',
      'There’s already a federal law that lets hospitals report safety problems in confidence, so people will speak up. If a nurse’s report ends up on the front page, there won’t be a second one.',
      'We could support a bill that kept reports confidential. We’d have to oppose one that published them.',
    ],
  },
  jonah: {
    id: 'jonah', kind: 'Text', from: 'Jonah Reyes, health aide to Sen. Carraway', title: 'Re: your thing',
    body: ['Boss is VERY interested. Rural hospitals are his whole deal. This is great stuff!! 🏥', 'Haven’t got him to focus on the paper yet but he’s going to love it.'],
  },
  tate: {
    id: 'tate', kind: 'Redline', from: 'Office of Sen. Miriam Tate', title: 'An idea for you!',
    body: [
      'Sen. Tate’s bill, the American Frontier AI Act, is moving in Commerce this month. We’d love to have Harlan in it.',
      'We’ve added this for her, new section 22: “Not later than two years after the date of enactment, the Secretary shall submit to Congress a study on the use of artificial intelligence in rural hospitals.”',
      'We can say it’s inspired by Harlan.',
    ],
  },
  terms: {
    id: 'terms', kind: 'One page', from: 'Jonah Reyes, for Sen. Carraway', title: 'What we’d need',
    body: [
      'He’s on the Health Committee and he’s close to the chair. If the bill goes to Health, he can probably get it a hearing. He’d need:',
      '1. To be the lead sponsor. She’d be second.',
      '2. To call it the Rural Care Technology Act.',
      '3. No new money in it. He’s told people back home he won’t spend any.',
      'He knows that’s a lot. She can pick one to keep.',
    ],
  },
  review: {
    id: 'review', kind: 'Report', from: 'State health department, April 29', title: 'Tamarack Valley Health, findings',
    body: [
      'Between January 1 and January 3, 212 transfers were delayed. The system was working from bed counts that were up to nine hours old. It warned the hospital, and the warnings weren’t read.',
      'The step requiring a nurse’s approval had been turned off on December 22, following advice from the vendor.',
      'We reviewed the death of Patient A. Patient A was seriously ill. The delay possibly contributed to the death. We can’t say more than that, and we don’t expect to be able to.',
      'No law required the hospital or the vendor to report any of this to us. We learned of it from a newspaper.',
    ],
  },
}
