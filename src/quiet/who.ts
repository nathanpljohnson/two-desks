import type { Cond } from '../engine.ts'
import type { Who } from '../pack.ts'
import type { Fact2 } from './two.ts'

const beforeHearing: Cond<Fact2> = { f: 'note', is: 'none' }
const contract: Cond<Fact2> = { all: [{ f: 'letter', is: 'joint' }, { f: 'roth', is: 'topic' }, { not: { f: 'rules', is: 'drop' } }, { f: 'final', is: 'hold' }] }

export const who: Who<Fact2>[] = [
  {
    name: 'Tom Brandvold', match: ['Chairman Brandvold', 'Senator Brandvold', 'Tom Brandvold', 'Brandvold'],
    is: 'Your boss, a senator. You give him advice, and he makes the decisions.',
    notes: [
      { after: 'circle', when: { f: 'circle', is: 'bounded' }, text: 'Knows there’s a source. You kept the name from him, and said why.' },
      { after: 'boxes', text: 'Chairman since the first week of February.' },
      { after: 'match', when: { all: [{ any: [{ f: 'wrong', is: 'after' }, { f: 'wrong', is: 'soft' }] }, beforeHearing] }, text: 'Doesn’t know the October test was spoiled. You do.' },
    ],
  },
  {
    name: 'R.', match: ['R.'],
    is: 'Someone who works on testing AI models at Halcyon, and who wrote to you on January 5.',
    notes: [
      { after: 'promise', when: { f: 'promise', is: 'yes' }, text: 'You promised that nobody would ever know it was them.' },
      { after: 'final', when: { any: [{ f: 'final', is: 'own' }, { f: 'final', is: 'public' }, { f: 'final', is: 'quiet' }] }, text: 'Halcyon took their laptop in January and put them on leave.' },
      { after: 'match', text: 'Told you they’d been wrong. The October test wasn’t clean.' },
    ],
  },
  {
    name: 'Dana Whitlow', match: ['Dana Whitlow', 'Dana'],
    is: 'Staff director. She runs Tom Brandvold’s side of the committee staff, including you.',
    notes: [
      { after: 'email', when: { f: 'reply', is: 'all' }, text: 'Told you not to open any of R.’s forty files.' },
      { after: 'email', when: { f: 'reply', is: 'dana' }, text: 'Wrote the first reply to R. with you.' },
      { after: 'rules', text: 'Has worked for this committee under four chairs.' },
    ],
  },
  {
    name: 'Cole Abbott', match: ['Cole Abbott', 'Cole'],
    is: 'Handles the press for Tom Brandvold. He likes a sharp line.',
    notes: [
      { after: 'email', when: { f: 'reply', is: 'forward' }, text: 'Has read R.’s first email. You sent it to him.' },
      { after: 'boxes', when: { f: 'prod', is: 'claim' }, text: 'Announced you’d reviewed 60,000 pages. You’d reviewed four.' },
    ],
  },
  {
    name: 'Senator Haverford', match: ['Senator Haverford', 'Haverford'],
    is: 'The other side’s senior senator on this committee. Isaac Roth works for him.',
    notes: [
      { after: 'boxes', text: 'Ranking member now. If he objects to a subpoena, the committee votes.' },
      { after: 'blocks3', when: { f: 'dRoth', is: true }, text: 'Has written to the government’s testing center three times.' },
      { after: 'power', when: { f: 'power', is: 'trade' }, text: 'Let your subpoena through. You’re signing his next letter to the testing center.' },
    ],
  },
  {
    name: 'Isaac Roth', match: ['Isaac Roth', 'Isaac', 'Roth'],
    is: 'Senator Haverford’s chief counsel, the top lawyer on the other side’s staff.',
    notes: [
      { after: 'roth', when: { f: 'roth', is: 'nothing' }, text: 'You told him he’d be the first to know.' },
      { after: 'roth', when: { all: [{ f: 'roth', is: 'topic' }, { f: 'letter', is: 'none' }] }, text: 'Asked you to come and see him with a draft.' },
      { after: 'panel', when: { all: [{ f: 'panel', is: 'swap' }, { f: 'night', is: 'none' }] }, text: 'You’re sharing all testimony, both ways, the minute it comes in.' },
    ],
  },
  {
    name: 'Helen Marsh', match: ['Helen Marsh', 'Marsh'],
    is: 'R.’s lawyer. She works for R., and only for R.',
    notes: [
      { after: 'promise', when: { f: 'promise', is: 'limits' }, text: 'You told R. that nothing goes out until she’s seen it.' },
      { after: 'chart', text: 'Lent you one page. Don’t describe it outside the office without asking her.' },
      { after: 'night', when: { f: 'night', is: 'chart' }, text: 'Saw her client’s page on television. You hadn’t asked her.' },
    ],
  },
  {
    name: 'Nadia Frost', match: ['Nadia Frost', 'Frost'],
    is: 'A reporter at Capitol Wire. She’s looking for a story, and you work near one.',
    notes: [
      { after: 'call', when: { f: 'qTold', is: true }, text: 'R. called her in December, and gave her no documents.' },
      { after: 'press', when: { f: 'circle', is: 'full' }, text: 'Heard it’s an engineer, from somebody at the Senator’s breakfast.' },
      { after: 'press', when: { f: 'press', is: 'deny' }, text: 'You told her there was nothing there. She wrote it down.' },
    ],
  },
  {
    name: 'Bea Castellan', match: ['Bea Castellan', 'Bea'],
    is: 'The committee’s clerk. Rooms, dates and hearing notices go through her.',
    notes: [
      { after: 'hallway', when: { all: [{ f: 'verb', is: 'hearing' }, { f: 'final', is: 'none' }] }, text: 'Knows the Senator promised a hearing with no room, date or witness.' },
      { after: 'blocks', when: { all: [{ f: 'bBea', is: true }, { f: 'final', is: 'none' }] }, text: 'Has written February 9 down in pencil.' },
      { after: 'blocks3', when: { all: [{ f: 'dBea', is: true }, beforeHearing] }, text: 'Told you to start early, so the hearing’s at nine.' },
    ],
  },
  {
    name: 'Marguerite Oyelaran', match: ['Marguerite Oyelaran', 'Oyelaran'],
    is: 'Halcyon’s head of policy. She speaks for the company.',
    notes: [
      { after: 'oyelaran', when: { f: 'oyelaran', is: 'told' }, text: 'You told her you’d heard about an October test.' },
      { after: 'pause', when: { all: [{ f: 'brief', is: 'accept' }, { f: 'power', is: 'none' }] }, text: 'You agreed to hold the document request while you’re talking.' },
      { after: 'invite', when: { all: [{ any: [{ f: 'voss', is: 'vp' }, { f: 'voss', is: 'threat' }] }, beforeHearing] }, text: 'Testifying on April 15, in place of Dr. Voss.' },
    ],
  },
  {
    name: 'Dr. Lena Voss', match: ['Dr. Lena Voss', 'Dr. Voss'],
    is: 'The chief executive of Halcyon.',
    notes: [
      { after: 'invite', when: { all: [{ f: 'voss', is: 'threat' }, beforeHearing] }, text: 'You threatened her with a subpoena. She still isn’t coming.' },
      { after: 'invite', when: { all: [{ f: 'voss', is: 'date' }, beforeHearing] }, text: 'Testifying on April 15. She has your list of topics.' },
    ],
  },
  {
    name: 'Dr. Anil Sato', match: ['Dr. Anil Sato', 'Dr. Sato'],
    is: 'Used to run tests at the government’s AI testing center. He knows what scores mean.',
    notes: [
      { after: 'blocks', when: { f: 'bSato', is: true }, text: 'Gave you five questions to ask about any test score.' },
      { after: 'final', text: 'Says a test the model had already seen should be run again, clean.' },
      { after: 'blocks3', when: { f: 'dSato', is: true }, text: 'Says a rerun takes a week, and nobody’s asked why there wasn’t one.' },
    ],
  },
  {
    name: 'Priscilla Ong', match: ['Priscilla Ong', 'Ong'],
    is: 'Led the testing of Meridian-4 at Bellwether, the outside evaluator.',
    notes: [
      { after: 'tester', when: { f: 'bell', is: 'informal' }, text: 'Told you things in confidence. You can’t use them.' },
      { after: 'tester', when: { all: [{ f: 'bell', is: 'friendly' }, beforeHearing] }, text: 'Testifying on April 15, under a subpoena she wanted.' },
      { after: 'tester', when: { f: 'bell', is: 'leave' }, text: 'Can’t talk without being made to. You told her to keep her agreement.' },
    ],
  },
  {
    name: 'Grant Tolliver', match: ['Grant Tolliver', 'Tolliver'],
    is: 'Runs the Open Builders Alliance, and argues against a federal AI testing law.',
    notes: [
      { after: 'panel', when: { f: 'panel', is: 'refuse' }, text: 'You kept him off your panel. The other side wants its own day.' },
      { after: 'panel', when: { all: [{ f: 'panel', is: 'stack' }, beforeHearing] }, text: 'On the panel, outnumbered four to one.' },
      { after: 'panel', when: { f: 'panel', is: 'swap' }, text: 'Showed you a small lab couldn’t afford the bill you’d drafted.' },
    ],
  },
  {
    name: 'K. Dole', match: ['K. Dole'],
    is: 'Halcyon’s vice president for product. That isn’t a lawyer’s job.',
    notes: [{ after: 'mail', text: 'Told the test team in October not to rerun it until after launch.' }],
  },
  {
    name: 'Senator Pruitt', match: ['Senator Pruitt', 'Pruitt'],
    is: 'A senator on your side of the committee, whose vote you can’t take for granted.',
    notes: [
      { after: 'blocks3', when: { f: 'dCount', is: true }, text: 'Has a Halcyon data center coming, and wants to be talked to.' },
      { after: 'power', when: { f: 'power', is: 'vote' }, text: 'Voted for the subpoena. It passed, twelve to ten.' },
    ],
  },
  {
    name: 'Halcyon Frontier', match: ['Halcyon Frontier', 'Halcyon'],
    is: 'The AI company your boss wants to investigate. It makes Meridian-4.',
    notes: [
      { after: 'final', text: 'Says it threw out October’s test because the model had seen some questions.' },
      { after: 'hearing', when: { f: 'note', is: 'date' }, text: 'Promised to run the test again by the end of the summer.' },
      { after: 'hearing', when: { f: 'note', is: 'who' }, text: 'Its witness said she wasn’t aware of a decision not to rerun.' },
    ],
  },
  {
    name: 'Meridian-4', match: ['Meridian-4'],
    is: 'Halcyon’s AI model, released in November. The company said it had been tested and was fine.',
    notes: [
      { after: 'email', text: 'R. says an earlier test came out much worse and was left out.' },
      { after: 'pause', when: { f: 'brief', is: 'terms' }, text: 'October: filters off, a hundred tries. The announced test: filters on, ten tries.' },
    ],
  },
  {
    name: 'Bellwether Assurance', match: ['Bellwether Assurance', 'Bellwether'],
    is: 'The outside company that tested Meridian-4 before its release.',
    notes: [
      { after: 'call', when: { all: [{ f: 'qBell', is: true }, { not: contract }, { any: [{ f: 'bell', is: 'none' }, { f: 'bell', is: 'leave' }] }] }, text: 'R. thinks it only had four days. R. hasn’t seen the contract.' },
      { after: 'boxes', when: contract, text: 'Its contract gave it four days, and let Halcyon black things out.' },
      { after: 'tester', when: { any: [{ f: 'bell', is: 'informal' }, { f: 'bell', is: 'friendly' }] }, text: 'Two people had four days, on a version that Halcyon picked.' },
    ],
  },
  {
    name: 'Capitol Wire', match: ['Capitol Wire'],
    is: 'A news outlet that covers Congress. Nadia Frost writes for it.',
    notes: [
      { after: 'hallway', when: { f: 'verb', is: 'investigating' }, text: 'Senator Haverford learned from it that his committee was investigating Halcyon.' },
      { after: 'press', when: { f: 'press', is: 'steer' }, text: 'Its story about the October test quoted you, without your name.' },
      { after: 'panel', when: { f: 'panel', is: 'stack' }, text: 'Called your witness list “lopsided.”' },
    ],
  },
  {
    name: 'The testing center', match: ['government’s AI testing center', 'government’s testing center', 'government testing center', 'testing center'],
    is: 'The federal office that tests AI models. Dr. Sato used to work there.',
    notes: [
      { after: 'blocks3', when: { f: 'dRoth', is: true }, text: 'Tells companies things in private that it won’t tell Senator Haverford.' },
      { after: 'power', when: { f: 'power', is: 'trade' }, text: 'You’ve agreed to sign Senator Haverford’s next letter to it.' },
    ],
  },
  {
    name: 'Commerce Committee', match: ['Commerce Committee'],
    is: 'The Senate committee you work on, for Tom Brandvold.',
  },
  {
    name: 'Judiciary Committee', match: ['Judiciary Committee', 'Judiciary'],
    is: 'A different Senate committee. It handles crime and the courts.',
    notes: [{ after: 'blocks', when: { f: 'bJudiciary', is: true }, text: 'Has its own AI bill. Put crimes in yours, and it could go there.' }],
  },
  {
    name: 'Senate Legal Counsel', match: ['Senate Legal Counsel'],
    is: 'Lawyers who advise committees on subpoenas and defend the Senate in court. They don’t draft bills.',
  },
  {
    name: 'Evaluation Integrity Act', match: ['Evaluation Integrity Act'],
    is: 'Your boss’s bill on AI testing, the one you’ve been drafting.',
  },
  {
    name: 'Organizing resolution', match: ['organizing resolution', 'The Senate organizes'],
    is: 'The Senate vote that gives committees their new chairs. Until it passes, the old ones stay.',
    notes: [{ after: 'boxes', text: 'It passed in early February.' }],
  },
  {
    name: 'Ranking member', match: ['Ranking Member', 'ranking member'],
    is: 'The senior senator on a committee from the party that isn’t in charge of it.',
    notes: [{ after: 'boxes', text: 'That’s Senator Haverford now. In January it was your boss.' }],
  },
  {
    name: 'Minority', match: ['minority'],
    is: 'The party with fewer Senate seats, including its senators and staff on this committee.',
  },
  {
    name: 'Friendly subpoena', match: ['friendly subpoena'],
    is: 'A subpoena the witness wants, because being ordered to answer protects them.',
  },
  {
    name: 'Subpoena', match: ['subpoenas', 'subpoena'],
    is: 'A legal order to testify or hand over documents.',
    notes: [
      { after: 'rules', text: 'The chair needs the ranking member’s yes, 72 hours’ silence, or a vote.' },
      { after: 'invite', when: { all: [{ f: 'voss', is: 'date' }, beforeHearing] }, text: 'One’s approved for Dr. Voss, only if she doesn’t show up.' },
      { after: 'power', when: { all: [{ not: { f: 'power', is: 'talk' } }, { f: 'mail', is: 'none' }] }, text: 'Halcyon has until April 26 to hand over the twenty pages.' },
    ],
  },
  {
    name: 'Seventy-two hours', match: ['Seventy-two hours', '72 hours'],
    is: 'How long the ranking member has to object to a subpoena. Weekends don’t count.',
  },
  {
    name: 'Two-hour rule', match: ['two-hour rule'],
    is: 'After the Senate’s sat two hours, or past 2 p.m., committees can’t meet unless both party leaders agree.',
  },
  {
    name: 'Quorum', match: ['quorums'],
    is: 'The number of members who have to be present before a committee can act.',
  },
  {
    name: 'Report a bill', match: ['vote a bill out', 'report a bill'],
    is: 'To vote a bill out of committee, so that it can go to the full Senate.',
  },
  {
    name: 'Recess week', match: ['recess week'],
    is: 'A week when the Senate isn’t meeting, and most senators are at home.',
  },
  {
    name: 'Production', match: ['Production of documents', 'production'],
    is: 'The documents a company hands over when a committee asks for them.',
    notes: [{ after: 'boxes', when: { all: [{ f: 'mail', is: 'none' }, { f: 'prod', is: 'gap' }] }, text: 'Twenty pages are missing from Halcyon’s, between October and November.' }],
  },
  {
    name: 'Communications with counsel', match: ['confidential communications with counsel'],
    is: 'Messages between a company and its lawyers. Companies withhold them, but a committee doesn’t have to agree.',
  },
  {
    name: 'On background', match: ['just background', 'on background'],
    is: 'In a briefing, for your understanding only. With a reporter, it can be printed, just without your name.',
  },
  {
    name: 'Outside evaluator', match: ['independent evaluator', 'outside evaluator'],
    is: 'A company that tests another company’s AI model.',
  },
  {
    name: 'Critical capability', match: ['critical capability'],
    is: 'Testers’ term for something a model can do that would be seriously dangerous.',
  },
  {
    name: 'Configuration', match: ['configurations', 'configuration'],
    is: 'Halcyon’s word for how a model is set up when it’s tested or released.',
    notes: [
      { after: 'pause', when: { f: 'brief', is: 'terms' }, text: 'It covers the safety filters, and how many tries the tester gets.' },
      { after: 'pause', when: { f: 'brief', is: 'accept' }, text: 'October’s version had no safety filters. You can’t quote the engineers on it.' },
      { after: 'hearing', when: { f: 'brief', is: 'decline' }, text: 'It doesn’t mean the version. The witness explained that in public.' },
    ],
  },
  {
    name: 'Safety filters', match: ['safety filters'],
    is: 'Checks that block a model’s dangerous answers. A test can be run with them on or off.',
  },
  {
    name: 'Training data', match: ['training data'],
    is: 'What a model learned from. If a test’s questions are in it, the score may be too high.',
  },
  {
    name: 'Elicitation gap', match: ['elicitation gap'],
    is: 'Testers’ phrase for the difference between what a model can do and what a test brought out.',
  },
]
