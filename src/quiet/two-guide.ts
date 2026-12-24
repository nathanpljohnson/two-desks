import type { Cond } from '../engine.ts'
import type { Guide } from '../pack.ts'
import type { Fact2 } from './two.ts'

type C = Cond<Fact2>

const contract: C = { all: [{ f: 'letter', is: 'joint' }, { f: 'roth', is: 'topic' }, { not: { f: 'rules', is: 'drop' } }, { f: 'final', is: 'hold' }] }
const cosigned: C = { all: [{ f: 'letter', is: 'joint' }, { f: 'roth', is: 'topic' }, { not: { f: 'rules', is: 'drop' } }] }

export const guide2: Guide<Fact2> = {
  stand: {
    boxes: [
      'In January, a Halcyon engineer, R., said a bad test went unmentioned.',
      'Halcyon’s answer: the test was spoiled, so it didn’t count.',
      { when: { any: [{ f: 'final', is: 'public' }, { f: 'final', is: 'quiet' }] }, text: 'R. was let go in February. Helen Marsh is their lawyer.' },
      { when: { f: 'final', is: 'own' }, text: 'R. is still on leave. Helen Marsh is their lawyer.' },
      { when: { f: 'final', is: 'hint' }, text: 'R. was moved to another team. Helen Marsh is their lawyer.' },
      { when: { any: [{ f: 'final', is: 'hold' }, { f: 'final', is: 'drop' }] }, text: 'R. still works there, unidentified. Helen Marsh is their lawyer.' },
    ],
    pause: [
      'October 14: 71, not announced. October 29: 22, announced. Higher is worse.',
      { when: { f: 'prod', is: 'claim' }, text: 'The Chairman has publicly claimed 60,000 pages reviewed. You’d read four.' },
      { when: { f: 'prod', is: 'gap' }, text: 'Twenty pages are missing. You’ve asked Halcyon’s lawyers where they went.' },
      { when: { f: 'prod', is: 'read' }, text: 'You and your staff are reading all sixty thousand pages.' },
      { when: { f: 'oyelaran', is: 'told' }, text: 'Oyelaran, Halcyon’s head of policy, learned in January you’d heard about October.' },
      { when: { all: [{ f: 'bOyelaran', is: true }, { not: { f: 'oyelaran', is: 'told' } }] }, text: 'Marguerite Oyelaran is Halcyon’s head of policy. You met in January.' },
      { when: { f: 'bOyelaran', is: false }, text: 'Marguerite Oyelaran speaks for Halcyon. You passed on her first briefing.' },
    ],
    blocks3: [
      'The hearing: how Halcyon tested Meridian-4. You’re drafting a testing bill, too.',
      { when: { f: 'brief', is: 'accept' }, text: 'Your document request is on hold while you talk to Halcyon.' },
      { when: { f: 'brief', is: 'terms' }, text: 'You took Halcyon’s engineers and kept the document request running.' },
      { when: { f: 'brief', is: 'decline' }, text: 'You turned Halcyon’s engineers down. The document request stands.' },
      'Senator Haverford leads the minority side now. Isaac Roth is his counsel.',
    ],
    tester: [
      'Bellwether is the outside evaluator that tested Meridian-4 for Halcyon.',
      'Halcyon’s launch post said Bellwether found “no critical capability.”',
      { when: { all: [{ f: 'qBell', is: true }, { not: contract }] }, text: 'In January, R. thought Bellwether had been given four days.' },
    ],
    match: [
      'In January, Halcyon’s lawyers said the October 14 test was spoiled.',
      '“Spoiled” means the model had already seen some of the questions.',
      { when: { f: 'circle', is: 'full' }, text: 'The Chairman knows R.’s name. You told him in January.' },
      { when: { f: 'circle', is: 'bounded' }, text: 'The Chairman knows there’s a source. You didn’t give him the name.' },
      { when: { f: 'circle', is: 'nothing' }, text: 'In January you told the Chairman “nothing solid.” He found out otherwise.' },
    ],
    invite: [
      { when: { f: 'wrong', is: 'tell' }, text: 'The Chairman knows the October test wasn’t clean. He’s changed his question.' },
      { when: { f: 'wrong', is: 'soft' }, text: 'The Chairman dropped “clean.” He hasn’t grasped that the test was spoiled.' },
      { when: { f: 'wrong', is: 'after' }, text: 'The Chairman still plans to call October “a clean test.”' },
      { when: { f: 'bell', is: 'friendly' }, text: 'Priscilla Ong of Bellwether will testify, under a subpoena she wanted.' },
      { when: { f: 'bell', is: 'informal' }, text: 'Priscilla Ong of Bellwether talked in confidence. You can’t use it.' },
      { when: { f: 'bell', is: 'leave' }, text: 'Priscilla Ong of Bellwether is keeping her agreement not to talk.' },
      'A subpoena goes out if Haverford agrees or stays silent 72 hours.',
    ],
    panel: [
      { when: { f: 'voss', is: 'date' }, text: 'Dr. Voss is coming April 15. Both parties approved a backup subpoena.' },
      { when: { f: 'voss', is: 'vp' }, text: 'Halcyon is sending Marguerite Oyelaran, its head of policy, on April 15.' },
      { when: { f: 'voss', is: 'threat' }, text: 'The subpoena threat failed. Halcyon is sending Marguerite Oyelaran instead.' },
      { when: { f: 'roth', is: 'nothing' }, text: 'In January you promised Roth he’d know first. He didn’t.' },
      { when: { f: 'roth', is: 'source' }, text: 'In January you told Roth about an engineer. He wished you hadn’t.' },
      { when: cosigned, text: 'Roth’s boss, Senator Haverford, signed January’s letter along with your boss.' },
      { when: { all: [{ f: 'roth', is: 'topic' }, { not: cosigned }] }, text: 'In January you told Roth there were things you couldn’t tell him.' },
      { when: { f: 'voss', is: 'threat' }, text: 'Roth heard about that threat from Halcyon’s lawyers.' },
      { when: { all: [{ f: 'dRoth', is: true }, { not: { f: 'voss', is: 'threat' } }] }, text: 'Roth’s boss wants answers from the government’s testing center.' },
    ],
    power: [
      'The open question: why didn’t Halcyon rerun October’s spoiled test?',
      { when: { f: 'panel', is: 'refuse' }, text: 'You refused Roth’s witness. His side has asked for its own day.' },
      { when: { f: 'panel', is: 'stack' }, text: 'You took Roth’s witness, then outnumbered him four to one.' },
      { when: { f: 'panel', is: 'swap' }, text: 'You and Roth agreed to share testimony the minute it arrives.' },
      { when: { f: 'dCount', is: true }, text: 'You’ve counted eleven votes for a subpoena. Senator Pruitt could be twelfth.' },
      { when: { all: [{ f: 'dCount', is: false }, { f: 'voss', is: 'threat' }] }, text: 'You’ve counted eleven votes for a subpoena. That isn’t enough.' },
      { when: { all: [{ f: 'dCount', is: false }, { not: { f: 'voss', is: 'threat' } }] }, text: 'You still haven’t counted who’d vote for a subpoena.' },
    ],
    night: [
      { when: { f: 'voss', is: 'date' }, text: 'The hearing is tomorrow. Dr. Lena Voss testifies for Halcyon.', else: 'The hearing is tomorrow. Marguerite Oyelaran testifies for Halcyon.' },
      { when: { any: [{ f: 'power', is: 'ambush' }, { f: 'power', is: 'vote' }] }, text: 'You won Tuesday’s vote. The twenty pages are due April 26.' },
      { when: { f: 'power', is: 'trade' }, text: 'Haverford didn’t object. The twenty pages are due April 26.' },
      { when: { f: 'power', is: 'talk' }, text: 'You’re still negotiating for the twenty withheld pages.' },
      { when: { f: 'wrong', is: 'tell' }, text: 'The Chairman plans to ask why nobody ran the test again.' },
      { when: { f: 'wrong', is: 'soft' }, text: 'The Chairman plans to call October “a serious test.”' },
      { when: { f: 'wrong', is: 'after' }, text: 'The Chairman still plans to call October “a clean test.”' },
    ],
    hearing: [
      'Thirty-one of October’s hundred test questions were already public.',
      { when: { f: 'power', is: 'talk' }, text: 'You still don’t have the email titled “Rerun timing.”', else: 'Halcyon’s “Rerun timing” email is due April 26, by subpoena.' },
      { when: { f: 'night', is: 'chart' }, text: 'You’re showing R.’s chart. You didn’t ask Marsh first.' },
      { when: { f: 'night', is: 'ask' }, text: 'Halcyon’s statement claims outsiders examined every version that raised concerns.' },
      { when: { f: 'night', is: 'skip' }, text: 'You let Halcyon’s written claim about outside testing go for now.' },
    ],
    mail: [
      'K. Dole runs product at Halcyon. The 71 is October 14’s score.',
      { when: { f: 'note', is: 'date' }, text: 'Halcyon promised to rerun the test by the end of summer.' },
      { when: { f: 'note', is: 'who' }, text: 'The Chairman asked who decided against a rerun. He got no name.' },
      { when: { f: 'note', is: 'liar' }, text: 'The Chairman said Halcyon’s witness lied. He couldn’t say where.' },
      { when: { f: 'power', is: 'ambush' }, text: 'You sent the subpoena notice on a Friday. Roth’s side fought it.' },
      { when: { f: 'power', is: 'trade' }, text: 'Roth’s side let the subpoena through. You promised to sign their letter.' },
      { when: { f: 'power', is: 'vote' }, text: 'Roth’s side voted no on the subpoena. You’d warned them first.' },
      { when: { f: 'power', is: 'talk' }, text: 'You never sent a subpoena for the twenty withheld pages.' },
    ],
  },
  now: {
    match: 'R. found that 31 of October’s 100 questions were already public.',
    invite: 'Dr. Voss, who runs Halcyon, says she can’t come on April 15.',
    panel: 'Roth wants Grant Tolliver, who hates testing rules, as a witness.',
    power: 'Halcyon is withholding twenty pages. Haverford is on a plane until nine.',
    night: 'Halcyon’s testimony says outsiders examined every version that raised a concern.',
    mail: 'The email: “Do not rerun until after launch.” Another line helps Halcyon.',
  },
  lessons: {
    boxes: 'When documents arrive, read the index first, because a jump in the page numbers tells you what to ask for.',
    pause: 'Take the briefing when a company offers one, but don’t pause a document request to get it.',
    blocks3: 'A hearing can be stopped on the day by a rule you’ve never heard of, so ask the clerk early.',
    tester: 'If a confidentiality agreement is stopping a willing witness, ask their lawyer whether a subpoena would protect them.',
    match: 'When a source gets something wrong, tell your boss before the other side does, and bring what still holds.',
    invite: 'Before you threaten a subpoena, count the votes you’d need if the other side objects.',
    panel: 'The minority can demand a hearing day for its own witnesses, so think hard before refusing them one.',
    power: 'A rule may let you surprise the other side, but you’ll need them next week, so call them first.',
    night: 'Before you use a source’s document, look for a question you can ask from the company’s own words.',
    hearing: 'Ask a witness for something you can check later: a name, a date or a document.',
    mail: 'If you quote a document, include the sentence that helps the other side, because they’ll publish it if you don’t.',
  },
  top: ['power', 'night', 'mail', 'hearing', 'match', 'boxes', 'invite', 'panel', 'pause', 'tester'],
}
