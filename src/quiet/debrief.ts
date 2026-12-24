import type { Debriefing } from '../pack.ts'
import type { Fact } from './story.ts'

const moments: Debriefing<Fact>['moments'] = [
  {
    scene: 'letterhead', title: 'The gavel you didn’t have',
    record: [
      { when: { f: 'head', is: 'chair' }, text: 'The letter claimed an office he didn’t hold. Halcyon’s lawyers pointed that out two weeks later, in a footnote.' },
      { when: { f: 'head', is: 'senator' }, text: 'The letter claimed only what was true, and it put Halcyon on notice to keep its records.' },
      { when: { f: 'head', is: 'ask' }, text: 'You got a no. You also got a reputation for asking, with the man whose boss can hold up a subpoena.' },
      { when: { f: 'head', is: 'wait' }, text: 'Nobody asked Halcyon to keep its records in the week when that would have been easiest.' },
    ],
    views: [
      { who: 'A former committee staff director', text: 'Any senator can write a letter. So write one, as what he is today. The title gets you nothing that week except an argument about the title.' },
      { who: 'A former communications director', dissent: true, text: 'Nobody outside the building knows what an organizing resolution is. He’d won. If you make a new chairman sound uncertain in his first week, every company notices that, too.' },
    ],
  },
  {
    scene: 'email', title: 'The first reply',
    record: [
      { when: { f: 'reply', is: 'all' }, text: 'You asked for everything, in writing, from someone on a work laptop. That sentence became the company’s evidence.' },
      { when: { f: 'reply', is: 'summary' }, text: 'You asked for less than you were offered. It cost you a nervous day, and it left no request for files that Halcyon could find.' },
      { when: { f: 'reply', is: 'forward' }, text: 'R.’s email reached seven people before anyone had written back to R.' },
      { when: { f: 'reply', is: 'dana' }, text: 'You checked first, and that was sensible. In the two hours it took, R. sent a file from work. A call to Dana at seven could have got the same two lines out sooner.' },
    ],
    views: [
      { who: 'A former investigations counsel', text: 'Ask what it’s about and how they know. Then ask for nothing. The House publishes guidance that says much the same. You can always get a document later. You can’t un-ask for one.' },
      { who: 'A former oversight staffer', dissent: true, text: 'People change their minds overnight. I’ve lost two of them by being careful, and one was right about something that hurt people. I’d still have said “not from work.” But I’d have called within the hour, not that evening.' },
    ],
  },
  {
    scene: 'promise', title: '“Can you keep my name out of it?”',
    record: [
      { when: { f: 'promise', is: 'yes' }, text: 'You promised that nobody would ever know. R. had already written to you on a laptop Halcyon can read.' },
      { when: { f: 'promise', is: 'chair' }, text: 'R. asked what you would do. You answered with what the Senator might do.' },
      { when: { all: [{ f: 'promise', is: 'limits' }, { f: 'before', is: 'marsh' }] }, text: 'You promised that R.’s lawyer would see anything before it went out, and she read the letter first.' },
      { when: { all: [{ f: 'promise', is: 'limits' }, { any: [{ f: 'before', is: 'lawyers' }, { f: 'before', is: 'now' }] }] }, text: 'You promised that R.’s lawyer would see anything before it went out. The letter went without her seeing it.' },
    ],
    views: [
      { who: 'A lawyer who represents whistleblowers', text: 'Say what you’ll do, not what will happen. “I won’t tell anyone without asking you” is a promise you can keep. “Nobody will know” isn’t, and my client will plan their life around it.' },
      { who: 'A former committee counsel', dissent: true, text: 'If I’d been that blunt, some of mine would’ve hung up. There’s a way of saying it that leads with what you can do. The honest version doesn’t have to be the cold one.' },
    ],
  },
  {
    scene: 'circle', title: 'What you told the Senator',
    record: [
      { when: { f: 'circle', is: 'full' }, text: 'He had the name at 7:30 in the evening. A reporter had “an engineer” by lunch on Thursday.' },
      { when: { f: 'circle', is: 'nothing' }, text: 'You told him there was nothing. Two days later, he was holding a page with a lawyer’s letter on it.' },
      { when: { f: 'circle', is: 'bounded' }, text: 'He knew there was a person, knew what he couldn’t say, and knew why.' },
    ],
    views: [
      { who: 'A former staff director', text: 'Tell him there’s a source, and tell him why he doesn’t want the name. Every chairman I worked for was relieved. What they can’t forgive is hearing “nothing” when it was something.' },
      { who: 'A former chief of staff', dissent: true, text: 'He’s the one elected, and it’s his neck. If he asks for the name, he gets the name. Staff who decide what a senator can be trusted with have started doing the wrong job.' },
    ],
  },
  {
    scene: 'rules', title: 'One line in the rules',
    record: [
      { when: { f: 'rules', is: 'drop' }, text: 'Roth saw the change before you told him. By Thursday, there was less he was willing to do for you.' },
      { when: { f: 'rules', is: 'trade' }, text: 'You kept a rule that can hurt you, and got two days’ notice and some goodwill. The Senator isn’t sure it was worth it.' },
    ],
    views: [
      { who: 'A former committee clerk', text: 'Write the rules as if you’ll be in the minority, because you will be. I’ve seen it go back and forth four times. The people who got greedy always had to live in the house they’d built.' },
      { who: 'A former majority counsel', dissent: true, text: 'I’d have struck it. Voters gave one side the majority, and one empty chair can take it away again. Tell Roth yourself, to his face, and then do it.' },
    ],
  },
  {
    scene: 'chart', title: 'Two bars',
    record: [
      { when: { f: 'chart', is: 'hid' }, text: '“Dangerous” and “hid” were both guesses. The Senator said them as facts, on television.' },
      { when: { f: 'chart', is: 'scale' }, text: 'You gave him something true to use, and it came from the company’s own post.' },
      { when: { f: 'chart', is: 'wait' }, text: 'You kept him from saying something wrong. You also gave him nothing to say.' },
    ],
    views: [
      { who: 'A former government test scientist', text: 'Before you ask if a score is bad, ask what it’s a score of. Same questions, same version, same tools, same number of tries, and had it seen the test? If you don’t have those, you can’t compare the two bars at all.' },
      { who: 'A former consumer advocate', dissent: true, text: 'The company picked which number the public saw. That’s a fact, and you didn’t need an axis to say it out loud. Experts can ask for one more test forever, and companies know that.' },
    ],
  },
  {
    scene: 'press', title: 'Capitol Wire',
    record: [
      { when: { f: 'press', is: 'decline' }, text: 'You confirmed nothing, and R.’s lawyer had time to warn R.' },
      { when: { f: 'press', is: 'steer' }, text: '“You wouldn’t be embarrassed” is a yes. It ran that afternoon, with you in it.' },
      { when: { f: 'press', is: 'deny' }, text: 'What you said was false, and she wrote it down with the date.' },
    ],
    views: [
      { who: 'A former committee press secretary', text: '“I can’t help you” is a complete sentence. Then make two calls: the lawyer, and me. If a reporter has it, the company may have it within the hour.' },
      { who: 'A former reporter', dissent: true, text: 'I’d have wanted you to say, “Be careful, someone could get hurt.” It tells me something, sure. But most of us would hold a detail for a day over that. Treat us all like a leak, and that’s what you’ll get.' },
    ],
  },
  {
    scene: 'letter', title: 'The first real letter',
    record: [
      { when: { all: [{ f: 'letter', is: 'exact' }, { not: { f: 'before', is: 'marsh' } }] }, text: 'The date, the version and the score came from a page that five people had seen. The letter told Halcyon where to look.' },
      { when: { all: [{ f: 'letter', is: 'exact' }, { f: 'before', is: 'marsh' }] }, text: 'You nearly sent a map to R.’s desk. One phone call caught it.' },
      { when: { all: [{ f: 'letter', is: 'broad' }, { not: { f: 'final', is: 'drop' } }] }, text: 'You asked for enough that the October test didn’t stand out, and you didn’t wait for a second name. Now you’ll spend a month arguing that it isn’t too much.' },
      { when: { all: [{ f: 'letter', is: 'broad' }, { f: 'final', is: 'drop' }] }, text: 'You asked for enough that the October test didn’t stand out.' },
      { when: { all: [{ any: [{ f: 'letter', is: 'broad' }, { f: 'letter', is: 'joint' }] }, { any: [{ f: 'before', is: 'lawyers' }, { f: 'before', is: 'now' }] }] }, text: 'R.’s lawyer never read it. “Elicitation gap” was in there, a phrase only R. uses on that team. Nothing suggests Halcyon noticed, which was luck.' },
      { when: { all: [{ f: 'letter', is: 'joint' }, { f: 'roth', is: 'topic' }, { not: { f: 'rules', is: 'drop' } }] }, text: 'You spent a week, and some of the Senator’s patience, to put two names at the bottom. Halcyon had to answer both of them. By then, it had already questioned its own team.' },
      { when: { all: [{ f: 'letter', is: 'joint' }, { any: [{ not: { f: 'roth', is: 'topic' } }, { f: 'rules', is: 'drop' }] }] }, text: 'You spent a week, and some of the Senator’s patience, asking for a second name. You’d given Roth reasons to say no.' },
      { when: { f: 'letter', is: 'briefing' }, text: 'You took the meeting, and gave Halcyon no deadline.' },
    ],
    views: [
      { who: 'A former investigations counsel', text: 'Details are fingerprints. Ask for the whole shelf, and let the document you want be somewhere on it. Then have the source’s lawyer read it, every time, even when you’re sure.' },
      { who: 'A former investigator', dissent: true, text: 'I’d have waited for nobody’s signature. While you were courting the other side, Halcyon had a week to get its story straight. Send the broad one tonight, with one name on it, and let them join you later.' },
    ],
  },
  {
    scene: 'final', title: 'Twelve days later',
    record: [
      { when: { f: 'oyelaran', is: 'told' }, text: 'You said “October” to Halcyon’s head of policy on January 6. That told the company somebody inside had talked.' },
      { when: { f: 'press', is: 'steer' }, text: 'You confirmed Frost’s story, and Halcyon started looking for who’d talked.' },
      { when: { all: [{ f: 'chart', is: 'hid' }, { any: [{ f: 'final', is: 'hold' }, { f: 'final', is: 'drop' }] }] }, text: 'On January 7 you told the Senator that Halcyon “hid” a dangerous result. He said it on television, and now he has to defend it.' },
      { when: { f: 'final', is: 'own' }, text: 'You said “I.” It didn’t fix anything for R., and it did change what the office does next time.' },
      { when: { f: 'final', is: 'public' }, text: 'You confirmed what Halcyon had only suspected, without asking the person it was about.' },
      { when: { f: 'final', is: 'quiet' }, text: 'The Senator still doesn’t know what happened to the person who wrote to you.' },
      { when: { f: 'final', is: 'hold' }, text: 'You took the briefing and asked for the paper too. R. may be wrong about the test, and the question still stands.' },
      { when: { f: 'final', is: 'drop' }, text: 'You let the explanation close the question. Nobody has run the test again.' },
      { when: { f: 'final', is: 'hint' }, text: 'Halcyon asked you what prompted this, and you told them.' },
    ],
    views: [
      { who: 'A former committee counsel', text: 'Halcyon may be right that the test was spoiled. That doesn’t end it. The question that survives is why nobody was told. Look for the question that’s still good if your source turns out to be wrong.' },
      { who: 'A former AI lab policy lead', dissent: true, text: 'Labs run hundreds of tests, and plenty of them are junk. If you make every bad result a scandal, they’ll stop running the ones that might come out badly. I’d want a law that says what to disclose, before I’d want another letter.' },
    ],
  },
]

export const debrief: Debriefing<Fact> = {
  blocks: 'blocks',
  protecting: ['R., who trusted us', 'The Senator, from saying something wrong', 'The case, so that it’d hold up later', 'Our dealings with the other side', 'The momentum, before it went cold'],
  moments,
  forecasts: {
    letterhead: ['What happened:', { when: { f: 'head', is: 'chair' }, text: 'it offered a friendly meeting, and then questioned your right to ask.', else: 'it offered a friendly meeting, with no paper.' }],
    letter: [
      { when: { any: [{ f: 'final', is: 'own' }, { f: 'final', is: 'public' }, { f: 'final', is: 'quiet' }] }, text: 'What happened: R. was put on leave, and that mattered more than anything Halcyon sent.' },
      { when: { f: 'final', is: 'hint' }, text: 'What happened: you told Halcyon what prompted you, and R. was moved to another team.' },
      { when: { any: [{ f: 'final', is: 'hold' }, { f: 'final', is: 'drop' }] }, text: 'What happened: Halcyon explained the October test away, and what mattered was whether you still had a question afterward.' },
    ],
  },
  control: {
    others: ['Halcyon chose which result to announce.', 'R. chose you, and called a reporter first.', 'Senator Haverford decided what he’d sign.', 'Nadia Frost was going to call someone.'],
    nobody: ['R.’s first email came from a work laptop, before you’d heard of them. Halcyon could have found it whatever you did.', 'Whether the October test really was spoiled. Nobody will know until it’s run again.', 'When the Senate would organize. The date in this story is invented, because the real one hadn’t been set.'],
  },
  threads: [
    { when: { f: 'reply', is: 'all' }, text: 'Forty files are sitting on a Senate server, unopened, and there’s a company that calls them stolen.' },
    { when: { f: 'press', is: 'deny' }, text: 'Nadia Frost has a note with a date on it.' },
    { when: { f: 'verb', is: 'hearing' }, text: 'You owe the public a chief executive by the middle of February.' },
    { when: { f: 'bBea', is: true }, text: 'Bea has February 9 in pencil.' },
    { when: { f: 'bJudiciary', is: true }, text: 'The Judiciary Committee has a rival bill, with prison time in it.' },
    { when: { f: 'bMarsh', is: true }, text: 'Helen Marsh has your word on how you’ll use what she sends.' },
    { when: { f: 'roth', is: 'source' }, text: 'Isaac Roth has to decide if he’ll tell his boss about an engineer.' },
    { when: { f: 'rules', is: 'copy' }, text: 'The other side can still stop a bill by staying home.' },
    { when: { f: 'bFerry', is: true }, text: 'The ferry rule has a hole in it, and you’re now the ferry person.' },
    { when: { f: 'bNominee', is: true }, text: 'Somebody has to ask a nominee about a boat.' },
    { when: { not: { all: [{ f: 'letter', is: 'joint' }, { f: 'roth', is: 'topic' }, { not: { f: 'rules', is: 'drop' } }, { f: 'final', is: 'hold' }] } }, text: 'You still don’t have a copy of Bellwether’s contract.' },
  ],
}
