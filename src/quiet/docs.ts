import type { Doc } from '../engine.ts'

export const docs: Record<string, Doc> = {
  dana: {
    id: 'dana', kind: 'Email', from: 'Dana Whitlow, staff director', title: 'Where things stand',
    body: [
      'Welcome. You’ll hear people call Tom “Chairman” today. He isn’t yet. The Senate has to pass an organizing resolution before committees change hands. Until it does, Senator Haverford is still chairman, his staff still runs the committee, and Tom is the ranking member with a very good mood.',
      'It could be weeks.',
      'You work for Tom. You don’t work for “the committee,” whatever your badge says. But we’ll need the other side’s people every single week for two years, so don’t surprise them for sport.',
      'D',
    ],
  },
  launch: {
    id: 'launch', kind: 'Company post', from: 'Halcyon Frontier, November 2', title: 'Introducing Meridian-4',
    body: [
      'Today we’re releasing Meridian-4, our most capable model.',
      'Before release, Meridian-4 was tested for dangerous capabilities by our own teams and by Bellwether Assurance, an independent evaluator. In the configuration we are releasing, Bellwether found no critical capability.',
    ],
  },
  email: {
    id: 'email', kind: 'Email', from: 'A Halcyon Frontier work address, 6:52 a.m.', title: 'Meridian-4 testing',
    body: [
      'You don’t know me. I work on evaluations at Halcyon. I saw you’d been hired.',
      'What we said in November about Meridian-4 isn’t the whole story. There was an earlier test. It came out much worse and it was left out.',
      'I have forty files. Tell me where to send them. I can do it before my team meets at ten.',
      'I’m writing from my laptop at my desk so I have to be quick.',
      'R.',
    ],
  },
  rules: {
    id: 'rules', kind: 'Draft', from: 'Dana Whitlow, staff director', title: 'Committee rules, new Congress, redline',
    body: [
      'Rule on quorums, last Congress: a majority of members must be present to report a bill, including at least one member of the minority.',
      'Proposed change: strike “including at least one member of the minority.”',
      'Rule on subpoenas, last Congress: the chair may issue one if the ranking member agrees, or if 72 hours pass, not counting weekends, without an objection. Otherwise the committee votes.',
      'Proposed change: none yet. Tom would like one.',
      'Note from Dana: We have to publish something by March 1.',
    ],
  },
  week: {
    id: 'week', kind: 'Calendar', from: 'You', title: 'Wednesday',
    body: [
      'Four blocks. The rest of the day belongs to a fire drill, which is on the calendar, and Cole, who isn’t.',
      'Marguerite Oyelaran, head of policy at Halcyon, has offered a briefing: “just background, no paper.”',
      'Dr. Anil Sato, who used to run tests at the government’s AI testing center, has an hour and strong opinions.',
      'The ferry safety file is due to Dana. A nominee’s hearing prep is due to everyone.',
    ],
  },
  chart: {
    id: 'chart', kind: 'One page', from: 'Helen Marsh, attorney for R.', title: 'Chart, cropped',
    body: [
      'Two bars. The left one is labeled “v3, Oct 14” and has the number 71 above it. The right one is labeled “release, Oct 29” and has the number 22.',
      'There’s no label on the axis. The bottom inch has been cut off.',
      'Cover note from Helen Marsh: This page is for staff only. The missing strip had names on it. Please don’t describe it to anyone outside your office without speaking to me.',
    ],
  },
  draft: {
    id: 'draft', kind: 'Draft', from: 'Cole Abbott, communications', title: 'Letter to Halcyon, my version',
    body: [
      'Dear Dr. Voss:',
      'I write regarding the October 14 capability evaluation of Meridian-4 (version 3), which returned a score of 71 and was not disclosed to the public.',
      'Please provide that evaluation, and all communications about it, within seven days.',
      'Cole: See how specific that is?? They can’t wriggle out of it.',
    ],
  },
  reply: {
    id: 'reply', kind: 'Letter', from: 'Counsel for Halcyon Frontier, January 19', title: 'Response on Meridian-4',
    body: [
      'An evaluation run in mid-October was discarded because some of the test questions had appeared in the model’s training data. Results from a contaminated test aren’t meaningful, and it would have been misleading to publish them.',
      'The October 29 evaluation was run on the configuration that was released to the public. We stand by our statement.',
      'We’re glad to brief your staff in person. It would help us prepare to know what prompted your interest.',
    ],
  },
}
