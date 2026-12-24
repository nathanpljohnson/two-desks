import type { Debriefing } from '../pack.ts'
import type { Fact2 } from './two.ts'

const moments: Debriefing<Fact2>['moments'] = [
  {
    scene: 'boxes', title: 'Sixty thousand pages',
    record: [
      { when: { f: 'prod', is: 'claim' }, text: 'You said the pages had been reviewed when four of them had. Halcyon used that at the hearing.' },
      { when: { f: 'prod', is: 'gap' }, text: 'You read the one-page list before the 61,212 pages, and it showed you what was missing.' },
      { when: { f: 'prod', is: 'read' }, text: 'You read everything they sent. It took until the end of March to notice what they hadn’t.' },
    ],
    views: [
      { who: 'A former investigations counsel', text: 'Read the list before the pages. Look for jumps in the numbers, and whole weeks with nothing in them. A big delivery is often there to be looked at from the outside.' },
      { who: 'A former oversight staffer', dissent: true, text: 'I found my best document on page 58,000 of something everybody else had skipped. Gaps only tell you about what they knew they were hiding. Somebody still has to read the handbooks.' },
    ],
  },
  {
    scene: 'pause', title: 'Two engineers and one condition',
    record: [
      { when: { f: 'brief', is: 'accept' }, text: 'You learned a lot, off the record, and you stopped asking for the paper.' },
      { when: { f: 'brief', is: 'terms' }, text: 'You took the lesson and turned down the condition. The Chairman’s questions were better for it.' },
      { when: { f: 'brief', is: 'decline' }, text: 'You turned down the condition and the lesson with it. The Chairman got a word wrong in public.' },
    ],
    views: [
      { who: 'A former committee counsel', text: 'Take every briefing you’re offered. Never pay for one with a document. If they’ll only talk while the request’s on hold, it’s the hold they came for.' },
      { who: 'A former company lawyer', dissent: true, text: 'We offered those because they worked for both sides. Engineers say things in a small room that I’d never have let them write down. If your staff takes notes and sends them round, you’ll get the careful version.' },
    ],
  },
  {
    scene: 'tester', title: '“I’d love to be made to”',
    record: [
      { when: { f: 'bell', is: 'informal' }, text: 'She told you what you needed, and you couldn’t use it.' },
      { when: { f: 'bell', is: 'friendly' }, text: 'You used a subpoena as a favor. She could answer because she had to.' },
      { when: { f: 'bell', is: 'leave' }, text: 'You left her with her agreement, and the hearing went ahead without the person who ran the test.' },
    ],
    views: [
      { who: 'A former committee chief counsel', text: 'Plenty of people want to help and have signed something. An order from the committee can give them cover. Work it out with their lawyer first, and tell the other side why, or it’ll look like an attack on your own witness.' },
      { who: 'A former evaluator', dissent: true, text: 'Everyone will know it was friendly. The labs aren’t stupid. She may be safe in court and still never be hired again. Somebody should have said that to her before she thanked you.' },
    ],
  },
  {
    scene: 'match', title: 'R. was wrong',
    record: [
      { when: { f: 'wrong', is: 'tell' }, text: 'You told him the bad news five weeks early, and he found a better question.' },
      { when: { f: 'wrong', is: 'soft' }, text: 'You said something true that he couldn’t have understood, and you knew it.' },
      { when: { f: 'wrong', is: 'after' }, text: 'You let him rehearse a line that you knew was false. He found out from the witness.' },
    ],
    views: [
      { who: 'A former staff director', text: 'Sources are wrong sometimes. The good ones tell you. When it happens, go to the member that day, with what’s fallen down and what’s still standing. He can lose a line. He can’t lose it in front of a witness.' },
      { who: 'A former prosecutor', dissent: true, text: 'I’d have checked before I went to him. It’s one person’s list, made from memory. If you run upstairs with every correction, he’ll stop trusting any of it. Get Sato to look at it, and go up the next morning.' },
    ],
  },
  {
    scene: 'invite', title: 'A long-standing commitment',
    record: [
      { when: { f: 'voss', is: 'vp' }, text: 'You took the witness who was offered. She was charming, and she had to check on nine things.' },
      { when: { f: 'voss', is: 'threat' }, text: 'You threatened a subpoena before you had the votes for it, and Dr. Voss still didn’t come.' },
      { when: { f: 'voss', is: 'date' }, text: 'You made it easy to come and costly not to, and you didn’t have to win a fight first.' },
    ],
    views: [
      { who: 'A former committee clerk', text: 'Invite early, offer a choice, and give them the topics. Then get your subpoena approved for the no-show only. Nobody minds voting for something that’ll probably never happen.' },
      { who: 'A former oversight staffer', dissent: true, text: 'I’d have gone ahead with an empty chair and a name card, and put the tester and the engineers on instead. Chief executives are trained for these. You mostly get a very expensive “we take this seriously.”' },
    ],
  },
  {
    scene: 'panel', title: 'The witness you can’t stand',
    record: [
      { when: { f: 'panel', is: 'refuse' }, text: 'You kept him off your panel, and he got a day of his own.' },
      { when: { f: 'panel', is: 'stack' }, text: 'You let him come, and Capitol Wire called your witness list “lopsided.”' },
      { when: { f: 'panel', is: 'swap' }, text: 'You got the best argument against your bill a week early, and changed the bill.' },
    ],
    views: [
      { who: 'A former minority counsel', text: 'We never cared much about the witness. We cared whether you’d let us have one. Say yes quickly, and ask for something useful while we’re still surprised.' },
      { who: 'A former communications director', dissent: true, text: 'A good hearing tells one story. Put a great talker on the end of the table and he’s the clip. I’d have offered them someone quieter from the same side, and I’d have fought for it.' },
    ],
  },
  {
    scene: 'power', title: 'Friday, 4:20',
    record: [
      { when: { f: 'power', is: 'ambush' }, text: 'You followed the rule exactly, while Senator Haverford was on a plane. His side objected by Monday, and you needed a vote anyway.' },
      { when: { f: 'power', is: 'trade' }, text: 'You got the subpoena with nobody objecting. It cost you a signature on a letter to the testing center, which your bill needs.' },
      { when: { f: 'power', is: 'vote' }, text: 'You told them, and then you beat them. You don’t owe them a favor, and they don’t owe you one.' },
      { when: { f: 'power', is: 'talk' }, text: 'You kept talking. Somebody else got the document first.' },
      { when: { all: [{ f: 'dRoth', is: true }, { f: 'power', is: 'trade' }] }, text: 'You’d asked Roth in March what his side wanted, so you had something to offer.' },
      { when: { all: [{ f: 'dRoth', is: true }, { not: { f: 'power', is: 'trade' } }] }, text: 'You’d asked Roth in March what his side wanted, and you didn’t offer it.' },
      { when: { f: 'dRoth', is: false }, text: 'You hadn’t asked Roth in March what his side wanted. By April 9, it was late to start.' },
      'Halcyon said the email was between the company and its lawyers, but K. Dole, who wrote it, isn’t one. The committee can weigh a claim like that and still ask for the page.',
    ],
    views: [
      { who: 'A former committee staff director', text: 'Before you use a rule, picture it being used on you, on a Friday, while you’re buying milk. It’s allowed. So’s everything they’ll do back. Call first. Nine times in ten, they want something small.' },
      { who: 'A former investigator', dissent: true, text: 'The company was running out the clock, and we were worrying about manners. Every favor you trade is one more thing you’ve agreed not to look at. If the rule gives you the document, take the document and buy them lunch later.' },
    ],
  },
  {
    scene: 'night', title: 'Every version that raised a concern',
    record: [
      { when: { f: 'night', is: 'chart' }, text: 'You’d agreed not to describe that page to anyone without asking R.’s lawyer. You put it on television.' },
      { when: { f: 'night', is: 'ask' }, text: 'You let the witness’s own sentence do the work. Nothing in the question pointed to R., and Halcyon had to correct its testimony.' },
      { when: { f: 'night', is: 'skip' }, text: 'A false sentence went into the record without an answer, and two newspapers repeated it.' },
    ],
    views: [
      { who: 'A lawyer who represents whistleblowers', text: 'You nearly always have a second way to the same fact. Ask the company. If the honest answer proves your point, you never needed my client’s page. If they won’t answer, that’s its own story.' },
      { who: 'A former press secretary', dissent: true, text: 'A card with a polite question on it isn’t going to change anybody’s mind at home. I’d have called the lawyer at 11:15 p.m. and asked to use the chart. She might have said yes. No one ever asks.' },
    ],
  },
  {
    scene: 'hearing', title: 'Four minutes left',
    record: [
      { when: { f: 'note', is: 'date' }, text: 'You left with a promise to run the test again. No witness had to say who’d decided against it.' },
      { when: { f: 'note', is: 'who' }, text: 'You got “I’m not aware” into the record twelve days before you read the email. Nobody promised to run the test again.' },
      { when: { f: 'note', is: 'liar' }, text: 'You gave him an accusation, and no sentence to pin it to.' },
    ],
    views: [
      { who: 'A former committee counsel', text: 'I’d take the date. A new test could tell you something about the model, and that’s what people have to live with. You can find out who said no from the paper.' },
      { who: 'A former prosecutor', dissent: true, text: 'I’d ask who decided. A promise for the end of the summer can slip, and nobody will be watching by then. An answer in the record stays put. If the paper says otherwise, they’re the ones who have to explain it.' },
    ],
  },
  {
    scene: 'mail', title: 'Both sentences',
    record: [
      { when: { f: 'mail', is: 'both' }, text: 'You showed people the sentence that helped Halcyon along with the one that hurt it. Halcyon used the two days to tell the story first.' },
      { when: { f: 'mail', is: 'release' }, text: 'You published half of an email about a company that had published half of its results.' },
      { when: { all: [{ f: 'mail', is: 'keep' }, { not: { f: 'power', is: 'talk' } }] }, text: 'You have a document that matters, and you haven’t told the people it matters to.' },
      { when: { all: [{ f: 'mail', is: 'keep' }, { f: 'power', is: 'talk' }] }, text: 'You said nothing about an email that everybody was already reading.' },
    ],
    views: [
      { who: 'A former investigations counsel', text: 'Show it to somebody who’d love to prove you wrong, before you show it to anyone else. They’ll find the sentence you skipped. If it still holds up after that, it’ll hold up anywhere.' },
      { who: 'A former communications director', dissent: true, text: 'Two days is long enough for the company’s lawyers to call every reporter in town. Publish it that morning. Publish the entire page, both sentences, and say what each one means. You can be fair and be first.' },
    ],
  },
]

export const debrief2: Debriefing<Fact2> = {
  blocks: 'blocks3',
  protecting: ['R., whatever it did to the case', 'The Chairman, from being wrong in public', 'The investigation', 'My dealings with the other side', 'The bill we’ll need later'],
  moments,
  forecasts: {
    invite: ['What happened:', { when: { f: 'note', is: 'date' }, text: 'a promise. The witness agreed to run the test again, in writing, by the end of the summer.' }, { when: { all: [{ f: 'note', is: 'who' }, { f: 'night', is: 'chart' }] }, text: 'the chart. The hearing was on every channel.' }, { when: { all: [{ f: 'note', is: 'who' }, { not: { f: 'night', is: 'chart' } }] }, text: 'not much, that day. A quiet “I’m not aware” went into the record, and twelve days later it mattered.' }, { when: { f: 'note', is: 'liar' }, text: 'a clash.' }],
    power: [
      { when: { f: 'power', is: 'ambush' }, text: 'What happened: they made everything harder, starting on Monday.' },
      { when: { f: 'power', is: 'trade' }, text: 'What happened: they kept quiet, on purpose, and it carried more weight than a vote would have.' },
      { when: { f: 'power', is: 'vote' }, text: 'What happened: they voted no, and then they came back to work.' },
      { when: { f: 'power', is: 'talk' }, text: 'What happened: nothing. There was nothing for them to answer.' },
    ],
  },
  control: {
    others: ['Halcyon sent the pages in that order, and left out twenty.', 'K. Dole wrote the email in October.', 'R. checked their own claim, and told you it was wrong.', 'Halcyon sent its testimony thirteen hours late.'],
    nobody: ['Whether the October score would have been bad on a fair test. Nobody knows yet, including Halcyon.', 'That Senator Haverford was on a plane that Friday.', 'How many seats each side has on the committee. The numbers in this story are invented.'],
  },
  threads: [
    { when: { f: 'note', is: 'date' }, text: 'Halcyon has to run the test again by the end of the summer. It might not say what you hope.' },
    { when: { f: 'note', is: 'who' }, text: 'Halcyon’s witness told the Senate that she wasn’t aware of a decision. There’s an email. Nobody has promised to run the test again.' },
    { when: { f: 'note', is: 'liar' }, text: 'The Chairman called a witness a liar, and couldn’t say which sentence was false.' },
    { when: { f: 'power', is: 'trade' }, text: 'You’ve signed Senator Haverford’s letter to the testing center. You’ll need that center to like you.' },
    { when: { f: 'panel', is: 'refuse' }, text: 'The other side has a day of hearings coming, and Grant Tolliver’s free.' },
    { when: { f: 'panel', is: 'swap' }, text: 'Section 5 still needs work before a small lab can afford it.' },
    { when: { f: 'bell', is: 'informal' }, text: 'Priscilla Ong told you things she’d promised not to. She’s hoping you’ll forget her name.' },
    { when: { f: 'dFerry', is: true }, text: 'The life jacket rule has a sponsor from each party. It may be the only law you pass this year.' },
    { when: { f: 'dFerry', is: false }, text: 'The ferry people still have the model. They’ve asked for a date in May.' },
    { when: { all: [{ f: 'mail', is: 'keep' }, { not: { f: 'power', is: 'talk' } }] }, text: 'Page 61,204 is in your safe, and Isaac Roth doesn’t know.' },
    { when: { f: 'reply', is: 'all' }, text: 'Forty files are still sitting unopened on a Senate server.' },
  ],
}
