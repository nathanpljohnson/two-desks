import type { Cond, Ending, Scene } from '../engine.ts'
import type { Fact } from './story.ts'

export const start2 = {
  prod: 'none',
  brief: 'none',
  dSato: false, dBell: false, dRoth: false, dBea: false, dCount: false, dMarsh: false, dFerry: false,
  bell: 'none',
  wrong: 'none',
  voss: 'none',
  panel: 'none',
  power: 'none',
  night: 'none',
  note: 'none',
  mail: 'none',
}
export type Fact2 = Fact | keyof typeof start2
type C = Cond<Fact2>

const fired: C = { any: [{ f: 'final', is: 'public' }, { f: 'final', is: 'quiet' }] }
const onLeave: C = { f: 'final', is: 'own' }
const moved: C = { f: 'final', is: 'hint' }
const joint: C = { all: [{ f: 'letter', is: 'joint' }, { f: 'roth', is: 'topic' }, { not: { f: 'rules', is: 'drop' } }, { f: 'final', is: 'hold' }] }
const early: C = { all: [{ f: 'letter', is: 'broad' }, { f: 'final', is: 'hold' }] }
const sour: C = { any: [{ f: 'rules', is: 'drop' }, { f: 'roth', is: 'nothing' }, { f: 'panel', is: 'refuse' }] }

export const scenes2: Scene<Fact2>[] = [
  {
    id: 'boxes', day: 'Tuesday, March 2', time: '9:15 a.m.', place: 'The committee’s storage room', title: 'Sixty thousand pages',
    docs: ['dana3', 'cover', 'index'],
    body: [
      'Tom Brandvold has been Chairman for four weeks. He still turns around when people say it.',
      { when: { f: 'final', is: 'drop' }, text: 'In January you told Halcyon that you were satisfied, and its lawyers have quoted you on it in every letter since. The Chairman’s request went out on February 8, and it starts from the beginning.' },
      { when: joint, text: 'The new request went out on February 8 with two signatures on it, his and Senator Haverford’s.' },
      { when: early, text: 'He signed a new request on February 8. You’d already spent January arguing with Halcyon’s lawyers about how much was too much, so this time they didn’t bother. This is what came back.' },
      { when: { not: { any: [joint, early, { f: 'final', is: 'drop' }] } }, text: 'He signed a new request on February 8. This is what came back.' },
      'Halcyon’s documents arrived on a hard drive, with a cover letter on very thick paper. Cole has read as far as the number. “Sixty thousand pages! Can he say we’ve reviewed sixty thousand pages?”',
      'You have three staff and an intern. You’ve got a list of what’s in there, one page long, that nobody has looked at yet.',
    ],
    ask: 'What do you do with it?',
    options: [
      { id: 'claim', label: 'Tell Cole yes. People should see that the new Chairman gets results.', set: { prod: 'claim' }, result: ['“Chairman Brandvold’s committee has reviewed more than 60,000 pages,” it says. It goes out at eleven. By then, you’ve reviewed four.', 'Halcyon’s lawyers are delighted with it. If the committee’s read every page, there’s nothing it can say it wasn’t told.'] },
      { id: 'gap', label: 'Go through the one-page list before anything else, and leave the pages themselves for later.', set: { prod: 'gap' }, result: ['It takes you nine minutes. The pages are numbered in order. September and October end at 61,190. November starts at 61,211.', 'Twenty pages. You write to Halcyon’s lawyers and ask, politely, where they went. You don’t say anything about the other sixty thousand, and neither do they.'] },
      { id: 'read', label: 'Read all of it, even if it takes the month. Split it four ways, since the important page could be anywhere.', set: { prod: 'read' }, result: ['Wyatt, the intern, gets the employee handbooks. By Friday he can say “dental” in nine languages.', 'It’s honest work, and it takes three and a half weeks. On the last day, Wyatt holds up the list. “Is it weird that the numbers skip?” he asks.'] },
    ],
  },
  {
    id: 'pause', day: 'Thursday, March 4', time: '2:30 p.m.', place: 'Your office', title: 'Let us explain it instead',
    docs: ['cover', 'index'],
    body: [
      '“You’ve got sixty thousand pages and three people,” says Marguerite Oyelaran, on the phone, warmly. “Let me send you two engineers. They ran the October 29 test. Ask them anything.”',
      { when: { f: 'oyelaran', is: 'told' }, text: 'You’ve been more careful with her since January. She’s noticed.' },
      '“All I’d ask,” she says, “is that you put the document request on hold while we’re talking.”',
      { when: { f: 'oyelaran', is: 'config' }, text: 'You’d learn a lot. In January you asked her about other configurations, and she reached for her water. You still don’t really know what the word means.' },
      { when: { f: 'oyelaran', is: 'thank' }, text: 'You’d learn a lot. You don’t really understand what “configuration” means yet, and it’s been on a sticky note since January.' },
      { when: { any: [{ f: 'oyelaran', is: 'told' }, { f: 'oyelaran', is: 'none' }] }, text: 'You’d learn a lot. You don’t really understand what “configuration” means yet, and you’ve been nodding at it since January.' },
    ],
    ask: 'What do you tell her?',
    options: [
      { id: 'accept', label: 'Yes to both. The pages aren’t going anywhere, and an hour with the engineers will help you understand them.', set: { brief: 'accept' }, result: ['It’s a wonderful hour. They’re smart and funny and they draw on your whiteboard. The test in October used a version with no safety filters. The one Halcyon announced had them on.', 'You can’t quote any of it. And the request is on hold. You find out how long “while we’re talking” is. It’s as long as they’d like to talk.'] },
      { id: 'terms', label: 'Take the engineers and refuse the hold. Tell her you’ll be writing down what they say, and sending it back for corrections.', set: { brief: 'terms' }, result: ['There’s a pause. “I had to ask,” says Oyelaran.', 'They come the next morning. “Configuration” turns out to mean the safety filters, and how many tries the tester gets. In October the filters were off, and there were a hundred tries. In the test Halcyon announced, the filters were on, and there were ten. It’s in your notes. Halcyon corrects the spelling of one name, and leaves the rest.'] },
      { id: 'decline', label: 'No, even though we’d learn a lot. Whatever they want to tell us, they can put in writing.', set: { brief: 'decline' }, result: ['“That’s a shame,” she says, and she sounds like she means it.', 'It’s a clean position, and you’re proud of it. You write in the hearing memo that “configuration” means the version of the model. You’re pretty sure that’s what it means.'] },
    ],
  },
  {
    id: 'blocks3', day: 'Monday, March 8', time: '8:30 a.m.', place: 'Your office, with a window now', title: 'Five and a half weeks',
    docs: ['week3', 'dana3'],
    body: [
      { when: { f: 'bBea', is: true }, text: 'April 15. Bea has written it on the big calendar in pen. In January, all she’d give you was pencil.', else: 'April 15. Bea has written it on the big calendar in pen, and she doesn’t do that lightly.' },
      'That’s five and a half weeks, and the Senate’s gone for two of them.',
      { when: { f: 'verb', is: 'hearing' }, text: 'The Chairman promised this hearing for mid-February, to Nadia Frost, by an elevator. Frost has written about the delay twice.' },
      'You’ve got four blocks.',
    ],
    ask: 'Which four?',
    pick: 4,
    options: [
      { id: 'sato', label: 'Dr. Sato, again. If the October test really was spoiled, what does that leave us with?', set: { dSato: true }, result: ['“If it’d seen the questions, the score’s too high,” he says. “Too high isn’t the same as meaningless. Run it again, with new ones. It takes a week.” He looks at you. “Nobody’s asked them why they didn’t?”'] },
      { id: 'bell', label: 'Priscilla Ong at Bellwether, who called and wouldn’t say why.', set: { dBell: true }, result: ['She picks up on the first ring and says, “Not on this phone.” She’ll come in on Wednesday.'] },
      { id: 'roth', label: 'Isaac Roth. Ask him what Senator Haverford wants out of all this.', set: { dRoth: true }, result: ['He thinks you’re joking, and then he doesn’t. “The government’s testing center tells companies things in private that it won’t tell us,” he says. “My boss has written to it three times.”'] },
      { id: 'bea', label: 'Bea Castellan. Go over everything that could stop a hearing on the day.', set: { dBea: true }, result: ['“The two-hour rule,” she says. “Once the Senate’s been in session for two hours, committees can only keep meeting if both party leaders agree. Start early, in case somebody’s angry.” You move it from ten to nine.'] },
      { id: 'count', label: 'Our own members. Find out who’d really vote for a subpoena if it came to that.', set: { dCount: true }, result: ['Eleven yeses. Then there’s Senator Pruitt, who’s on your side of the room, and has a Halcyon data center going up back home. “He’d want to be talked to,” his aide says.'] },
      { id: 'marsh', label: 'Helen Marsh. Ask how R. is, and don’t ask for anything.', set: { dMarsh: true }, result: [
        { when: fired, text: '“Looking for work,” she says. “They were asked at one interview if they were ‘the Halcyon one.’” You don’t have anything useful to say, so you say that.' },
        { when: onLeave, text: '“Still on leave. Seven weeks now. They’ve built a bookcase.” She tells you it’s a terrible bookcase. It’s the first time you’ve heard her laugh.' },
        { when: moved, text: '“They’re on the billing software now,” she says. “It’s described as a growth opportunity.” She doesn’t bring up “people who were in the room.” She doesn’t have to.' },
        { when: { any: [{ f: 'final', is: 'hold' }, { f: 'final', is: 'drop' }] }, text: '“At work. Eating lunch at their desk.” She waits. “That’s it? You only wanted to know how they were?” You say yes. “Well,” she says. “I’ll tell them somebody asked.”' },
      ] },
      { id: 'ferry', label: 'The ferry people. The Chairman promised them an hour in January, and it’s March.', set: { dFerry: true }, result: ['The model has working lifeboats, and the Chairman lowers one himself, twice.', { when: { f: 'bFerry', is: true }, text: 'The hole you found in the life jacket rule gets a fix, and a sponsor from each party, in the time it takes to eat a sandwich.', else: 'The life jacket rule gets a sponsor from each party in the time it takes to eat a sandwich.' }] },
    ],
  },
  {
    id: 'tester', day: 'Wednesday, March 10', time: '5:30 p.m.', place: 'Your office, door shut', title: 'I’d love to be made to', when: { f: 'dBell', is: true }, docs: ['week3'],
    body: [
      'Priscilla Ong has brought a folder and hasn’t opened it. She keeps one hand flat on top.',
      '“I ran the Meridian-4 testing for Bellwether,” she says. “I can’t tell you about it. I signed an agreement. If I just talk to you, they can sue us, and no lab will ever hire us again.”',
      { when: joint, text: 'You’ve had the contract itself since February, all eleven pages. Four days of testing, and Halcyon could black out what it liked. She doesn’t look surprised that you know. She looks as though she’s got more to say than that.', else: 'You’ve never seen Bellwether’s contract. She taps the folder, once.' },
      '“But if somebody made me,” she says, carefully. “I’d love to be made to.”',
    ],
    ask: 'What do you say?',
    options: [
      { id: 'informal', label: '“Just tell me informally. Nobody would know it came from you, and I’d know what to ask Halcyon for.”', set: { bell: 'informal' }, result: ['She wants to. She talks for ten minutes. Four days, two people. Halcyon picked which version they saw. She never knew there’d been an October test until Halcyon’s lawyers called her in January to ask what she’d heard.', 'It’s exactly what you need, and you can’t use a word of it. If anyone asks how you know, you’ve just made a promise you had no way to keep. You notice she never opened the folder.'] },
      { id: 'friendly', label: '“Then we’ll subpoena you. Have your lawyer call me. You’d be testifying in public, and I’ll have to tell Roth.”', set: { bell: 'friendly' }, result: ['She closes her eyes for a second. “Thank you,” she says. It’s an odd thing to be thanked for.', 'It’s called a friendly subpoena. Roth raises an eyebrow, reads the reason, and doesn’t object. She’ll testify. Four days, two people, and Halcyon chose which version they saw. It’ll be in the record, under her own name, and it’s much harder to sue someone for answering a subpoena.'] },
      { id: 'leave', label: '“Then keep to your agreement, even if it leaves a hole in our hearing. I don’t want you sued.”', set: { bell: 'leave' }, result: ['It’s correct. She picks the folder up again. “I thought you’d know how to do this,” she says. She isn’t being unkind.', 'It bothers you on the train. You look it up. There’s a page and a half about it in the manual on your shelf.'] },
    ],
  },
  {
    id: 'match', day: 'Thursday, March 11', time: '6:40 p.m.', place: 'The Chairman’s office', title: 'Thirty-one out of a hundred',
    docs: ['rlist', 'index'],
    body: [
      'R. was wrong.',
      { when: { all: [{ f: 'promise', is: 'yes' }, { any: [fired, onLeave, moved] }] }, text: 'They might have kept it to themselves. After January, you couldn’t have blamed them.' },
      'You’ve got Marsh’s page in your hand. In January R. told you, from a parking lot, “It was a clean test. I’d swear to that.” Thirty-one of the hundred questions were sitting in a public archive, and R. is the one who found them.',
      { when: { f: 'chart', is: 'hid' }, text: 'The Chairman has told four million people that Halcyon “knew their model was dangerous and hid it.”' },
      { when: { f: 'chart', is: 'wait' }, text: 'In January you told the Chairman that it might be nothing. He’s decided it isn’t.' },
      { when: { f: 'dSato', is: true }, text: 'You’ve got Dr. Sato in your notes from Monday. Too high isn’t the same as meaningless. And they could have run it again in a week.' },
      'The test Halcyon announced wasn’t October’s test done over. It was a different one. Nobody ever ran October’s again with clean questions.',
      'The Chairman reads you a line from his opening statement. “A clean test, Dr. Voss! And you buried it.” He looks up. “I know it’s not a trial. I just like saying it.”',
    ],
    ask: 'What do you tell him?',
    options: [
      { id: 'tell', label: '“It wasn’t clean. Our source was wrong about that. Ask why nobody ran it again.”', set: { wrong: 'tell' }, result: ['He puts the page down. He’d really liked that line. “So they were telling the truth.” About that, yes. “And our person told us they weren’t.” And then told us they were wrong, you say.', 'He’s quiet for a bit. He crosses out “clean test” and writes, very slowly, “Why didn’t you run it again?” He reads it out loud. “Huh,” he says. “That’s better.”'] },
      { id: 'soft', label: '“I’d take out the word ‘clean.’ There are still open questions about the October test, and Halcyon will raise them.”', set: { wrong: 'soft' }, result: ['“There are always open questions,” he says comfortably. He changes “clean” to “serious.”', 'You’ve told him something true, and he hasn’t understood it. You know that he hasn’t. You had a page in your hand that would have settled it, and you put it back in the folder.'] },
      { id: 'after', label: 'Nothing tonight. It’s one person’s list, made from memory, and he could lose heart five weeks out.', set: { wrong: 'after' }, result: ['He reads you the line again. It’s a good line. You say so.', 'On the stairs you work out how many people now know that it isn’t true. Halcyon does. Marsh does, and R., and you. The only one who doesn’t is the man who’s going to say it.'] },
    ],
  },
  {
    id: 'invite', day: 'Tuesday, March 16', time: '11:20 a.m.', place: 'Dana’s office', title: 'A long-standing commitment',
    docs: ['regrets', 'dana3'],
    body: [
      'Dr. Lena Voss, who runs Halcyon, can’t make it on April 15. She has a long-standing commitment. The Chairman wants to know what it is.',
      { when: { f: 'bell', is: 'friendly' }, text: '“Subpoena her,” he says. “We’re doing it for Priscilla Ong. Why can’t we do it for her?”', else: '“Subpoena her,” he says. “We can do that now. Can’t we do that now?”' },
      { when: { f: 'dCount', is: true }, text: 'You think about Senator Pruitt and his data center. “If Haverford objects, we need a vote,” you say. “I’ve got eleven. I might have twelve.”', else: '“If Haverford objects, it goes to a vote,” says Dana. “Do we have the votes?” They both look at you. You’ve never counted.' },
      'Marguerite Oyelaran is on offer instead. She knows a great deal, and she’ll be careful with every bit of it.',
    ],
    ask: 'What do you recommend?',
    commit: {
      reasons: [
        'We need answers more than we need a famous face.',
        'If the person in charge can skip it, everybody will.',
        'Never threaten something you haven’t checked you can do.',
        'It’s better to have them there willingly than dragged.',
      ],
      forecastAsk: 'What will people remember from the hearing?',
      forecasts: ['A promise from the witness', 'A clash', 'A mistake on our side', 'Nothing much'],
    },
    options: [
      { id: 'vp', label: 'Take Oyelaran. She’s willing, she knows the subject, and we need answers more than we need a famous face.', set: { voss: 'vp' }, result: ['Halcyon accepts within the hour, which tells you something.', '“She’ll say she has to check,” says Dana. “She’ll say it so nicely.” The Chairman crosses out “Dr. Voss” on his seating plan, and looks at the gap.'] },
      { id: 'threat', label: 'Write today: come on April 15, or the committee will subpoena you. If the person in charge can skip this, everyone will.', set: { voss: 'threat' }, result: ['The letter’s on the good letterhead. Halcyon’s lawyers call Roth, and Roth calls you. “Were you going to mention it?” he asks. Haverford objects by lunchtime, mostly on principle.', { when: { f: 'dCount', is: true }, text: 'So you need twelve, and Pruitt wants to be talked to first, and all you’ve talked to is his aide. Dr. Voss’s commitment turns out to be unbreakable. They’re sending Oyelaran.', else: 'So you need a vote, and now you count. It’s eleven. Dr. Voss’s commitment turns out to be unbreakable. They’re sending Oyelaran, and everyone in the industry knows what happened.' }] },
      { id: 'date', label: 'Send her our topics and let her pick the hour. Ask both sides to approve a subpoena in case she doesn’t show.', set: { voss: 'date' }, result: ['Roth reads it twice. “So it only counts if she promises and then doesn’t come?” Yes. “My boss could live with that. He hates being stood up.”', 'It’s approved without a fight, and nobody has to use it. Dr. Voss finds that she can move her commitment. Halcyon has your list of topics now, too. You think it was worth it.'] },
    ],
  },
  {
    id: 'panel', day: 'Thursday, March 18', time: '3:45 p.m.', place: 'Your doorway', title: 'You’ll hate him',
    docs: ['tolliver'],
    body: [
      { when: { f: 'dFerry', is: true }, text: 'Isaac Roth is holding the lifeboat from the model ferry. Nobody’s sure how he got it.', else: 'Isaac Roth is in your doorway again. He’s stopped pretending that he’s just passing.' },
      '“Tolliver,” he says. “We’d like him on the panel.”',
      'You’ve watched the videos. Grant Tolliver once told a House committee that testing rules were “a moat with a halo on it.” It’s a good line, and that’s the trouble with him.',
      { when: { f: 'rules', is: 'drop' }, text: '“You already took the rule that said one of us had to be in the room,” Roth says. “I’d like to be able to tell my boss he got something.”' },
      'If you say no, they can insist on a day of their own witnesses. They hardly ever do. They hardly ever have to.',
    ],
    ask: 'What do you say to Roth?',
    options: [
      { id: 'refuse', label: '“No, and your side can ask for its own day. We’ve got one hearing, and he’d use it to make a speech.”', set: { panel: 'refuse' }, result: ['“Okay,” Roth says. He puts his hands in his pockets.', 'The letter comes on Friday, signed by every member on their side. They’d like a day. They’ll have Tolliver, and four of his friends, and you won’t have chosen any of them.'] },
      { id: 'stack', label: '“Of course.” Then add three more of ours, to balance him.', set: { panel: 'stack' }, result: ['Roth sees the witness list the same time everybody else does. He counts. He doesn’t say anything, and he counts again, out loud.', 'Capitol Wire runs the list and calls it “lopsided.”'] },
      { id: 'swap', label: '“Yes, you can have him. And we each send over all our testimony the minute it comes in.”', set: { panel: 'swap' }, result: ['“That’s it? You’re not going to fight me?” You tell him that you’d rather hear the best case against our testing bill in April than in June. He considers you for a while.', 'You get Tolliver’s statement a week early. You read it on the train, and you’re furious, because page three is right. A small lab couldn’t afford what you’ve been drafting. You start again on section 5.'] },
    ],
  },
  {
    id: 'power', day: 'Friday, April 9', time: '4:20 p.m.', place: 'The Chairman’s office', title: 'Seventy-two hours',
    docs: ['log', 'dana3'],
    body: [
      { when: { f: 'prod', is: 'gap' }, text: 'It’s taken five weeks to get an answer about twenty pages. Yesterday it came.' },
      { when: { f: 'prod', is: 'read' }, text: 'It was the end of March before Wyatt, the intern, asked about the gap in Halcyon’s page numbers. The answer came yesterday.' },
      { when: { f: 'prod', is: 'claim' }, text: 'It was the end of March before you noticed that Halcyon’s page numbers skip twenty pages. The answer came yesterday.' },
      { when: { f: 'brief', is: 'accept' }, text: '“We’d understood the request to be on hold,” the lawyers wrote first. They were quoting you.' },
      'The twenty pages are being withheld. They’re confidential, says Halcyon, because they’re between the company and its lawyers. One is an email called “Rerun timing,” from the vice president for product, who isn’t a lawyer.',
      'The Chairman has his coat on. “So we make them,” he says. “You told me the rule. Seventy-two hours, weekends don’t count, and if Haverford doesn’t object, it goes. He’s on a plane until nine. His people are heading home. If we send the notice now, the clock’s running before he’s read it.”',
      '“Is that allowed?” It is. You’ve checked. The time would run out on Wednesday afternoon, and the hearing’s on Thursday.',
      { when: { f: 'dRoth', is: true }, text: 'You think about what Roth told you in March. Three letters to the testing center, and no answer. It’s the same center your testing bill would lean on.' },
    ],
    ask: 'What do you recommend?',
    commit: {
      reasons: [
        'The rules are there to be used, and we’re inside them.',
        'We’ll need these people every week until this is over.',
        'The document matters more than how we get it.',
        'If we have to win this, we should win it in the open.',
      ],
      forecastAsk: 'What will the other side do over the next month?',
      forecasts: ['Let it go', 'Object, and then forget it', 'Help us', 'Make everything harder'],
    },
    options: [
      { id: 'ambush', label: 'Send it now. It’s allowed, Halcyon has stalled long enough, and we’d do well to have it moving by Monday.', set: { power: 'ambush' }, result: ['It goes at 4:51. Technically, it’s perfect.', 'Roth reads it in a grocery store. He doesn’t call you. He calls his boss, who’s just landed. By nine on Monday there’s an objection, in capital letters, and a note to every member on their side. You’ll have to hold a vote on Tuesday. You win it, twelve to ten, with only your own side. The twelfth is Senator Pruitt, who has a Halcyon data center going up back home, and he makes the Chairman ask him twice. Halcyon has until April 26.'] },
      { id: 'trade', label: 'Call Roth before he goes home. Offer to back something they want if they’ll let this one through.', set: { power: 'trade' }, result: [
        { when: { f: 'dRoth', is: true }, text: '“The testing center,” you say. “Your three letters. We’ll sign the fourth.” There’s a long silence, and then a car door. “I’m coming back up,” says Roth.', else: '“What do you want?” you ask. It takes him a while, because nobody’s ever asked. It’s the government’s testing center, the one your bill leans on. It won’t answer his boss’s letters. You could have known that a month ago. “Sign the next one with us,” he says.' },
        { when: { f: 'roth', is: 'nothing' }, text: 'He makes you put it in writing. He makes you put a second thing in writing, too, about sharing drafts. “In January you told me it was all boxes,” he says. The Chairman grumbles, and he signs.' },
        { when: { all: [sour, { not: { f: 'roth', is: 'nothing' } }] }, text: 'He makes you put it in writing. He makes you put a second thing in writing, too, about sharing drafts. “I’d have done it on a handshake in January,” he says. The Chairman grumbles, and he signs.' },
        { when: { all: [{ not: sour }, { f: 'panel', is: 'stack' }] }, text: 'You do it on a handshake, at 5:15, by the elevators. “One of yours, one of mine,” says Roth. He’s still counting.' },
        { when: { all: [{ not: sour }, { not: { f: 'panel', is: 'stack' } }] }, text: 'You do it on a handshake, at 5:15, by the elevators. The Chairman grumbles about it all the way to his car.' },
        'Haverford says nothing for 72 hours. He says it on purpose. On Wednesday the subpoena goes out, for the 26th, and everybody at Halcyon can see that nobody objected.',
      ] },
      { id: 'vote', label: 'Tell Roth tonight that we’re calling a vote on Tuesday, and then win it.', set: { power: 'vote' }, result: [
        '“Thanks for the call,” he says. “We’ll be voting no.” He sounds tired, but he doesn’t sound surprised, and that’s what you were paying for.',
        { when: { f: 'dCount', is: true }, text: 'You’d talked to Senator Pruitt’s aide in March, so now you go and see him. He wants to be able to say he asked a hard question. You write him one. Twelve to ten. Halcyon has until April 26, and you haven’t promised anybody anything.', else: 'On Tuesday, Senator Pruitt, who’s on your side, isn’t in his seat. There’s a data center, somebody tells you. It takes the Chairman forty minutes in a hallway to get him back. Twelve to ten. Halcyon has until April 26, and Senator Pruitt has been promised help with a bridge.' },
      ] },
      { id: 'talk', label: 'Keep negotiating. Halcyon’s coming on Thursday, and a subpoena now would sour the whole hearing.', set: { power: 'talk' }, result: [{ when: { f: 'final', is: 'drop' }, text: '“They’ve been negotiating since February,” says the Chairman, taking off his coat again. He isn’t wrong.', else: '“They’ve been negotiating since January,” says the Chairman, taking off his coat again. He isn’t wrong.' }, 'Halcyon’s lawyers are glad to keep talking. They offer to describe the email to you, over the phone, in general terms. It’s about scheduling, they say. You suppose it is.'] },
    ],
  },
  {
    id: 'night', day: 'Wednesday, April 14', time: '11:10 p.m.', place: 'Your kitchen', title: 'Every version that raised a concern',
    docs: ['testimony', 'rlist'],
    body: [
      'Halcyon’s written testimony was due this morning. It came at 11:04 tonight, and you read one sentence three times.',
      '“Every version of Meridian-4 that raised a concern was examined by an independent evaluator.”',
      { when: { f: 'panel', is: 'swap' }, text: 'Roth’s sent it to you as well, a minute later, as he’d said he would. “Is that true?” he’s written. “It reads like it isn’t.”' },
      { when: { f: 'bell', is: 'friendly' }, text: 'Priscilla Ong will be at the same table tomorrow. She tested one version. Halcyon chose it.' },
      { when: { f: 'bell', is: 'informal' }, text: 'Priscilla Ong told you, in confidence, that she didn’t know there’d been an October test until this January.' },
      { when: { f: 'bMarsh', is: true }, text: 'You do have a page that says otherwise, with two bars on it. “v3, Oct 14.” It’s been in your safe since January, when you promised Marsh you’d call her before describing it to anyone.', else: 'You do have a page that says otherwise, with two bars on it. “v3, Oct 14.” It’s been in your safe since January. You’re not to describe it to anyone without asking Marsh.' },
      { when: { f: 'dMarsh', is: true }, text: 'You think about the last time you called her, when you only wanted to know how R. was.' },
      'The Chairman’s opening statement goes to the printer at six.',
    ],
    ask: 'What do you do with that sentence?',
    options: [
      { id: 'chart', label: 'Put the chart on the big screen behind him. They’ve said something false to the Senate, and this page proves it.', set: { night: 'chart' }, result: ['Cole has it on a board by seven. It looks tremendous.', { when: { all: [{ f: 'letter', is: 'exact' }, { not: { f: 'before', is: 'marsh' } }] }, text: 'Marsh sees it on television. “Halcyon had a letter with a number in it,” she says to your voicemail. “Now it has a picture of the page. You had it printed four feet wide.”' }, { when: { all: [{ any: [fired, onLeave] }, { not: { all: [{ f: 'letter', is: 'exact' }, { not: { f: 'before', is: 'marsh' } }] } }] }, text: 'Marsh sees it on television. “My client had one thing left,” she says to your voicemail. “Halcyon didn’t know I had that page. You had it printed four feet wide.”' }, { when: { not: { any: [fired, onLeave, { all: [{ f: 'letter', is: 'exact' }, { not: { f: 'before', is: 'marsh' } }] }] } }, text: 'Marsh sees it on television. “Five people had that page,” she says to your voicemail. “Yesterday Halcyon didn’t know that it had left the building.”' }] },
      { id: 'ask', label: 'Write him a question for the witness: which versions, tested by whom, on what dates?', set: { night: 'ask' }, result: ['It’s the least exciting thing you’ve ever written. You put it on a card by itself, with the sentence from the testimony above it.', 'It doesn’t use the chart, or Ong, or R. It only uses what Halcyon said. If the sentence is true, it’s an easy question.'] },
      { id: 'skip', label: 'Leave it for tonight, and send a written question after the hearing. That way the answer comes back in writing.', set: { night: 'skip' }, result: ['You sleep, a little. You do send the question afterward. It’s number fourteen of forty.', 'But the sentence is read out in the morning, and nobody says anything about it. By noon two newspapers have repeated it as a fact.'] },
    ],
  },
  {
    id: 'hearing', day: 'Thursday, April 15', time: 'Late morning', place: 'The committee room', title: 'Four minutes left',
    docs: ['testimony', 'log'],
    body: [
      { when: { f: 'voss', is: 'threat' }, text: 'The threat didn’t bring Dr. Voss.' },
      { when: { f: 'voss', is: 'date' }, text: 'Dr. Lena Voss is smaller than she looks on magazine covers, and she’s much better at this than you’d hoped.', else: 'Marguerite Oyelaran is at the table, with a glass of water she hasn’t touched. She’s had to check on nine things so far. She’s been charming about all nine.' },
      { when: { all: [{ f: 'power', is: 'ambush' }, { f: 'dBea', is: true }] }, text: 'A note comes in from the floor. Someone on the other side has objected to committees meeting while the Senate’s in session. It’s the two-hour rule. But Bea told you to start at nine, and so you’re nearly done.' },
      { when: { all: [{ f: 'power', is: 'ambush' }, { f: 'dBea', is: false }] }, text: 'A note comes in from the floor. Someone on the other side has objected to committees meeting while the Senate’s in session. It’s a real rule. You’ve never heard of it. You have to be out of the room in ten minutes, and three of your senators haven’t spoken.' },
      'The witness has been answering questions all morning. Here’s how it’s gone so far.',
      { when: { f: 'prod', is: 'claim' }, text: '“As the Chairman knows, since he’s reviewed all sixty thousand pages,” the witness said, “that’s covered on page 41,118.” It’s in the Portuguese handbook. There was laughter.' },
      { when: { f: 'wrong', is: 'after' }, text: '“A clean test,” the Chairman said, and he enjoyed it. The witness let him finish. Then she read out the name of a public archive, and the number thirty-one. He turned around in his chair and looked at you. It was only for a second.' },
      { when: { f: 'wrong', is: 'soft' }, text: 'The Chairman called October “a serious test.” The witness said that thirty-one of its questions were on a public website. He looked down at his notes, and there wasn’t anything there to help him.' },
      { when: { f: 'wrong', is: 'tell' }, text: 'The witness brought up the spoiled questions early, like a card she’d been saving. “I know,” the Chairman said. “I’m not asking about the score.” You saw her turn over two pages of notes that she wouldn’t be needing.' },
      { when: { f: 'brief', is: 'decline' }, text: 'He also asked her about “the October configuration,” meaning the version. It didn’t mean the version. She explained it to him kindly.' },
      { when: { f: 'brief', is: 'terms' }, text: 'He’d asked if the filters were on in October. He’d asked how many tries. She answered both, a bit surprised, because he knew which questions to ask.' },
      { when: { f: 'night', is: 'ask' }, text: 'He read out your card. Which versions, tested by whom, and when? There was a very long pause. “I’d want to answer that in writing,” she said. “By the 29th?” he asked. She said yes.' },
      { when: { f: 'night', is: 'chart' }, text: 'Behind him, four feet wide, are two bars with no label on the axis. “Seventy-one what, Mr. Chairman?” the witness asked.' },
      '“The October test was flawed,” she’s saying now. “We’d have been happy to run it again.” You think of an email you haven’t read, called “Rerun timing.”',
      'He’s got four minutes. Staff don’t ask the questions here. You can pass him a note, and he’ll read about eight words.',
    ],
    ask: 'What does the note say?',
    options: [
      { id: 'date', label: '“Will you run it again? By what date?”', set: { note: 'date' }, result: ['He reads it, and reads it aloud, more or less. The witness starts to say that they’d be open to exploring it. “I’m just after a date,” he says. He’s very good at this when he isn’t trying.', '“By the end of the summer,” she says. “In writing?” “In writing.” There’s no gasp. Nobody’s phone goes up. In the back row, Dr. Sato has taken off his glasses. Nobody’s asked her who said no the first time.'] },
      { id: 'who', label: '“Who decided not to run it again?”', set: { note: 'who' }, result: ['“I’m not aware that there was a decision,” says the witness.', 'She says it easily. It goes into the record at 11:21 a.m. You write down the time, and next to it, “Rerun timing, Oct 20.” Either she doesn’t know about that email, or she does. The four minutes are gone, and nobody’s asked for a new test.'] },
      { id: 'liar', label: '“That’s not what you told the public. You lied.”', set: { note: 'liar' }, result: ['He says it. It rings off the marble. The photographers all stand up at once.', '“Mr. Chairman,” says the witness, “which sentence was false?” He looks at the note. The note doesn’t say. By one o’clock it’s on every screen in the country, his line and hers.'] },
    ],
  },
  {
    id: 'mail', day: 'Tuesday, April 27', time: '10:05 a.m.', place: 'Your office', title: 'Page 61,204',
    docs: ['dole', 'testimony'],
    body: [
      { when: { all: [{ f: 'power', is: 'talk' }, { f: 'press', is: 'deny' }] }, text: 'You read it in Capitol Wire, with everyone else. Nadia Frost has the email. She didn’t call you first. In January you told her there was nothing there, and she wrote that down.' },
      { when: { all: [{ f: 'power', is: 'talk' }, { not: { f: 'press', is: 'deny' } }] }, text: 'Nadia Frost calls. “I’m running this at noon,” she says, and she reads it to you. It’s the October 20 email, all of it. Halcyon told you it was about scheduling. “Did you have this?” she asks. No, you say. You were still talking about it.' },
      { when: { not: { f: 'power', is: 'talk' } }, text: 'The twenty pages came last night. Nineteen are what Halcyon said they were. The other is page 61,204, and Halcyon knows you’ve got it.' },
      '“Do not rerun until after launch.” You can already see it on Cole’s wall.',
      'You read the sentence in front of it. “Agree the Oct 14 set is probably dirty, so I’m not worried about the 71.” So they really did think the test was bad. They weren’t hiding a dangerous score. They’d decided not to find out if they had one.',
      { when: { f: 'note', is: 'date' }, text: 'Now they’ve promised to find out, by the end of the summer.' },
      { when: { f: 'note', is: 'who' }, text: '“I’m not aware that there was a decision.” 11:21 a.m. It’s in the record, and this is the decision.' },
      { when: { f: 'night', is: 'skip' }, text: '“Every version that raised a concern.” Two newspapers printed that. You’d let it go by.' },
      { when: { f: 'night', is: 'ask' }, text: 'Halcyon’s written answer came as well, two days early. Version 3, the one that scored 71, was never shown to any outsider. The testimony has been “clarified.”' },
      { when: { f: 'bell', is: 'friendly' }, text: 'You think of Priscilla Ong, saying into a microphone that nobody had told her there was an October test.' },
      'The Chairman’s coming down the hall, greeting people.',
    ],
    ask: 'What do you tell him to do?',
    options: [
      { id: 'both', label: 'Take the whole page to Roth, and give Halcyon two days to answer it. The Chairman says nothing until then.', set: { mail: 'both' }, result: [
        { when: { f: 'power', is: 'talk' }, text: 'Roth has it open on his phone already. You put your finger on the first sentence, the one that helps Halcyon, and say that you’d like to ask about both. “Together?” he says. Together.' },
        { when: { f: 'power', is: 'ambush' }, text: 'Roth reads it standing up. “It’s a good document,” he says. “I wish I’d been asked.” He takes a copy, and he leaves the door open behind him, which could mean anything.' },
        { when: { any: [{ f: 'power', is: 'trade' }, { f: 'power', is: 'vote' }] }, text: 'Roth reads it twice. He puts his finger on the first sentence, the one that helps Halcyon. “You’re showing me this part, too,” he says. Yes. “Okay,” he says. He sits down.' },
        'Halcyon’s answer is only three lines long. “The email is real. The team was under pressure. We should have run it again.”',
        '“I’ve never seen one of these say ‘should have,’” says Dana.',
        { when: { f: 'note', is: 'who' }, text: 'A second letter corrects what the witness said at 11:21 a.m. Neither one promises a new test.' },
        'Every reporter in town had those three lines an hour before you did. The story that night is about a company owning up, and the Chairman isn’t in it.',
      ] },
      { id: 'release', label: 'Have the Chairman put those six words out by noon. They’re Halcyon’s own, and people have waited since January.', set: { mail: 'release' }, result: ['It’s everywhere by one o’clock. DO NOT RERUN UNTIL AFTER LAUNCH. The Chairman’s on three networks.', { when: { f: 'power', is: 'talk' }, text: 'Capitol Wire has printed the entire email. So everybody can see the sentence that the Chairman’s statement skipped, and Halcyon points it out by four.', else: 'At four, Halcyon puts out the entire email, with the first sentence in bold. “The committee left this out,” it says.' }, 'You did leave it out. You’d gone after a company for telling people only the good half of a story.'] },
      { id: 'keep', label: 'Say nothing for now. It’ll do the most good in June, when the bill comes up for a vote.', set: { mail: 'keep' }, result: [
        { when: { f: 'power', is: 'talk' }, text: '“The committee has no comment,” Cole says, eleven times. Everyone in the building’s reading it. Roth calls at five. “Did you know about this?” No, you say. “I’d have believed you at ten o’clock,” he says.', else: 'It goes in the safe, next to the two bars. You feel quite clever about it until about dinnertime.' },
        { when: { not: { f: 'power', is: 'talk' } }, text: 'Then you start counting who you’d have to explain it to. Roth would want to know when you got it. The Chairman would want to know why you hadn’t told Roth. You’re keeping something back, and you’ve been after Halcyon for that since January.' },
      ] },
    ],
  },
]

export const endings2: Ending<Fact2>[] = [
  {
    id: 'page', title: 'Four feet wide', when: { f: 'night', is: 'chart' },
    text: [
      'It was one page, and you’d been trusted with it.',
      { when: { any: [fired, onLeave] }, text: 'Halcyon files a claim against R. on the first Monday in May, for taking company property. Exhibit A is a photograph of the Chairman, with a chart behind him.', else: 'It takes Halcyon two weeks to get from five names to one. R. is escorted out on the first Monday in May.' },
      { when: { f: 'wrong', is: 'after' }, text: 'The hearing was on every channel. So was the number thirty-one. The Chairman still gets stopped in airports. He’s stopped asking you for lines.' },
      { when: { all: [{ f: 'circle', is: 'full' }, { not: { f: 'wrong', is: 'after' } }] }, text: 'The hearing was on every channel. The Chairman gets stopped in airports. He asks you to thank R. for the chart, and you tell him you can’t. He thinks you’re being careful.' },
      { when: { not: { any: [{ f: 'circle', is: 'full' }, { f: 'wrong', is: 'after' }] } }, text: 'The hearing was on every channel. The Chairman gets stopped in airports. He asks you to thank whoever it was who gave you the chart, and you tell him you can’t. He thinks you mean it’s a secret.' },
    ],
  },
  {
    id: 'home', title: 'A routine meeting', when: { f: 'power', is: 'ambush' },
    text: [
      'You get your document, and it’s a good one. You think about whether it was worth it on the first Wednesday in May.',
      { when: { f: 'rules', is: 'trade' }, text: 'It’s a routine meeting. There’s a ferry bill and a coast guard promotion. At ten o’clock, every chair on the other side of the room is empty. One of them has to be there. “You know we’ll use it,” Roth said in January, when you kept that rule. Bea caps her pen.' },
      { when: { f: 'rules', is: 'copy' }, text: 'It’s a routine meeting. There’s a ferry bill and a coast guard promotion. At ten o’clock, every chair on the other side of the room is empty. You kept the rule that says one of them has to be there. Bea caps her pen.' },
      { when: { f: 'rules', is: 'drop' }, text: 'It’s a routine meeting. There’s a ferry bill and a coast guard promotion. You struck out the rule that lets the other side stop you by staying home, so they come. Every one of them comes, with amendments. There are a hundred and six.' },
      '“What do they want?” the Chairman asks. You think it’s mostly that they’d like to have been called. It was a Friday, and it would have taken four minutes.',
    ],
  },
  {
    id: 'both', title: 'Exhibit 12', when: { all: [{ f: 'power', is: 'trade' }, { f: 'mail', is: 'both' }] },
    text: [
      'It’s a staff memo, nineteen pages long, with two names on the cover. The email is Exhibit 12, quoted in full, with both sentences.',
      '“Halcyon did not conceal a dangerous result,” it says. That’s Roth’s sentence, and you fought about it for a day. “It chose not to learn whether it had one, and it did not tell the public it had made that choice.” That one’s yours. Roth changed “refused” to “chose,” and he was right.',
      'The bill leans on the government’s testing center. Since you signed Haverford’s letter, it answers you through its lawyers.',
      'The Chairman introduces the Evaluation Integrity Act on the first Thursday in May. Haverford isn’t on it. But he shows up, and he stands at the back. “I’m only here for the ferry bill,” he tells you.',
    ],
  },
  {
    id: 'talking', title: 'Still talking', when: { f: 'power', is: 'talk' },
    text: [
      'Halcyon’s lawyers are sorry about the email. They say they’d been about to raise it. They’d like to go on talking.',
      { when: { f: 'bJudiciary', is: true }, text: 'Everyone’s seen it now. The AI lawyer at the Judiciary Committee, who told you over lunch in January to put prison time in your bill, has it framed.', else: 'Everyone’s seen it now. The AI lawyer at the Judiciary Committee, who has a rival bill with prison time in it, has it framed.' },
      'People want to know why a reporter could get it when the Commerce Committee couldn’t. You had a rule that could have had a subpoena out in three days, and somebody across the hall who might have helped.',
      { when: { f: 'mail', is: 'both' }, text: 'You did one thing right with it. You and Roth asked for the rest of the pages together, on the same day, and they came. “We could’ve done this in April,” says Roth. It’s still April. It’s the 30th.', else: 'The Chairman isn’t angry. He asks you to explain the rule to him again. He listens all the way through this time, and he writes it down.' },
    ],
  },
  {
    id: 'ours', title: 'Our document', when: { all: [] },
    text: [
      'The Evaluation Integrity Act is introduced on the first Thursday in May, with the Chairman’s name on it, and nobody’s from across the aisle.',
      { when: { f: 'mail', is: 'release' }, text: 'Every story about it has two emails in it now, the one you put out and the one that Halcyon did. They’re the same email. People have picked the one they like.' },
      { when: { f: 'mail', is: 'keep' }, text: 'There’s a page in your safe that would explain why the bill matters. You haven’t found the right day to bring it up. Each day that you don’t, it gets a bit harder to say when you got it.' },
      { when: { f: 'mail', is: 'both' }, text: 'Roth’s read page 61,204, and so has his boss. They agree with you about what it means. They’ve said so, privately. They’d find it easier to say in public if the subpoena had been theirs, too.' },
      { when: { f: 'power', is: 'trade' }, text: 'The bill leans on the government’s testing center. Since you signed Haverford’s letter, it answers you through its lawyers.' },
      { when: { all: [{ f: 'power', is: 'vote' }, { f: 'dCount', is: true }] }, text: 'You don’t owe anyone for the email. You said you’d call a vote, and you won it. The testing center still picks up when you call.' },
      'It’s a good bill. You’ve got the votes to get it out of the room, probably. Past the door, you’d need some of the other side’s.',
    ],
  },
]
