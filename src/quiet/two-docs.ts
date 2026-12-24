import type { Doc } from '../engine.ts'

export const docs2: Record<string, Doc> = {
  cover: {
    id: 'cover', kind: 'Letter', from: 'Counsel for Halcyon Frontier, March 1', title: 'Production of documents',
    body: [
      'Please find enclosed 61,212 pages in response to the committee’s request.',
      'With this delivery, Halcyon’s production is substantially complete.',
    ],
  },
  index: {
    id: 'index', kind: 'List', from: 'Counsel for Halcyon Frontier', title: 'Index to the 61,212 pages',
    body: [
      'Pages 1 to 38,400: Marketing and press materials.',
      'Pages 38,401 to 57,950: Employee handbooks, all versions, all languages.',
      'Pages 57,951 to 61,190: Meridian-4 launch planning, September and October.',
      'Pages 61,211 to 61,232: Meridian-4 launch planning, November.',
      'Pages are numbered in order.',
    ],
  },
  dana3: {
    id: 'dana3', kind: 'Email', from: 'Dana Whitlow, staff director', title: 'So now it’s real',
    body: [
      'He’s chairman. You may use the letterhead.',
      'Reminders. The subpoena rule stayed the way it was. Senator Haverford can agree, or he can say nothing for 72 hours, weekends not included, and we can send one. If he objects, the committee votes.',
      'A hearing needs a week’s public notice. Written testimony is due a day ahead.',
      'I’ve watched four chairs find out what these rules let them do. I’ve watched three of them find out what it cost.',
      'D',
    ],
  },
  week3: {
    id: 'week3', kind: 'Calendar', from: 'You', title: 'Monday, March 8',
    body: [
      'Four blocks. Bea has put a hold on April 15 for a hearing, in pen.',
      'Priscilla Ong, who led the testing at Bellwether, called the main line. She left her name and nothing else.',
      'The ferry people are back. They’ve brought a model of a ferry.',
    ],
  },
  rlist: {
    id: 'rlist', kind: 'One page', from: 'Helen Marsh, attorney for R.', title: 'What my client found',
    body: [
      'My client spent the weekend comparing the October 14 questions, from memory, with a public archive of old test questions.',
      'Of the hundred, my client can match thirty-one. If those were in the archive, they were very likely in the training data.',
      'So Halcyon’s lawyers told you the truth about that. My client asked me to say this to you before you heard it anywhere else.',
      'Staff only, please.',
    ],
  },
  regrets: {
    id: 'regrets', kind: 'Letter', from: 'Office of Dr. Lena Voss, Halcyon Frontier', title: 'Your kind invitation',
    body: [
      'Dr. Voss is honored by the Chairman’s invitation to testify on April 15. Unfortunately, a long-standing commitment prevents her from attending.',
      'We’re pleased to offer Marguerite Oyelaran, our head of policy, who can speak to all of the committee’s questions.',
    ],
  },
  tolliver: {
    id: 'tolliver', kind: 'Email', from: 'Isaac Roth, chief counsel for the minority', title: 'Our witness',
    body: [
      'We’d like Grant Tolliver on the panel. He runs the Open Builders Alliance. He thinks a federal testing law would hand the industry to three companies and call it safety.',
      'You’ll hate him. He’s very good.',
      'I’d rather do this by asking.',
    ],
  },
  log: {
    id: 'log', kind: 'List', from: 'Counsel for Halcyon Frontier, April 8', title: 'Documents withheld',
    body: [
      'Pages 61,191 to 61,210 are withheld as confidential communications with counsel.',
      'Among them: Email, October 20. From: K. Dole. To: Evaluations team. Subject: Rerun timing.',
      'K. Dole is Halcyon’s vice president for product.',
    ],
  },
  testimony: {
    id: 'testimony', kind: 'Testimony', from: 'Halcyon Frontier, received 11:04 p.m.', title: 'Statement for April 15',
    body: [
      'Halcyon supports outside testing. Every version of Meridian-4 that raised a concern was examined by an independent evaluator.',
      'We look forward to working with the committee on sensible, flexible, nationally consistent standards.',
    ],
  },
  dole: {
    id: 'dole', kind: 'Email', from: 'Halcyon Frontier, page 61,204', title: 'Rerun timing',
    body: [
      'From: K. Dole. To: Evaluations team. October 20.',
      '“Agree the Oct 14 set is probably dirty, so I’m not worried about the 71. But do not rerun until after launch. A clean run is a week and we don’t have a week.”',
      'Reply, from someone whose name is blacked out: “OK. For the record I’d rather know.”',
    ],
  },
}
