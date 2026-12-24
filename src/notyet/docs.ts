import type { Doc } from '../engine.ts'

export const docs: Record<string, Doc> = {
  welcome: {
    id: 'welcome', kind: 'Email', from: 'Priya Venn, legislative director', title: 'How the Senator works',
    body: [
      'The Senator reads everything, with a pencil. She’ll ask how she handled it last time, and she’ll already half remember. She doesn’t mind “I don’t know.” She minds finding out later that you did.',
      'Votes, cosponsorships, and anything with her signature go to her, every time, even when it’s obvious.',
      'You work for me. If you can’t find me and it can’t wait, go to her. Then tell me.',
      'P',
    ],
  },
  ledger: {
    id: 'ledger', kind: 'Press clip', from: 'The Harlan Ledger, 6:10 a.m.', title: '“The AI overrode us,” nurse says after patient dies',
    body: [
      'Transfers between hospitals in the Tamarack Valley Health network ran hours late over the holiday weekend, and one patient died while waiting for a bed, according to two employees.',
      '“The AI overrode us,” said a nurse who asked not to be named because she is not allowed to speak to reporters. She said the scheduling system, called Larkspur, kept moving patients down the list.',
      'A hospital spokesperson confirmed “a software issue affecting transfers” and would not say more.',
      'Larkspur is sold by Corvane Systems and runs on a model made by Wexmoor AI. Neither company responded by deadline.',
    ],
  },
  luis1: {
    id: 'luis1', kind: 'Email', from: 'Luis Ferrer, state director', title: 'The family',
    body: [
      'The woman who died is Ruth Amsel, 71, from Harlan. Saturday morning, January 2. Her daughter Joanne taught my nephew. I have her number.',
      'Joanne does not know the papers have this. The Ledger didn’t print the name, but everyone in Harlan can work it out.',
      'The hospital says transfers between its sites ran late all weekend. They won’t say why.',
      'Tell me what you want me to do and I’ll do it. I’d just want to do it soon.',
    ],
  },
  halden: {
    id: 'halden', kind: 'Statement', from: 'Wexmoor AI, sent to reporters 7:02 a.m.', title: 'Statement on Tamarack Valley Health',
    body: [
      'Our hearts are with everyone affected by the events at Tamarack Valley Health.',
      'We have completed a preliminary review. The Wexmoor model used in this deployment performed as designed.',
      'Wexmoor provides general-purpose models to business customers, who are responsible for how those models are configured and used in their own products.',
      'We will support our customer’s review in any way that is appropriate.',
    ],
  },
  facts: {
    id: 'facts', kind: 'Your notes', from: 'You', title: 'What you have, Tuesday noon',
    body: [
      'Hospital, on the record: 212 transfers late, Friday to Sunday.',
      'Luis, from the county record: Ruth Amsel died Saturday morning with a transfer pending. Nobody has said why it was late, or whether that mattered.',
      'Wexmoor’s statement covers Wexmoor’s model. It does not mention Corvane.',
      'Corvane’s website: Larkspur is used by 19 other hospitals in the state.',
      'The big AI bill this spring covers only companies that train the very largest models.',
      'Old file: in 2023 the Senator signed a letter supporting a rural health technology grant. Tamarack used part of it to buy Larkspur.',
      'State health department: a review is open. No date.',
      'The nurse has not said what “overrode” means.',
    ],
  },
  wen: {
    id: 'wen', kind: 'Draft analysis', from: 'Wen Li, fellow', title: 'Larkspur: how it could fail (4 pp.)',
    body: [
      'Short version: we can’t tell from outside, and there are three ordinary ways this happens.',
      'One, the system ranks transfers in a way nobody intended. Two, a person was supposed to approve changes and that step was missing or ignored. Three, the bed counts it was reading were old, and it did a sensible thing with bad numbers.',
      'The first thing I’d ask is who had to say yes before a patient moved down the list, and whether that step was switched on.',
      'The logs would settle most of this. The hospital’s contract may say it can’t share them.',
    ],
  },
  week: {
    id: 'week', kind: 'Calendar', from: 'Marcus Bell, scheduler', title: 'Wednesday, your day',
    body: [
      'The calendar shows seven blocks. You have four. The calendar is aspirational.',
      'Broadband memo is due to Priya at 4.',
      'The defense advisor wants you for export controls. She says it’s twenty minutes. It’s never twenty minutes.',
      'Neil Ostrander called twice. He had your job before Doug did. He now has a nicer coat.',
    ],
  },
  luis2: {
    id: 'luis2', kind: 'Text and photo', from: 'Luis Ferrer, 2:10 p.m.', title: 'You need to see this before she talks to anyone',
    body: [
      'Photo of a one-page hospital memo dated December 22.',
      '“Effective today, the nurse approval step for transfer changes is turned off through January 4 to reduce delays during reduced staffing. The system will apply changes automatically.”',
      'The signature line is cropped out.',
      'Luis: Got this from someone I trust. Haven’t confirmed it with the hospital. Don’t know who signed it or who asked for it.',
    ],
  },
  ticket: {
    id: 'ticket', kind: 'Support ticket', from: 'Sent to you by a Ledger reporter, January 28', title: 'Corvane support, ticket closed December 21',
    body: [
      'Customer (Tamarack Valley Health): We’re short on nurses through New Year’s. Approvals are backing up. What do other sites do?',
      'Corvane support: Many customers turn off the approval step during short staffing. Larkspur is built to run on its own. You can switch it off under Settings, Transfers.',
      'Customer: Any risk?',
      'Corvane support: We recommend turning it back on when you’re fully staffed. Closing this ticket. Please rate your experience!',
    ],
  },
}
