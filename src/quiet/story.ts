import type { Cond, Story } from '../engine.ts'

export const start = {
  head: 'none',
  verb: 'none',
  reply: 'none',
  qWho: false, qHow: false, qTold: false, qGrudge: false, qBell: false,
  promise: 'none',
  circle: 'none',
  rules: 'none',
  bOyelaran: false, bSato: false, bBea: false, bJudiciary: false, bFerry: false, bNominee: false, bMarsh: false,
  oyelaran: 'none',
  roth: 'none',
  chart: 'none',
  press: 'none',
  letter: 'none',
  before: 'none',
  final: 'none',
}
export type Fact = keyof typeof start

const exposed: Cond<Fact> = { any: [{ f: 'reply', is: 'all' }, { f: 'press', is: 'steer' }, { f: 'oyelaran', is: 'told' }, { all: [{ f: 'letter', is: 'exact' }, { not: { f: 'before', is: 'marsh' } }] }] }
const partners: Cond<Fact> = { all: [{ f: 'letter', is: 'joint' }, { f: 'roth', is: 'topic' }, { not: { f: 'rules', is: 'drop' } }] }

export const story: Story<Fact> = {
  start,
  scenes: [
    {
      id: 'letterhead', day: 'Monday, January 4', time: '8:50 a.m.', place: 'Russell Senate Office Building', title: 'The gavel you don’t have',
      docs: ['dana'],
      body: [
        'There are boxes in the hall for two different majorities, and a man from the furniture office who won’t say which ones are leaving.',
        'Tom Brandvold has waited eight years to run the Commerce Committee. He fills the doorway, sees you, and puts out both hands. “My AI person! Good. Halcyon Frontier. They told the whole country their new model was tested and it was fine. I don’t buy it. I want an investigation, and I want it out today.”',
        'Behind him, Cole Abbott, who does press, is holding a sheet of cream paper by its edges like a photograph. It says CHAIRMAN.',
        'Down the hall, the actual chairman is still Senator Haverford, from the other side. His staff are watering his plants.',
      ],
      ask: 'What goes out today, and in whose name?',
      commit: {
        reasons: [
          'He promised people action, and the first week sets the tone.',
          'Whatever goes out has to be something Halcyon can’t brush off.',
          'We’ll need the other side later, so we start as we mean to go on.',
          'We don’t know enough yet to say anything in writing.',
        ],
        forecastAsk: 'What will Halcyon do first?',
        forecasts: ['Send documents', 'Offer a friendly meeting', 'Question our right to ask', 'Ignore it'],
      },
      options: [
        {
          id: 'chair', label: 'Use the new letterhead. Everybody already calls him Chairman, and a company will find a committee harder to ignore than one senator.', set: { head: 'chair' },
          result: [
            'It looks magnificent. Cole photographs it on the desk with the flag behind it.',
            'At 3:15 Isaac Roth walks over from the other side of the hall. He’s chief counsel to Senator Haverford, who is still, today, the chairman. He puts a printout of the letter in front of you, face up, and taps the word.',
            '“I’m not going to make a thing of it,” he says. “Their lawyers will, though.”',
          ],
        },
        {
          id: 'senator', label: 'Use his old paper and sign it Senator Brandvold: three questions, and a request that Halcyon keep its records.', set: { head: 'senator' },
          result: [
            '“It’s a bit plain,” the Senator says. It’s on the paper he’s used for eleven years. He signs it.',
            'It can’t make anyone answer. But it’s dated, it asks them to keep everything about how Meridian-4 was tested, and nobody can say it came from a chairman who isn’t one yet.',
          ],
        },
        {
          id: 'ask', label: 'Ask Senator Haverford’s staff if he’d sign with Brandvold while he’s still chairman. Then it has the committee and both parties behind it.', set: { head: 'ask' },
          result: [
            'Isaac Roth, his chief counsel, reads your note twice, looking for the trick. “You want him to share his last week in the chair with your guy.” You say that you want an answer from Halcyon.',
            '“He’ll say no,” Roth says. By four o’clock, he has. “But he liked being asked. I don’t think I was supposed to tell you that.”',
          ],
        },
        {
          id: 'wait', label: 'Nothing goes out until the Senate votes and he holds the gavel, even if that takes weeks.', set: { head: 'wait' },
          result: [
            '“Weeks?” the Senator says. “I’ve been waiting eight years and you want weeks.” He isn’t angry. He’s just going to go and find someone who’ll say yes, and he has a phone.',
            'Nobody has asked Halcyon to keep anything.',
          ],
        },
      ],
    },
    {
      id: 'hallway', day: 'Monday, January 4', time: '4:45 p.m.', place: 'The corridor by the subway', title: 'He’s stopped walking',
      docs: ['dana'],
      body: [
        'Nadia Frost of Capitol Wire has been waiting by the elevators with the patience of a heron. The Senator loves an elevator.',
        '“Chairman! What’s first?”',
        'He stops walking. Dana warned you about this: he’s generous, he hates to disappoint anyone, and he makes promises in hallways. He looks sideways at you. “We’ve got something on Halcyon. What are we saying?”',
        'You have about as long as it takes an elevator to come.',
      ],
      ask: 'What do you give him to say?',
      options: [
        { id: 'investigating', label: '“The committee is investigating Halcyon’s safety claims, and we’ll go wherever the documents take us.”', set: { verb: 'investigating' }, result: ['Frost writes it down, and then she writes down the time.', 'The committee isn’t doing anything. It has a different chairman, who finds out about his investigation from Capitol Wire at 5:11.'] },
        { id: 'hearing', label: '“We’ll have Halcyon’s chief executive under oath by the middle of February. People should get to judge the answers for themselves.”', set: { verb: 'hearing' }, result: ['“February what?” says Frost. “Early,” says the Senator, warming to it.', 'You don’t have a room, a date, a witness or a committee. Bea Castellan, the clerk, will hear about it within the hour, and she won’t say anything. She’ll just send you the room calendar.'] },
        { id: 'questions', label: '“Halcyon told the country its new model was tested. I’d like to see the tests.”', set: { verb: 'questions' }, result: ['Frost waits for the rest. There isn’t any. “That’s it?” “That’s what I’ve got,” the Senator says, and gets into the elevator, a little puzzled at himself.', 'It makes one line at the bottom of her newsletter. It’s true, and it’ll be true tomorrow.'] },
      ],
    },
    {
      id: 'email', day: 'Tuesday, January 5', time: '6:58 a.m.', place: 'Your kitchen', title: 'Forty files',
      docs: ['email', 'launch'],
      body: [
        'The email is six minutes old. You read it standing up.',
        'Halcyon owns the address it came from, and the laptop, and the desk. Whoever R. is, they’ve just written to the United States Senate on a machine their employer can read.',
        'They’re waiting for you to say something, and whatever you say, Halcyon’s lawyers may read it one day with a highlighter.',
      ],
      ask: 'What do you write back?',
      options: [
        {
          id: 'all', label: '“Thank you for trusting us. So that nothing gets lost, please send everything you have, today if you can.”', set: { reply: 'all' },
          result: [
            'They come in at 9:41, in four batches. Forty files, from a work laptop, to a Senate address, because you asked.',
            'Dana reads your reply over your shoulder. She reads it again. “Don’t open any of them,” she says. “I’ll call Senate Legal Counsel. And find that person a lawyer, because they need one now, and they didn’t at seven.”',
          ],
        },
        {
          id: 'summary', label: '“Don’t send any files, and stop using this account. Call me tonight from your own phone.”', set: { reply: 'summary' },
          result: [
            'You add a line saying they may want a lawyer, and you tell Dana as soon as she’s in. Nothing comes back. Not at ten, not at noon. You start to think you’ve scared them off, and that you’ll spend two years wondering what they had.',
            'At 5:50 in the evening your phone rings, from a number you don’t know.',
          ],
        },
        {
          id: 'forward', label: 'Forward it to the Senator, Dana and Cole, and ask how they want to handle it.', set: { reply: 'forward' },
          result: [
            'Cole answers first, with a single flame. The Senator forwards it to his chief of staff, who prints it.',
            'Dana comes to your desk in person. “Seven people have this now,” she says quietly. “Two of them, I don’t know who they are.” She writes the reply to R. herself: no files, no work account, find a lawyer, call tonight.',
          ],
        },
        {
          id: 'dana', label: 'Don’t reply yet, even though R. is waiting. Walk it in to Dana when she gets here at nine, and do it together.', set: { reply: 'dana' },
          result: [
            'She’s glad you did. “Two lines,” she says, and you write them together: no files, not from work, find a lawyer, call tonight.',
            'It’s a good reply. It goes out at 9:20. At 9:05, R. had written again: “Did you get this?” That one had a file attached.',
          ],
        },
      ],
    },
    {
      id: 'call', day: 'Tuesday, January 5', time: '5:50 p.m.', place: 'Your office, door shut', title: 'The parking lot',
      docs: ['email'],
      body: [
        'R. is in a car. You can hear shopping carts. They talk fast, in order, like someone who’s rehearsed it on the drive.',
        'There were two tests. One in the middle of October, one at the end. The first came out much higher, on the kind of thing you don’t want a model to be good at. The company announced the second and never mentioned the first. “It was a clean test,” R. says. “I’d swear to that.”',
        { when: { f: 'reply', is: 'all' }, text: '“You got the files?” You say you did, and that nobody’s opened them, and that they need to talk to a lawyer tonight. There’s a silence with carts in it. “You asked me for them,” R. says.' },
        { when: { f: 'reply', is: 'summary' }, text: '“I read your note in the bathroom,” R. says. “Twice.”' },
        { when: { f: 'reply', is: 'dana' }, text: '“I’d already sent one,” R. says. “Before you told me not to. Is that bad?” You say you don’t know yet.' },
        'Soon they’ll have to go in and buy something, so it looks like a shopping trip.',
      ],
      ask: 'You can get two real answers. Which two?',
      pick: 2,
      options: [
        { id: 'who', label: '“How many people have seen what you’ve seen?”', set: { qWho: true }, result: ['“The October result? That version?” They count. “Five. It’s five of us.” You write down FIVE and underline it. Any detail that only they’d know now points at five people.'] },
        { id: 'how', label: '“Which parts did you do yourself, and which did you hear about?”', set: { qHow: true }, result: ['“I ran the October one. The second one I just saw the number.” So R. knows one of the two tests firsthand. They don’t know if it was the same questions, or the same version of the model.'] },
        { id: 'told', label: '“Who else have you talked to about this?”', set: { qTold: true }, result: ['A long pause. “A reporter. In December. I didn’t give her anything. I just said there was an earlier test.” They don’t want to give you the name, and then they do. It’s Nadia Frost.'] },
        { id: 'grudge', label: '“What will the company say about you?”', set: { qGrudge: true }, result: ['“That I didn’t get the team lead job.” It comes out at once. They’ve been waiting for someone to ask. “I didn’t. In November. I was angry about it. The test was in October.” Both things go in your notes. Neither cancels the other.'] },
        { id: 'bell', label: '“What did Bellwether, the outside tester, actually get to see?”', set: { qBell: true }, result: ['“Bellwether? Four days, I think. And the company could black things out of their report. That’s what people said. I’ve never seen the contract.” You write CONTRACT, and next to it, “hasn’t seen.”'] },
      ],
    },
    {
      id: 'promise', day: 'Tuesday, January 5', time: '6:04 p.m.', place: 'Your office, door shut', title: 'One more thing',
      body: [
        'You can hear the car door open, and then not close.',
        '“Can you keep my name out of it?”',
        'You know their name now. They told you at the start, without your asking.',
      ],
      ask: 'What do you say?',
      options: [
        { id: 'yes', label: '“Yes. You took a real risk to tell us this. Nobody will ever know it was you.”', set: { promise: 'yes' }, result: ['You hear them breathe out. “Okay,” R. says. “Okay. Thank you.”', 'You’ve just promised something that depends on a server log, a senator, and other people’s memories. You don’t control any of them.', 'They find a lawyer that night anyway. Her name’s Helen Marsh, and she calls you the next day. “You promised what?” she says.'] },
        { id: 'limits', label: '“No, I can’t promise that. Find a lawyer tonight. Nothing goes out until they’ve seen it.”', set: { promise: 'limits' }, result: [{ when: { f: 'reply', is: 'forward' }, text: 'You tell them who knows already. It takes a while, because seven people have that email.', else: 'You tell them who knows already: you and Dana.' }, '“That’s not what I was hoping you’d say.” No. “But you’re telling me before, not after.” You give them the number of a group that finds lawyers for people like them. You can’t give legal advice, and you say so.', 'The next morning, an attorney named Helen Marsh calls. She has a voice like a closing drawer. “Thank you for not being an idiot,” she says.'] },
        { id: 'chair', label: '“That’s up to the Senator. He’s a decent man, and he’ll want to do right by you.”', set: { promise: 'chair' }, result: ['“Does he know my name?” You say, not yet. “Then why would you tell him?” asks R., and you don’t have an answer ready.', 'They find a lawyer on their own that night. Her name’s Helen Marsh, and she introduces herself to you the next day by asking who’s been told, in alphabetical order.'] },
      ],
    },
    {
      id: 'circle', day: 'Tuesday, January 5', time: '7:30 p.m.', place: 'The Senator’s office', title: 'What’ve you got?',
      body: [
        'It’s still the same evening. He’s eating a sandwich over a map of ferry routes. He looks up, and he knows. People who are good with voters can always tell when you’ve got something.',
        { when: { f: 'reply', is: 'forward' }, text: '“That email,” he says. “I’ve been thinking about it all day. I told my wife about it.”', else: '“You’ve got something on Halcyon,” he says. “What’ve you got?”' },
        'He’s your boss. He has a right to know. He’s also having breakfast with four donors and a columnist at eight.',
      ],
      ask: 'What do you tell him?',
      options: [
        { id: 'full', label: 'All of it: the name, the job, the two tests. He’s the Senator, and he answers for this.', set: { circle: 'full' }, result: ['He listens beautifully. He asks good questions. He says the name out loud, twice, to get it right.', 'You can see him being careful with it. You can also see him carrying it into breakfast, like a man with an egg in his pocket.'] },
        { id: 'bounded', label: '“There’s a person. You don’t want the name, and you can’t mention them to anybody, including at breakfast.”', set: { circle: 'bounded' }, result: ['“Why don’t I want the name?” Because someone will ask you, and you’re a terrible liar. He thinks about it. “I am,” he says, rather pleased.', { when: { f: 'verb', is: 'questions' }, text: 'He asks what he can say at breakfast. You tell him: the same as yesterday. He writes it on the sandwich wrapper.', else: 'He asks what he can say at breakfast. You tell him: a lot less than yesterday. He writes it on the sandwich wrapper.' }] },
        { id: 'nothing', when: { not: { f: 'reply', is: 'forward' } }, label: '“Nothing solid yet, Senator. I’d like to check it properly before I put it in front of you.”', set: { circle: 'nothing' }, result: ['“All right,” he says. He looks at you a moment longer than he needs to, then goes back to the ferries.', 'You were protecting R. But you’ve just told your boss there was nothing, when there was a person in a parking lot. He’ll find out, because he always does.'] },
      ],
    },
    {
      id: 'rules', day: 'Wednesday, January 6', time: '8:30 a.m.', place: 'Dana’s office', title: 'One line in the rules',
      docs: ['rules'],
      body: [
        'Eight words are struck out. Dana Whitlow, who’s worked for this committee under four chairs, turns the page to face you.',
        '“Last Congress, you couldn’t vote a bill out unless at least one of the minority was in the room. That was their rule, and we used it. We all stayed home one morning in May and killed a satellite bill.” She allows herself a small smile. “Now it’s our turn to be the majority. Tom would like it gone.”',
        '“Isaac hasn’t seen this. What do you think?”',
      ],
      ask: 'What do you recommend?',
      options: [
        { id: 'drop', label: 'Strike it. We won the majority, and one side staying home shouldn’t be able to stop the committee’s work.', set: { rules: 'drop' }, result: ['Dana nods slowly. “It’s what I’d have done at your age,” she says, which isn’t a yes.', 'Roth has the redline by lunchtime. Nobody leaked it. The clerks share a printer.'] },
        { id: 'copy', label: 'Copy last Congress’s rules exactly, and spend the energy on something else.', set: { rules: 'copy' }, result: ['“Boring,” Dana says, with approval. It’ll be done in a week, and nobody will write about it.', 'They’ll still be able to kill a bill by staying home. You’ll have to give them a reason to come.'] },
        { id: 'trade', label: 'Keep the line, though the Senator wants it gone. Show Roth, and ask for two days’ notice of bill text.', set: { rules: 'trade' }, result: ['Roth reads it in the doorway. “You’re keeping it? You know we’ll use it.” You say you know. He’s quiet. “Two days’ notice helps us too,” he says.', 'The Senator isn’t thrilled. “So they can still stay home?” They can. “Then what did I win?” Dana says, “Friends, Tom,” and he laughs, but he doesn’t entirely let it go.'] },
      ],
    },
    {
      id: 'blocks', day: 'Wednesday, January 6', time: '9:15 a.m.', place: 'Your office, among the boxes', title: 'Four blocks',
      docs: ['week', 'rules'],
      body: [
        'You find a chair by moving a box labeled SPECTRUM (OLD) on top of a box labeled SPECTRUM (NEW).',
        'You have four blocks today, and seven people or files that want one.',
      ],
      ask: 'Which four?',
      pick: 4,
      options: [
        { id: 'oyelaran', label: 'Marguerite Oyelaran from Halcyon, who’s offering a briefing on background.', set: { bOyelaran: true }, result: ['Oyelaran at eleven. She’s bringing no paper, and she’s said so twice.'] },
        { id: 'sato', label: 'Dr. Sato, who used to run these tests for the government.', set: { bSato: true }, result: ['He makes you write down five questions for any chart. “Same questions? Same version? Same number of tries? Were the safety filters on? Had it seen the test before?” If nobody can answer those, he says, “you have a picture.”'] },
        { id: 'bea', label: 'Bea Castellan, the clerk. Ask her how things really get scheduled.', set: { bBea: true }, result: ['“I can’t reserve a hearing for a chairman who isn’t one,” she says. “But February ninth has a room, and no floor votes expected.” She writes it down, in pencil.'] },
        { id: 'judiciary', label: 'Lunch with the AI counsel from the Judiciary Committee.', set: { bJudiciary: true }, result: ['Her bill has prison time in it. “You should put some in yours,” she says. “It polls well.” You’re halfway back when you see it: put in enough crime, and your bill goes to her committee.'] },
        { id: 'ferry', label: 'The ferry safety file. It’s due to Dana, and it has nothing to do with AI.', set: { bFerry: true }, result: ['There’s a hole in the life jacket rule big enough to sail through, and you find it. The Senator reads your page standing up, and shakes your hand.'] },
        { id: 'nominee', label: 'Hearing prep for a nominee to a transportation board, for whenever there’s a hearing.', set: { bNominee: true }, result: ['She’s qualified, she’s dull, and she’s forgotten to mention a boat. You find the boat. It’s a small boat. You’ve saved everyone a bad morning in March.'] },
        { id: 'marsh', label: 'A proper call with Helen Marsh, R.’s lawyer, about how this is going to work.', set: { bMarsh: true }, result: ['She’ll send one page. You won’t quote it, describe it, or date it without calling her. “Most offices don’t ask,” she says. “They tell me afterward how much they respected my client’s courage.”'] },
      ],
    },
    {
      id: 'oyelaran', day: 'Wednesday, January 6', time: '11:00 a.m.', place: 'A borrowed conference room', title: 'In the configuration we released', when: { f: 'bOyelaran', is: true }, docs: ['launch'],
      body: [
        'Marguerite Oyelaran is very good at this, mostly because she doesn’t lie. She tells you two things about outside testing that Halcyon does badly. She tells you what she thinks a sensible law would say, and it isn’t a dumb answer.',
        'Then you ask about November. “In the configuration we released,” she says, “Bellwether found no critical capability.”',
        'The company’s post said almost the same thing.',
      ],
      ask: 'What do you say?',
      options: [
        { id: 'config', label: '“What other configurations were tested?”', set: { oyelaran: 'config' }, result: ['She takes a sip of water she doesn’t need. “There’s a lot of testing during development. I can’t speak to all of it.”', 'It isn’t an answer. But you got there from her own sentence, which anyone could have read. You haven’t told her a thing.'] },
        { id: 'told', label: '“I want to be fair to you. We’ve heard there was an October test that came out much worse. Is that wrong?”', set: { oyelaran: 'told' }, result: ['Nothing moves in her face. She writes one word on her pad, and you’re fairly sure that it’s “October.”', '“I’d want to look into that before I answered,” she says, warmly. She’s back at her office by 12:30. By one o’clock, someone at Halcyon is making a short list of people who knew about October.'] },
        { id: 'thank', label: 'Thank her, and ask for the company’s testing process in writing. You can’t do much with an answer given on background.', set: { oyelaran: 'thank' }, result: ['“I’ll see what I can do.” What she can do turns out to be the November post, as a PDF.', 'You’d noticed the bit about the configuration. You didn’t ask. You write it on a sticky note and put it on your monitor, where it annoys you all afternoon.'] },
      ],
    },
    {
      id: 'roth', day: 'Wednesday, January 6', time: '4:20 p.m.', place: 'Your doorway', title: 'Anything I should know?',
      docs: ['rules'],
      body: [
        { when: { f: 'rules', is: 'drop' }, text: 'Isaac Roth has the redline in his hand. He’s folded it so the struck-out line is on top. “I’d have liked to hear this from you,” he says. “I’d have argued, and then I’d have gone away and told my boss you were straight with me.”', else: 'Isaac Roth leans in your doorway, eating someone else’s pretzels. He’ll be chief counsel for the minority soon, and he’s being decent about it.' },
        { when: { f: 'head', is: 'chair' }, text: '“I’ve already got one letter from a chairman who doesn’t exist,” he adds.' },
        { when: { f: 'head', is: 'ask' }, text: '“You asked us first on Monday,” he says. “I noticed that.”' },
        { when: { f: 'verb', is: 'investigating' }, text: '“My boss read in Capitol Wire that he’s investigating Halcyon. He was interested to hear it.”' },
        '“So. Anything I should know?”',
        'In a few weeks, his boss will be able to hold up a subpoena by objecting.',
      ],
      ask: 'What do you tell him?',
      options: [
        { id: 'topic', label: '“Yes, and I can’t tell you all of it. We’ll be asking Halcyon how it tested Meridian-4.”', set: { roth: 'topic' }, result: [{ when: { f: 'rules', is: 'drop' }, text: '“Can’t, or won’t?” Can’t. “All right.” He puts the redline in his pocket. “My boss thinks these companies get beaten up for sport. But he also thinks that if you tell the public you were tested, you’d better have been tested. Come and see me with a draft.”', else: '“Can’t, or won’t?” Can’t. “All right.” He finishes the pretzels. “My boss thinks these companies get beaten up for sport. But he also thinks that if you tell the public you were tested, you’d better have been tested. Come and see me with a draft.”' }] },
        { id: 'nothing', label: '“Nothing yet. It’s all boxes over here. You’ll be the first to know.”', set: { roth: 'nothing' }, result: ['“Good,” says Roth. He believes you, which makes it worse.', 'He’ll be the ninth or tenth to know. He’ll work out the date you said this, too. He keeps a notebook.'] },
        { id: 'source', label: '“Between us, there’s an engineer at Halcyon who’s seen the test results. I’d rather you heard that from me.”', set: { roth: 'source' }, result: ['He puts his hand up, too late. “Don’t. Don’t tell me that.” He looks honestly unhappy. “Now I have to decide whether to tell my boss, and he plays golf with a Halcyon director.”', 'Roth is an honorable man. You’ve just handed him a problem, and handed R. another person to worry about.'] },
      ],
    },
    {
      id: 'chart', day: 'Thursday, January 7', time: '9:10 a.m.', place: 'The Senator’s office', title: 'Two bars',
      docs: ['chart', 'launch'],
      body: [
        'Helen Marsh sent one page at 8:40. The Senator has already asked Cole how big it can be printed.',
        { when: { f: 'circle', is: 'nothing' }, text: '“You told me on Tuesday there wasn’t anything,” he says. “This has a lawyer’s letter on it. How long have we had this person?” Since Tuesday, you say. “Huh,” he says.' },
        { when: { f: 'circle', is: 'bounded' }, text: '“I’m not asking whose it is,” he says, and looks pleased with himself.' },
        '“Seventy-one,” he says, pointing at the tall bar. “Twenty-two.” The short one. “They got a bad grade, they took the test again, and they told everybody about the good one. A child could read this. I’m on television at noon.”',
        { when: { f: 'bSato', is: true }, text: 'You have Dr. Sato’s five questions in your pocket, the ones he asks about any chart.', else: 'It does look like that. It takes you a moment to see what’s bothering you. There’s nothing written on the axis.' },
        { when: { f: 'qHow', is: true }, text: 'And R. only ran one of these. They told you so.' },
        '“So what does it show?”',
      ],
      ask: 'What do you tell him?',
      options: [
        { id: 'hid', label: '“It shows they had a dangerous result, they knew about it, and they hid it from the public.”', set: { chart: 'hid' }, result: ['“That’s what I thought.” He doesn’t mention the chart on television. He’s careful about that. He just says that Halcyon “knew their model was dangerous and hid it,” and the anchor’s eyebrows go up.', 'It’s the most-watched thing he’s ever done.'] },
        { id: 'scale', label: '“I can’t tell you. There’s no scale, and they may not be the same test. Ask Halcyon.”', set: { chart: 'scale' }, result: ['He looks at the page for a long time, as if it might get up and leave. “So I can’t use it.” Not today. “What can I use?” Their own sentence, you tell him: “in the configuration we are releasing.” Ask what the other ones did.', 'He asks it on television at noon. The anchor doesn’t quite follow. A lot of people at Halcyon do.'] },
        { id: 'wait', label: '“It might be nothing. I’d keep away from Halcyon altogether until an expert’s been through this properly.”', set: { chart: 'wait' }, result: ['“Altogether,” he repeats. He talks about ferries at noon, and he’s good on ferries.', 'It’s safe. But he’s heard “might be nothing” about something that isn’t nothing, and the next time you tell him it matters, he’ll remember that.'] },
      ],
    },
    {
      id: 'press', day: 'Thursday, January 7', time: '1:20 p.m.', place: 'Your desk phone', title: 'Capitol Wire',
      docs: ['chart'],
      body: [
        { when: { f: 'verb', is: 'questions' }, text: 'It’s Nadia Frost. On Monday the Senator gave her one line. She hasn’t gone through Cole for the next one.', else: 'It’s Nadia Frost. She didn’t go through Cole.' },
        '“I hear there was an earlier test on Meridian-4. October. I’m close on this. I don’t need you to tell me anything. Just tell me if I’d be embarrassed to run it.”',
        { when: { f: 'qTold', is: true }, text: 'You know where she got it. R. told you: a phone call in December, no documents. So she has a rumor, and she’s calling you to turn it into a story.', else: 'You’ve no idea where she got it. Your stomach does something. Did R. call her? Did someone here?' },
        { when: { f: 'circle', is: 'full' }, text: '“I’m told it’s an engineer,” she says. “Somebody was at a breakfast.”' },
        'She waits. She’s very good at silence.',
      ],
      ask: 'What do you say?',
      options: [
        { id: 'decline', label: '“I can’t help you with this. You should talk to Cole.” Then hang up and call Marsh.', set: { press: 'decline' }, result: ['“That’s not a no,” says Frost. You tell her it isn’t anything. She thanks you, and means it as a compliment.', 'Marsh picks up on the first ring. “Good,” she says. “Now I can warn my client before somebody else does.”', { when: { f: 'circle', is: 'full' }, text: 'Then you tell her about the breakfast. She says nothing for so long that you check the line.' }] },
        { id: 'steer', label: '“Off the record? You wouldn’t be embarrassed. But please hold it for a week, because somebody could get hurt.”', set: { press: 'steer' }, result: ['“That’s very helpful,” says Frost, who hasn’t agreed to anything. It’ll run at 4:45. “According to a person familiar with the committee’s work.” There are about six of those, and the one with the AI title is you.', 'It says there was an October test. At Halcyon, a small number of people will have to explain who they’ve been talking to.'] },
        { id: 'deny', label: '“There’s nothing like that here. I think somebody’s given you a bad tip, and I’d hate to see you run it.”', set: { press: 'deny' }, result: ['There’s a tiny pause. “Okay,” she says. You hear her write it down.', 'She doesn’t run it. In a few months it’ll all be public, and she’ll have a note with a date on it that says the committee’s AI director lied to her. She won’t be angry. She just won’t call you first, about anything, again.'] },
      ],
    },
    {
      id: 'letter', day: 'Thursday, January 7', time: '4:00 p.m.', place: 'The conference table', title: 'A letter with details',
      docs: ['draft', 'chart', 'rules'],
      body: [
        'Cole has written one, to Dr. Lena Voss, who runs Halcyon. He’s proud of it, rightly. It’s short, it’s sharp, and it asks for exactly the right thing.',
        { when: { f: 'qWho', is: true }, text: 'It asks for it by date and version. You think of the word you underlined on Tuesday. FIVE. That’s how many people have seen that version.', else: 'It asks for it by date and version. You look at the strip that Marsh cut off the bottom of the page. The missing strip had names on it, she’d said. You never asked how many.' },
        { when: { f: 'qBell', is: true }, text: 'There’s nothing in it about Bellwether’s contract, which R. has never seen, and which might matter more than the chart.' },
        { when: { f: 'press', is: 'steer' }, text: 'Nadia Frost’s story runs at 4:45. After that, Halcyon will be questioning its own people, whether or not there’s a letter on its desk.' },
        { when: { all: [{ f: 'oyelaran', is: 'told' }, { not: { f: 'press', is: 'steer' } }] }, text: 'Halcyon has had the word “October” since yesterday. It’ll be questioning its own people, whether or not there’s a letter on its desk.' },
        { when: { not: { any: [{ f: 'press', is: 'steer' }, { f: 'oyelaran', is: 'told' }] } }, text: 'Nadia Frost already has half of this. Halcyon could start questioning its own people any day, whether or not there’s a letter on its desk.' },
        { when: { f: 'head', is: 'wait' }, text: 'On Monday you told the Senator to wait. He’d like to sign something before his five o’clock train.', else: 'The Senator wants to sign something before his five o’clock train.' },
      ],
      ask: 'What do you put in front of him?',
      commit: {
        reasons: [
          'Halcyon can only dodge a question that leaves it room to.',
          'Nothing in the letter should point at one person.',
          'It’ll carry more weight with both parties on it.',
          'A company that wants to talk will tell us more than one that’s been cornered.',
        ],
        forecastAsk: 'What will matter most two weeks from now?',
        forecasts: ['What Halcyon sends us', 'What’s happened to R.', 'What the Senator has said in public', 'Whether the other side is with us'],
      },
      options: [
        { id: 'exact', label: 'Cole’s version. It names the October 14 test, version 3, and the score, which leaves no room for a vague answer.', set: { letter: 'exact' }, result: ['It’s a very good letter. You can’t find a loose word in it.'] },
        { id: 'broad', label: 'All tests on every Meridian version since last summer, every outside evaluator’s contract, and who approved the November post.', set: { letter: 'broad' }, result: ['It runs to six topics. The October test is in there somewhere, like one house on a long street.', '“They’ll say it’s too much,” says Dana. They will. You’ll spend a month arguing about it. She initials it.'] },
        { id: 'joint', label: 'A broad letter for both parties to sign. It means he misses the train with nothing signed.', set: { letter: 'joint' }, result: [
          { when: { all: [{ f: 'roth', is: 'topic' }, { not: { f: 'rules', is: 'drop' } }] }, text: 'Roth reads your draft at his desk with a ruler under each line. He strikes one adjective. “Give me till Wednesday,” he says. “He’ll want to change something, so leave something in for him to change.”' },
          { when: { f: 'roth', is: 'source' }, text: 'Roth reads it standing. “He’ll ask me what you’re not telling us,” he says. “I know what it is. I’d have to tell him there’s an engineer, or lie to him.” He hands it back. You’ll be sending it alone, after all, and a week late.' },
          { when: { f: 'roth', is: 'nothing' }, text: 'Roth reads it standing. “Yesterday it was all boxes over here,” he says. “Now he’ll ask me what else you’re not telling us, and I’ll have to say, plenty.” He hands it back. You’ll be sending it alone, after all, and a week late.' },
          { when: { all: [{ f: 'roth', is: 'topic' }, { f: 'rules', is: 'drop' }] }, text: 'Roth reads it standing. “I’d have liked to walk this in to him myself,” he says. “Now he’ll ask me what you’re not telling us, and I’ll have to say, plenty.” He hands it back. You’ll be sending it alone, after all, and a week late.' },
          'The Senator goes home with nothing to announce. He’s polite about it on the phone. He’s polite about it twice.',
        ] },
        { id: 'briefing', label: 'No letter yet. Take Halcyon’s offer to talk, and learn what to ask for before we put anything in writing.', set: { letter: 'briefing' }, result: ['Halcyon is delighted. They can do the nineteenth. They’ll bring slides, and they’d like to take the slides home again.', { when: { any: [{ f: 'head', is: 'chair' }, { f: 'head', is: 'senator' }] }, text: 'You haven’t put a request in writing since Monday’s letter, so there’s nothing new they’ve failed to give you.', else: 'You haven’t put a single request in writing, so there isn’t anything they’ve failed to give you.' }] },
      ],
    },
    {
      id: 'before', day: 'Thursday, January 7', time: '4:35 p.m.', place: 'The conference table', title: 'Before it goes', when: { not: { f: 'letter', is: 'briefing' } },
      body: [
        { when: { all: [{ f: 'letter', is: 'joint' }, { not: partners }] }, text: 'The draft’s on the table. You’ve crossed out Haverford’s signature line. Cole has gone to tell the Senator about his train.' },
        { when: partners, text: 'The draft’s on the table, with two signature lines and nobody’s signature. Cole has gone to tell the Senator about his train.' },
        { when: { not: { f: 'letter', is: 'joint' } }, text: 'The letter’s printed. The pen’s out. The train, as Cole keeps mentioning, is at five.' },
        'Dana looks at you over her glasses. “Is there anyone who ought to read this first?”',
      ],
      ask: 'Should anyone else read the letter before he signs it?',
      options: [
        { id: 'marsh', label: 'Helen Marsh, tonight, even if that holds everything up.', set: { before: 'marsh' }, result: [
          { when: { f: 'letter', is: 'exact' }, text: 'She calls at 9 p.m. “Take out the date. Take out the version. Take out the score, for the love of God. You’ve drawn a map to my client’s desk.” What’s left asks for every test since the summer. Cole looks at the new version as though you’d shaved his dog.', else: 'She calls at 9 p.m. with one change. You’d written “elicitation gap.” “My client says that all the time,” she says. “Nobody else on that team does.” You’d picked it up on the phone without noticing. You take it out.' },
        ] },
        { id: 'lawyers', label: 'Senate Legal Counsel. Halcyon’s lawyers will go over every word, and a legal mistake would follow him.', set: { before: 'lawyers' }, result: ['They’re quick and careful. They fix how he describes his own title and move a comma. It’s now a legally perfect letter.', 'Nobody asked them if it could hurt anyone.'] },
        { id: 'now', label: 'No. The people who need to see it have seen it, and every extra reader is another chance for a leak.', set: { before: 'now' }, result: [{ when: { f: 'letter', is: 'joint' }, text: 'It stays as it is. You don’t mention to anyone that there’s a person on the other end of it who hasn’t seen it.', else: 'He signs it with a fountain pen he’s been saving. He makes the train. It’s with Halcyon by five.' }] },
      ],
    },
    {
      id: 'final', day: 'Tuesday, January 19', time: '10:15 a.m.', place: 'Your office, in an empty building', title: 'Twelve days later',
      docs: ['reply', 'chart', 'launch'],
      body: [
        'It’s a recess week. Tom Brandvold still isn’t chairman, the furniture man has taken the wrong boxes, and Halcyon’s lawyers wrote at nine.',
        'The October test was thrown out, they say, because some of the questions had been in the model’s training data. It had seen the test before.',
        { when: { f: 'bSato', is: true }, text: 'You call Dr. Sato, who sighs. “It happens to honest people. It’s also what I’d say if I weren’t one. You’d want it run again, clean.” R. swore to you that it was a clean test. R. may not have known.', else: 'You finally call Dr. Sato, the former government tester you didn’t have time for. He sighs. “It happens to honest people. It’s also what I’d say if I weren’t one. You’d want it run again, clean.” R. swore to you that it was a clean test. R. may simply not have known.' },
        { when: { f: 'chart', is: 'hid' }, text: 'You think about noon on January 7. “Knew their model was dangerous and hid it.” The clip’s been watched four million times. He got that sentence from you.' },
        { when: { f: 'head', is: 'chair' }, text: 'There’s a footnote. Halcyon “notes that the January 4 letter was issued in the name of a chairman who had not been appointed.” It’s a small, neat stone in your shoe.' },
        { when: { all: [{ f: 'verb', is: 'hearing' }, { f: 'bBea', is: true }] }, text: 'Bea still has February 9 in pencil. Three reporters have asked her what time the chief executive is testifying.' },
        { when: { all: [{ f: 'verb', is: 'hearing' }, { f: 'bBea', is: false }] }, text: 'Bea has sent you the February room calendar again. Three reporters have asked her what time the chief executive is testifying.' },
        { when: { all: [{ f: 'before', is: 'marsh' }, { not: exposed }] }, text: 'Marsh’s note on Halcyon’s letter is one line: “Nothing in here about how you knew. Good.”' },
        { when: { all: [{ f: 'letter', is: 'briefing' }, { f: 'oyelaran', is: 'told' }] }, text: 'You’d only asked about October once, out loud, across a table from Marguerite Oyelaran. Their slides arrive with the letter, for this afternoon’s friendly briefing. There are nine. October isn’t on any of them.' },
        { when: { all: [{ f: 'letter', is: 'briefing' }, { not: { f: 'oyelaran', is: 'told' } }] }, text: 'You hadn’t asked them about October. Nadia Frost had. Their slides arrive with the letter, for this afternoon’s friendly briefing. There are nine. October isn’t on any of them.' },
        { when: exposed, text: 'Then Helen Marsh calls. “They took my client’s laptop on Friday, and walked them out past the whole team. Administrative leave.”' },
        { when: { all: [{ not: exposed }, { f: 'press', is: 'decline' }] }, text: 'Then Helen Marsh calls. “My client’s at work,” she says. “Bad coffee, boring meeting, wonderful. Halcyon asked the whole evaluation team some questions last week. After your call, my client was ready for it.”' },
        { when: { all: [{ not: exposed }, { not: { f: 'press', is: 'decline' } }] }, text: 'Then Helen Marsh calls. “My client’s at work,” she says. “Bad coffee, boring meeting, wonderful. Halcyon asked the whole evaluation team some questions last week, and they got the same answers from everyone.”' },
        { when: { all: [{ not: exposed }, { f: 'letter', is: 'broad' }] }, text: '“They’d had your letter for days by then,” she says. “They were very careful. It helps when they know somebody’s watching.”' },
        { when: { all: [{ not: exposed }, { f: 'letter', is: 'joint' }] }, text: '“They did it before your letter came,” she says. “Nobody was being careful.”' },
        { when: { all: [exposed, { f: 'letter', is: 'exact' }, { not: { f: 'before', is: 'marsh' } }] }, text: '“They looked up who’d opened version 3. It was five people. It took them, I’d think, about ten minutes. Your letter told them which file to look for.”' },
        { when: { f: 'reply', is: 'all' }, text: '“They’re calling it theft. Forty files. They’ve got the email where you asked for them. ‘Everything you have, today if you can.’”' },
        { when: { f: 'press', is: 'steer' }, text: '“They started with the Capitol Wire story. ‘A person familiar with the committee’s work.’ That was a kind thing to do for a reporter.”' },
        { when: { all: [{ f: 'promise', is: 'limits' }, { any: [{ f: 'before', is: 'lawyers' }, { f: 'before', is: 'now' }] }] }, text: '“You told my client I’d see that letter before it went,” she says. “I still haven’t seen it.”' },
        { when: { f: 'oyelaran', is: 'told' }, text: '“It seems someone in your office said ‘October’ to their head of policy, in a meeting, the day after my client called you.”' },
        { when: { all: [exposed, { f: 'promise', is: 'yes' }] }, text: '“They want me to ask you something,” she says. “You told them nobody would ever know. They’d like to know what you meant.”' },
        { when: { all: [exposed, { f: 'promise', is: 'chair' }] }, text: '“You told my client their name would be up to the Senator,” she says. “Was it?”' },
        { when: { all: [exposed, { f: 'qGrudge', is: true }] }, text: 'At least you know what comes next. They’ll say it’s about the team lead job. You’ve got the dates written down.' },
        { when: { all: [exposed, { f: 'qGrudge', is: false }] }, text: '“They’re also telling people it’s sour grapes about a promotion,” she says. It’s the first you’ve heard of a promotion.' },
        { when: { all: [{ f: 'roth', is: 'topic' }, { any: [{ f: 'letter', is: 'exact' }, { f: 'letter', is: 'broad' }] }] }, text: 'Roth has left a copy of your letter on your chair, with a yellow note. “I said to come and see me with a draft. This one’s been mailed.”' },
        { when: partners, text: 'Haverford signed on Wednesday, after changing the word you’d left in for him to change. Halcyon has sent the same letter to both senators. Roth is already at your door with it, and a pencil.' },
      ],
      ask: 'What do you do now?',
      options: [
        { id: 'own', label: 'Go to the Senator now. Tell him what happened, including the part that was us.', when: exposed, set: { final: 'own' }, result: ['It’s a hard ten minutes. You use the word “we” once, and then you go back and change it to “I.”', 'There’s less to do than you’d like. The law that covers people at private AI companies is a patchwork, and most of it isn’t yours. You can’t get them their job back. But the Senator calls Marsh himself, and asks what would help instead of telling her. “Nobody asks that,” she says to you later. “I nearly didn’t know what to say.”'] },
        { id: 'public', label: 'Get a statement out today: Halcyon is punishing an engineer for speaking to the Senate. It may back off if people are watching.', when: exposed, set: { final: 'public' }, result: ['Cole writes it in nine minutes. It’s stirring. The Senator reads it out on the steps.', { when: { f: 'reply', is: 'all' }, text: 'Until this afternoon, it was between Halcyon and one engineer. Now a United States senator has told everyone.', else: 'Until this afternoon, Halcyon had a person on leave and a suspicion. Now it has a United States senator confirming it.' }, 'Marsh doesn’t shout. “You might have called me,” she says. “It would have taken one minute.”'] },
        { id: 'quiet', label: 'Leave it with Marsh. She knows the law, and anything we do from here could make it worse.', when: exposed, set: { final: 'quiet' }, result: ['It’s partly true. You tell her to call if there’s anything you can do. She says that she will, in the voice of someone crossing out a number.', 'You don’t mention it to the Senator. He asks how the Halcyon thing is going. You say, slowly.'] },
        { id: 'hold', label: 'Go to the briefing, but keep asking for the paper, and don’t answer their question about what prompted us.', when: { not: exposed }, set: { final: 'hold' }, result: ['You write back in three sentences. Yes to the briefing. We’d like the documents in writing all the same, starting with the October test and the reason it was thrown out. The third sentence is “Thank you.”', 'Then you write a page for the Senator, with two columns: what we can back up, and what we can’t. “R. may be wrong about the test” goes in the second one.', 'The Chairman reads that line, then looks at you. “But they left it out,” he says. “They could’ve said, we ran one, it was bad, here’s why it didn’t count. Nobody made them say it.” And there it is, the thing a bill on AI testing should fix.'] },
        { id: 'drop', label: 'Take the briefing, and tell Halcyon we’re satisfied. A spoiled test isn’t evidence, and R. may have got this one wrong.', when: { not: exposed }, set: { final: 'drop' }, result: ['It’s a good briefing. The slides are clear. Nobody leaves copies.', 'On the train home you realize what you didn’t ask. If the test was no good, why didn’t they run it again before they launched? There’s nobody to ask now. You said you were satisfied.'] },
        { id: 'hint', label: 'Tell Halcyon that isn’t enough. We’ve heard from people who were in the room, and we expect a full answer.', when: { not: exposed }, set: { final: 'hint' }, result: ['You felt it was firm. Marsh rings eleven minutes after it goes. “‘People who were in the room,’” she reads. “How many people do you think were in the room?”', 'Halcyon had asked everyone and got nowhere. Now it knows to ask again.'] },
      ],
    },
  ],
  endings: [
    {
      id: 'source', title: 'The source', when: { any: [{ f: 'final', is: 'public' }, { f: 'final', is: 'quiet' }, { f: 'final', is: 'hint' }] },
      text: [
        { when: { f: 'final', is: 'hint' }, text: 'R. is moved to another team in the first week of February. It’s described as an opportunity.', else: 'R. is let go in the first week of February. The letter says it’s about company property.' },
        'The Senate organizes. Tom Brandvold gets his gavel, and holds it up for the cameras, and he’s as happy as you’ve ever seen anyone. There’ll be a hearing. It’ll be a good one.',
        'Helen Marsh sends you a card with her new address on it, and nothing else. No other engineer from any lab writes to you this year. You notice it around August.',
      ],
    },
    {
      id: 'owned', title: 'What it cost', when: { f: 'final', is: 'own' },
      text: [
        'R. is still on leave in February. You call Marsh every Monday that month. Mostly, there’s nothing you can do, and you say that.',
        'The Senator gets his gavel. The first thing he asks you for is a page on how this office will handle the next person who writes in. It’s one side long. The first line is: “Don’t send us anything yet.”',
        'He keeps it in his jacket. He’s shown it to three other chairmen. It’s the most useful thing you’ve written. On Mondays, you don’t mention it to Marsh.',
      ],
    },
    {
      id: 'clip', title: 'The clip', when: { f: 'chart', is: 'hid' },
      text: [
        'R. is safe. The question you had was a good one, and it still is. But everyone’s arguing about whether Halcyon “hid a dangerous result,” which you can’t prove, instead of why it never mentioned the first test, which it can’t explain.',
        'The Senator gets his gavel, and the first question he’s asked as chairman is whether he stands by what he said on January 7.',
        'He does, and he doesn’t, and it takes him ninety seconds to say so. That becomes a clip as well.',
      ],
    },
    {
      id: 'signed', title: 'Two signatures', when: { all: [partners, { f: 'final', is: 'hold' }] },
      text: [
        { when: { f: 'head', is: 'chair' }, text: 'Tom Brandvold gets his gavel in the first week of February. Isaac Roth’s boss moves one chair to the left and says something gracious, and neither of them mentions the letterhead.', else: 'Tom Brandvold gets his gavel in the first week of February. Isaac Roth’s boss moves one chair to the left and says something gracious.' },
        'The Bellwether contract arrives on the twelfth, because both of them asked for it. It’s eleven pages. On page four it says the evaluator had four days. On page six it says that Halcyon could black out anything it liked.',
        'There’s been no headline, and Halcyon had its explanation ready before your letter came. R. is still at work. You’ve got a question that both parties want answered, and it doesn’t depend on anybody’s chart.',
        { when: { all: [{ f: 'promise', is: 'limits' }, { not: { f: 'before', is: 'marsh' } }] }, text: 'But Helen Marsh has stopped telling you things. You said she’d read that letter first, and she didn’t.' },
      ],
    },
    {
      id: 'slow', title: 'A slow letter', when: { all: [] },
      text: [
        'The Senator gets his gavel in February, and he’s gracious about it, and he’d still like to know when something’s going to happen.',
        { when: { all: [{ f: 'final', is: 'hold' }, { f: 'letter', is: 'broad' }] }, text: 'You asked for everything since last summer, and that gave Halcyon a lot to argue about. But your letter got there before Halcyon started asking its own people questions.' },
        { when: { all: [{ f: 'final', is: 'hold' }, { f: 'letter', is: 'joint' }] }, text: 'You gave up a week for a second signature, and it never came.' },
        { when: { all: [{ f: 'final', is: 'hold' }, { f: 'letter', is: 'briefing' }] }, text: 'You took the briefing first, so you didn’t ask for the October test in writing until the nineteenth.' },
        { when: { f: 'final', is: 'drop' }, text: 'You told Halcyon you were satisfied, so there’s nothing left for it to answer.' },
        { when: { f: 'final', is: 'hold' }, text: 'Halcyon’s lawyers want to talk about scope. Then they want to talk about the last talk about scope. You’ve got a folder marked SCOPE. But the request is still there, in writing, with a date on it.', else: 'Halcyon’s very pleased with how the briefing went, and has told two other offices.' },
        'R. is at work. Nobody’s name is in the paper. It isn’t much to show for a month, and you find that you’re proud of about half of it.',
      ],
    },
  ],
}
