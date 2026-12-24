import type { Story } from '../engine.ts'

export const start = {
  family: 'none',
  line: 'none',
  promise: 'none',
  halden: 'none',
  mCount: false, mDeath: false, mHalden: false, mBill: false, mGrant: false, mReview: false, mNurse: false, mOthers: false,
  gap: 'none',
  bOstrander: false, bWen: false, bLuis: false, bJoanne: false, bState: false, bBroadband: false, bExport: false,
  wen: 'none',
  ostrander: 'none',
  reach: 'none',
  sure: 'none',
  after: 'none',
  advice: 'none',
  ticket: 'none',
}
export type Fact = keyof typeof start

const blamed = { any: [{ f: 'line' as const, is: 'named' }, { f: 'sure' as const, is: 'hospital' }] }
const toldInTime = { any: [{ f: 'reach' as const, is: 'walk' }, { f: 'reach' as const, is: 'text' }] }

export const story: Story<Fact> = {
  start,
  scenes: [
    {
      id: 'morning', day: 'Monday, January 4', time: '8:40 a.m.', place: 'Hart Senate Office Building', title: 'The AI overrode us',
      docs: ['luis1'],
      body: [
        'Over the weekend a woman back home died waiting for a hospital bed. A nurse told the local paper that “the AI overrode us.” Anything with AI in it is yours, so this is too. There’s one email about it, from Luis, who runs the Senator’s offices back home.',
        'It’s your second Monday. Your desk faces a wall, and your chair belonged to a man named Doug, whose name is still taped to it.',
        'Priya, who’s your boss, leans around the partition with her coat still on. “The Senator’s on Channel 9 at five, and she’ll want you at three-thirty. You’ve got time for one thing properly before then. What is it?”',
      ],
      ask: 'What do you do first?',
      options: [
        {
          id: 'family', label: 'Ask Luis to go and see the woman’s daughter, Joanne Amsel, now, and say the Senator would like to call.', set: { family: 'first' },
          result: [
            'Luis is in his truck before you finish the sentence. He calls at 1:15 from a driveway.',
            '“She’d heard from a neighbor. She was reading it on her phone when I knocked. She’ll take the Senator’s call. She asked me if the Senator knew her mother’s name, and I said yes, so please make sure that’s true.”',
            'You write RUTH AMSEL at the top of a card. The Senator calls at 2:40. It lasts four minutes. She doesn’t tell you what was said.',
          ],
        },
        {
          id: 'company', label: 'Call Wexmoor, the company that made the AI, and ask what happened before anyone repeats it.', set: { family: 'late' },
          result: [
            'A very kind person takes your number. An even kinder person calls back at noon to say a statement is being prepared and that they can’t get ahead of it.',
            'At 1:30 Luis writes: “Still waiting on you about Joanne.” You tell him to go. He gets there at 3:50. She’s already had two calls from reporters.',
          ],
        },
        {
          id: 'draft', label: 'Start writing what the Senator will say at five. It’s the thing with a deadline and her face on it.', set: { family: 'missed' },
          result: [
            'You write eleven versions. The ninth is good. You check the statute on hospital reporting, which takes an hour and turns out not to matter today.',
            'It’ll be 4:20 before you answer Luis, with an apology. By then Joanne Amsel isn’t picking up. Luis hears later that she was at her brother’s, with the television on.',
          ],
        },
        {
          id: 'hospital', label: 'Get the hospital on the phone and ask them to save every record from the weekend.', set: { family: 'late' },
          result: [
            'The hospital’s lawyer says all records are being kept “consistent with policy.” You ask which policy. She says she’ll get back to you. You write down the time, which is the most useful thing about the call.',
            'It takes until one. Luis reaches Joanne Amsel at 3:50. She’s already had two calls from reporters.',
          ],
        },
      ],
    },
    {
      id: 'line', day: 'Monday, January 4', time: '3:30 p.m.', place: 'The Senator’s office', title: 'One line',
      docs: ['ledger'],
      body: [
        'Senator Ada Calloway has the Ledger story on her desk with two words underlined: “according to.” She’s wearing her reading glasses and, for television, one earring. Rosa is looking for the other.',
        { when: { f: 'family', is: 'first' }, text: '“I spoke to her daughter,” the Senator says. “She was very composed. I don’t think she’ll be composed at the funeral.”' },
        { when: { f: 'family', is: 'late' }, text: '“Has anybody talked to the family?” she asks. Luis is on his way, you say. She writes something down.' },
        { when: { f: 'family', is: 'missed' }, text: '“Has anybody talked to the family?” she asks. Not yet, you say. There’s an email from Luis about it that you haven’t answered. She writes something down.' },
        '“So. They’re going to ask me if a computer killed that woman. What do I say?”',
        'Rosa has found the earring. “One line,” she says, to you. “By 3:45. One she can say without looking down.”',
      ],
      ask: 'What do you give her?',
      commit: {
        reasons: [
          'People back home should hear their senator sounding angry about this.',
          'Whatever she says tonight has to still be true on Friday.',
          'The family should be able to hear it without flinching.',
          'The less she says, the less there is to take back.',
        ],
        forecastAsk: 'By the end of the week, where will the blame point?',
        forecasts: ['At the AI company', 'At the hospital', 'At more than one of them, with the cause still open', 'Nowhere. The story will be gone'],
      },
      options: [
        {
          id: 'named', label: '“Wexmoor AI’s system overrode trained nurses, and a woman has died. I’m asking the company to explain how.”', set: { line: 'named' },
          result: [
            'She says it well. It runs at five, at six, and on two national sites by nine, with Wexmoor’s logo behind her shoulder.',
            'Rosa sends you a heart. A Wexmoor lobbyist you’ve never met sends you a very polite email asking what evidence the Senator is relying on.',
            'You look for the sentence in the story that says the system did it. There’s a nurse who said so. You’d turned her into a finding.',
          ],
        },
        {
          id: 'careful', label: '“A woman has died and we don’t know why yet. I’ve asked the hospital to keep every record.”', set: { line: 'careful' },
          result: [
            'She says it exactly, and then, because she’s good at this, she waits. The anchor asks if AI is to blame. “I’ve told you what I know,” the Senator says.',
            'It isn’t the clip anyone shares. A congressman from the next district over says “killer algorithm” and gets the national sites.',
            { when: { f: 'family', is: 'missed' }, text: 'The line about records is true by ten minutes. You called the hospital at 4:50, from the hall.', else: 'You make sure the hospital has the request in writing before she’s out of the chair. If she says she’s asked, she has to have asked.' },
          ],
        },
        {
          id: 'review', label: '“We don’t have the facts yet. The state is reviewing this, and it wouldn’t be right for me to comment until it’s done.”', set: { line: 'silent' },
          result: [
            'It’s safe. It takes seven seconds. The anchor says, “So no comment on a constituent’s death?” and the Senator, who has known him for twenty years, looks at him over her glasses.',
            '“That’s not what I said, Dale.” But it nearly was. In the car she asks you whether you wrote that for her or for you.',
          ],
        },
        {
          id: 'system', label: '“No AI should ever be able to overrule a nurse. We need national rules.”', set: { line: 'policy' },
          result: [
            'It gets a nod from the anchor. By six, three groups have written to thank her for supporting their bills. They’re different bills.',
            'You don’t yet know that an AI overruled a nurse. You’ve proposed the cure and you’re still waiting for the chart.',
          ],
        },
      ],
    },
    {
      id: 'joanne', day: 'Monday, January 4', time: '8:55 p.m.', place: 'Your kitchen', title: 'Joanne Amsel calls',
      docs: ['luis1'],
      body: [
        { when: { f: 'family', is: 'first' }, text: 'Luis gave her your number. She says so right away, as if you might mind.' },
        { when: { f: 'family', is: 'late' }, text: 'You don’t know the number. “This is Joanne Amsel. Two reporters called me before anybody from your office did. I’m told you’re the person who’d know why my mother is a news story.”' },
        { when: { f: 'family', is: 'missed' }, text: 'You don’t know the number. “This is Joanne Amsel. I found out from the television that my mother is a news story. I’m told you’re the person who’d know about that.”' },
        { when: { f: 'line', is: 'named' }, text: '“The Senator said it was the AI company. Is that right? Do you know that?”' },
        { when: { f: 'line', is: 'careful' }, text: '“The Senator said you don’t know why yet. I listened twice. I want to know if you’re going to find out, or if that’s just what gets said.”' },
        { when: { f: 'line', is: 'silent' }, text: '“The Senator said it wouldn’t be right to comment. I listened twice. I want to know if you’re going to find out, or if that’s just what gets said.”' },
        { when: { f: 'line', is: 'policy' }, text: '“The Senator said we need national rules. I listened twice. I want to know if you’re going to find out, or if that’s just what gets said.”' },
        'She teaches high school chemistry. She’s going to hear exactly what you say.',
      ],
      ask: 'What do you tell her?',
      options: [
        {
          id: 'findout', label: '“We’re going to find out what happened to your mother.”', set: { promise: 'findout' },
          result: ['There’s a pause. “All right,” she says. “I’ll hold you to that.” You can hear her writing it down.', 'It felt like the only decent thing to say. You work for one senator, in the minority, with no power to make anyone answer a letter.'],
        },
        {
          id: 'friday', label: '“I’ll call you Friday, news or not. You should know that we may never learn all of it.”', set: { promise: 'friday' },
          result: ['She’s quiet long enough that you check the line. “Nobody’s said the second part to me yet,” she says. “Friday. What time?”', 'You say four. You put it in your phone, and then on paper.'],
        },
        {
          id: 'counsel', label: '“I’m so sorry. I shouldn’t guess while there’s a review, but I can put you in touch with people who can help.”', set: { promise: 'referred' },
          result: ['“People who can help with what?” she asks. She isn’t being unkind. You give her two phone numbers, both of which she already has.', 'Everything you said was correct.'],
        },
      ],
    },
    {
      id: 'statement', day: 'Tuesday, January 5', time: '7:20 a.m.', place: 'The basement corridor, walking', title: 'Performed as designed',
      docs: ['halden'],
      body: [
        'Wexmoor’s statement lands while you’re between buildings. Your phone shows you the subject line of an email from Rosa: “so it WASN’T them??”',
        'Priya’s text comes a second later: “One sentence on Wexmoor for her morning note. She’ll read it in the car.”',
      ],
      ask: 'Which sentence do you send?',
      options: [
        {
          id: 'cleared', label: 'Wexmoor’s preliminary review found that its model was not at fault. It says it will support its customer’s own review.', set: { halden: 'cleared' },
          result: ['The Senator writes in the margin: “They reviewed themselves?” Then, below it, in different ink: “Doesn’t say that.”', 'She’s right. The statement says the model did what it was designed to do. It doesn’t say the design was right for a hospital, and it doesn’t mention the company that sold it to one.'],
        },
        {
          id: 'narrow', label: 'Wexmoor says its model performed as designed. It doesn’t mention Corvane’s product.', set: { halden: 'narrow' },
          result: ['The Senator underlines “doesn’t mention.” Priya forwards it to Rosa with no comment, which is Priya’s highest form of comment.'],
        },
        {
          id: 'deny', label: 'Wexmoor is denying responsibility. It says customers answer for how its models are set up and used.', set: { halden: 'deny' },
          result: ['It’s a fair reading of the tone. The Senator asks you in the hall which sentence is the denial, and you both look for it.', '“They’d like me to hear one,” she says. “Tell me what it says, then tell me what it’s for. In that order.”'],
        },
      ],
    },
    {
      id: 'memo', day: 'Tuesday, January 5', time: '1:00 p.m.', place: 'Your desk', title: 'Three facts',
      docs: ['welcome', 'facts'],
      body: [
        'Priya wants half a page for the Senator tonight. “What happened, what matters, what we don’t know. She’ll read four pages if you send four pages, and then she’ll ask me why you sent four pages.”',
        'You’ve got eight facts, and room for three. All eight are true.',
      ],
      ask: 'Which three go in?',
      pick: 3,
      options: [
        { id: 'count', label: '212 transfers ran late from Friday to Sunday, by the hospital’s own count.', set: { mCount: true }, result: ['The size of it, from the people it embarrasses. That’s a number she can use anywhere.'] },
        { id: 'death', label: 'Ruth Amsel died Saturday with a transfer pending. No one has said the delay caused it.', set: { mDeath: true }, result: ['The Senator already knows the name. She circles “no one has said.”'] },
        { id: 'haldenf', label: 'Wexmoor’s statement covers only its own model.', set: { mHalden: true }, result: ['True, and she read it this morning. Priya puts a small question mark beside it.'] },
        { id: 'billf', label: 'This spring’s big AI bill covers the largest model developers. It wouldn’t reach Corvane or the hospital.', set: { mBill: true }, result: ['“Huh,” Priya says, reading over your shoulder. “Everybody’s about to tell her that bill is the answer.”'] },
        { id: 'grant', label: 'In 2023 she signed a letter backing the grant that helped Tamarack buy Larkspur.', set: { mGrant: true }, result: ['You nearly left it out, because it isn’t about what happened. The Senator reads that line first. “I remember that letter,” she says. “I was proud of it.” She doesn’t thank you for putting it in, but she doesn’t look up for a while either.'] },
        { id: 'review', label: 'The state health department has opened a review, with no end date.', set: { mReview: true }, result: ['Useful. It tells her who can actually make the hospital answer. It isn’t her.'] },
        { id: 'nurse', label: 'The nurse in the story hasn’t explained what “overrode” means.', set: { mNurse: true }, result: ['The whole story rests on that word. Now the Senator knows it does.'] },
        { id: 'others', label: 'Nineteen other hospitals in the state use the same product.', set: { mOthers: true }, result: ['The Senator reads it that night and writes “call them” beside it. By nine the next morning she has the hospital association on the line.'] },
      ],
    },
    {
      id: 'gap', day: 'Tuesday, January 5', time: '5:40 p.m.', place: 'Priya’s doorway', title: 'The last line',
      docs: ['facts'],
      body: [
        { when: { any: [{ f: 'mDeath', is: true }, { f: 'mGrant', is: true }, { f: 'mNurse', is: true }, { f: 'mOthers', is: true }] }, text: 'Back up a few hours. It’s twenty to six, and the page hasn’t gone up to the Senator yet.', else: 'It’s twenty to six, and the page hasn’t gone up to the Senator yet.' },
        '“It needs a last line,” Priya says. “She’ll be asked how solid this is, and I’d like her to have an answer.”',
        'She holds the page out to you. There’s room for one sentence.',
      ],
      ask: 'What’s the sentence?',
      options: [
        { id: 'named', label: 'We don’t know what caused the delays, or who approved the settings.', set: { gap: 'named' }, result: ['Priya reads it and takes the page back. “Good. That’s two questions. She can ask those.”'] },
        { id: 'broad', label: 'All of this is preliminary. Most of it comes from the hospital and the companies themselves, and it could change.', set: { gap: 'broad' }, result: ['“Everything’s preliminary,” Priya says. “I’m preliminary.” She sends it, but the Senator writes “such as?” next to it, and it comes back to you at nine that night.'] },
        { id: 'none', label: 'Leave it off. The open questions take some explaining, and Priya can do that in person tomorrow.', set: { gap: 'none' }, result: ['It makes a cleaner page. Priya is pulled into a budget meeting at eight the next morning, and nobody briefs anybody on that part.'] },
      ],
    },
    {
      id: 'blocks', day: 'Wednesday, January 6', time: '8:15 a.m.', place: 'Your desk', title: 'Four blocks',
      docs: ['week', 'wen'],
      body: [
        'Marcus drops a printed calendar on your keyboard. He’s crossed out three things and then, after some thought, uncrossed them.',
        '“You can do four,” he says. “I’m not being mean. It’s arithmetic.”',
        'Whatever you skip will go on without you.',
      ],
      ask: 'Which four?',
      pick: 4,
      options: [
        { id: 'ostrander', label: 'Neil Ostrander, Corvane’s lobbyist. He says he wants to be helpful.', set: { bOstrander: true }, result: ['Ostrander at ten.'] },
        { id: 'wen', label: 'Sit down with Wen, your fellow, and go through the four-page analysis.', set: { bWen: true }, result: ['Wen at eleven, with diagrams.'] },
        { id: 'luis', label: 'A proper call with Luis: who he’s talking to, and what he’s hearing.', set: { bLuis: true }, result: ['“Half the hospital goes to my church,” he says. “They’re saying nobody was checking the software. I can’t prove that.” You agree he’ll send you any paper the minute he has it, and say what he hasn’t confirmed.'] },
        { id: 'joanne', label: 'Call Joanne Amsel. Nothing’s new. She may want to talk anyway.', set: { bJoanne: true }, result: ['She does, mostly about her mother, who ran the Harlan post office and once refused to hand a governor his mail without identification. “They told her she was next on the list,” she says. “Next.” You write it down.'] },
        { id: 'state', label: 'The state health department. Find out what their review can actually compel.', set: { bState: true }, result: ['“We can require the logs, whatever the contract says,” the lawyer there tells you. “It’ll take months. Your boss could ask for them to be kept. In writing, by everybody, including the vendor.”'] },
        { id: 'broadband', label: 'The broadband letter memo. It’s due to Priya at four, and it has nothing to do with this.', set: { bBroadband: true }, result: ['It takes the whole block. The draft letter has the wrong county in it, twice. Priya says “thank you” out loud.'] },
        { id: 'export', label: 'Help the defense advisor with export controls. She asked nicely.', set: { bExport: true }, result: ['Fifty minutes. She knows the policy cold and nothing about chips. You know a little about chips. Between you there’s one competent person, and she says she owes you.'] },
      ],
    },
    {
      id: 'ostrander', day: 'Wednesday, January 6', time: '10:00 a.m.', place: 'The atrium coffee bar', title: 'Your predecessor', when: { f: 'bOstrander', is: true },
      body: [
        'Neil Ostrander buys his own coffee and lets you buy yours, and makes sure you notice. He asks about the chair. “Doug’s name still on it?”',
        'He’s good. He gives you the other side’s argument before his own. Then he turns his cup a quarter turn.',
        '“I can’t speak for the hospital. I’d just say, as a friend of the office, that if I were you I’d ask how they were staffed that weekend. And what they’d switched off.”',
      ],
      ask: 'What do you do with that?',
      options: [
        { id: 'who', label: '“Did Corvane know about that? Did anyone there suggest it?”', set: { ostrander: 'asked' }, result: ['For the first time, he doesn’t have the next sentence ready. “I’d have to check on that,” he says.', 'He says he’ll get back to you today. He doesn’t. You write down the question, the answer, and the time.'] },
        { id: 'thanks', label: 'Thank him, and write it down. He’s the first person who’s told you where to look.', set: { ostrander: 'took' }, result: ['“Anything I can do,” he says, and he means it. It’s a real lead. It’s also the only direction he pointed.'] },
        { id: 'refuse', label: 'Tell him you can’t take tips from a company that’s under review. Whatever he knows should go to the state.', set: { ostrander: 'refused' }, result: ['He puts both hands up, smiling. “Completely fair.” He’s in with another office by eleven, and they write it all down.'] },
      ],
    },
    {
      id: 'wen', day: 'Wednesday, January 6', time: '11:00 a.m.', place: 'The windowless conference room', title: 'Who pays Wen', when: { f: 'bWen', is: true }, docs: ['wen'],
      body: [
        '“There’s a thing,” Wen says. You’ve just said the Senator should see the analysis. It’s the best anyone has written about this, including the companies.',
        '“My fellowship. The foundation that pays me also funds the campaign for the big AI bill. I’m not supposed to work on things my funder has an interest in. I don’t know if this counts. I should have said it on Monday.”',
        'The paper’s about a hospital, not the bill. But by spring, people will be selling the bill as the answer to the hospital.',
      ],
      ask: 'What do you do?',
      options: [
        { id: 'ethics', label: 'Hold the draft, tell Priya, and call the Ethics Committee. You may lose Wen for a while.', set: { wen: 'ethics' }, result: ['The call takes nine minutes. The person on the phone asks better questions than you did, and says to keep Wen off anything touching the bill until they’ve looked at the paperwork.', 'Wen looks relieved. You lose your best analyst for a while, and you still have the question that mattered: who had to say yes?'] },
        { id: 'use', label: 'Send it up under your own name. It’s about a hospital, which isn’t the bill.', set: { wen: 'used' }, result: ['The Senator loves it. “Who did this?” she asks. You say it was a team effort.', 'The pay of outside fellows is on a public form. Anyone can read it. Nobody has yet.'] },
        { id: 'learn', label: 'Keep the paper in the room. Have Wen teach you enough to write your own, so the Senator only gets your work.', set: { wen: 'learned' }, result: ['An hour later you could explain it to a chemistry teacher, which is a useful standard this week. It feels like a clean solution.', 'It might not be. The rule is about what Wen works on, and Wen has just worked on it. You make a note to ask somebody, and don’t.'] },
      ],
    },
    {
      id: 'phone', day: 'Thursday, January 7', time: '2:10 p.m.', place: 'Outside the Senate chamber', title: 'Six minutes',
      docs: ['luis2'],
      body: [
        { when: { f: 'bBroadband', is: true }, text: 'The Senator signed the broadband letter this morning, with the right county in it, both times. For about three hours, it was a good day.', else: 'The broadband letter was this morning. Priya wrote the memo herself, at eleven last night. She hasn’t mentioned it, which is how you know.' },
        { when: { f: 'bLuis', is: true }, text: 'Your phone buzzes. Luis, keeping his word: a photo, and underneath it, what he hasn’t confirmed.', else: 'Your phone buzzes. It’s a photo from Luis. You haven’t spoken since Monday. “Tried you yesterday,” it says. “You need this.”' },
        'It’s a hospital memo. It says that the approval step was off. It’s dated eleven days before Ruth Amsel died.',
        'The Senator finishes a floor speech on the farm loan office at 2:24, and at 2:30 she walks straight into a line of cameras. Marcus is beside you. “She’ll walk from the cloakroom to the microphones,” Marcus says. “That’s six minutes if she’s slow.” Priya’s phone goes to voicemail.',
        'Nothing in the photo is confirmed.',
      ],
      ask: 'What do you do with it?',
      options: [
        { id: 'walk', label: 'Get to the cloakroom door without waiting for Priya, and tell her out loud as she walks.', set: { reach: 'walk' }, result: ['Marcus gets you to the door, by a staircase you’ll never find again. She comes out putting on her coat. “You’ve got a face,” she says. “Walk.”'] },
        { id: 'text', label: 'Text her the photo now, with Luis’s note, so she has it before the cameras do.', set: { reach: 'text' }, result: ['You see it go. You don’t see it read. She’s been on the floor, where phones aren’t allowed, and hers is in Marcus’s pocket.', 'Marcus looks at you, and then at his pocket. He takes it out and starts to run.'] },
        { id: 'priya', label: 'Leave Priya a message and wait. You report to her, and it’s her call.', set: { reach: 'priya' }, result: ['You leave a very clear message. It’s only then that you remember what Priya told you in your first week. If you can’t find her and it can’t wait, go to the Senator.', 'At 2:30 the Senator walks out to the cameras. You’re standing forty feet away, holding it.'] },
        { id: 'confirm', label: 'Hold it until Luis confirms. She’d be repeating it on live television.', set: { reach: 'held' }, result: ['It’s a principle, and it isn’t a bad one. You text Luis: “Can you confirm by 2:30?” He sends back one word. “No.”', 'At 2:30 the Senator walks out to the cameras. You’re standing forty feet away, holding it.'] },
      ],
    },
    {
      id: 'sure', day: 'Thursday, January 7', time: '2:24 p.m.', place: 'The corridor, moving', title: 'How sure are you?', when: toldInTime, docs: ['luis2'],
      body: [
        { when: { f: 'reach', is: 'walk' }, text: 'She walks fast for someone with a bad knee. “Go.”', else: 'Marcus catches her at the last corner. She reads the photo at arm’s length, and then she’s looking for you. “Come here. What is this?”' },
        { when: { f: 'gap', is: 'named' }, text: '“Is this the settings thing? From the bottom of the page?” It is. She’s carried your last line around for two days, and it’s just saved you a minute you don’t have.' },
        'Forty steps to the microphones. You can hear them already.',
        { when: { f: 'halden', is: 'deny' }, text: '“What it says first, then what it’s for. How sure are you?”', else: '“How sure are you?”' },
      ],
      ask: 'What do you say?',
      options: [
        { id: 'hospital', label: '“The hospital switched off its own approval step. It’s in writing. This is on them.”', set: { sure: 'hospital' }, result: ['She nods once. She’s heard certainty, and she uses it. “It appears the hospital turned off its own safeguard,” she tells the cameras. “I’d like to know who thought that was acceptable.”', 'It leads every broadcast in the state. The hospital’s board chair calls the office before you’re back at your desk. He isn’t denying it. He’s asking who told you, and he sounds like a man who knows something you don’t.'] },
        { id: 'bounded', label: '“A hospital memo says the approval step was off. Not why, and nobody’s confirmed it. You can’t use it.”', set: { sure: 'bounded' }, result: ['“So I know it and I can’t say it.” Yes. “Fine. That’s most of the job.”', 'A reporter asks if the hospital is hiding something. “I’d like every record kept,” the Senator says, “including how that system was set up.” Three reporters write down the last part. She’s told them where to look without telling them why.'] },
        { id: 'skip', label: '“I’ve got something new, and it isn’t solid yet. I’d skip the questions today, so you don’t say anything that turns out wrong.”', set: { sure: 'skip' }, result: [{ when: { f: 'reach', is: 'text' }, text: 'She stops walking and holds up the photo. “I can see something’s come in. What does it mean?” You tell her, in one breath. “Then say that first,” she says. “Don’t tell me to be careful. Tell me what about.”', else: 'She stops walking. “What came in?” You tell her, in one breath. “Then say that first,” she says. “Don’t tell me to be careful. Tell me what about.”' }, 'She takes two questions and leaves. The headline is that she left.'] },
      ],
    },
    {
      id: 'watching', day: 'Thursday, January 7', time: '2:52 p.m.', place: 'Forty feet away', title: 'You knew', when: { not: toldInTime }, docs: ['luis2'],
      body: [
        '“Was there a human being checking what this thing did?” a reporter asks.',
        '“My understanding is that nurses had to approve every change,” the Senator says. It was in the hospital’s brochure. She read the brochure. She reads everything.',
        { when: { f: 'gap', is: 'named' }, text: 'Your page said we didn’t know who approved the settings. She’s filled the gap with the best thing she had.' },
        { when: { f: 'gap', is: 'broad' }, text: 'Your page said it could all change. “Such as?” she’d written. Such as this.' },
        { when: { f: 'gap', is: 'none' }, text: 'You’d left that part for Priya to tell her. Nobody did.' },
        'You watch her say it. It’s being carried live.',
        'She comes over afterward, pulling off the microphone clip. She’s in a good mood. “That went all right,” she says.',
      ],
      ask: 'What do you say?',
      options: [
        { id: 'now', label: '“No. You got something wrong out there. I had it at 2:10, and I didn’t get it to you.”', set: { after: 'now' }, result: ['Her face doesn’t change. “Show me.” She reads the photo twice. “Rosa needs to call them before they file. Go and get Rosa.”', 'When you turn to go, she says, “Forty feet.” That’s all. But the correction is out by 3:20, in her own words, and it’s one paragraph in the story and not the headline.'] },
        { id: 'later', label: '“It did.” Then find Priya, and work out how to raise it properly.', set: { after: 'later' }, result: ['You find Priya at 5:05. She listens, and then she shuts the door, which she’s never done. “She said it live, and you were there, and you told her it went all right.”', 'Priya tells her. You’re not in the room. The Ledger has its own copy of the memo by eight, and the headline is CALLOWAY WRONG ON HOSPITAL SAFEGUARD.'] },
        { id: 'waitmore', label: '“It did.” Then wait for Luis. The memo’s unconfirmed, and correcting her on a rumor could make it worse.', set: { after: 'never' }, result: ['The Ledger has its own copy of the memo by eight. Rosa calls the Senator, who calls Luis, who says, “I sent that at 2:10.”', 'Nobody calls you. You find out what happened by reading CALLOWAY WRONG ON HOSPITAL SAFEGUARD, on your phone, at the kitchen table, along with everybody else.'] },
      ],
    },
    {
      id: 'decide', day: 'Friday, January 8', time: '8:30 a.m.', place: 'The Senator’s office', title: 'Bill, letter, or not yet',
      docs: ['facts', 'luis2', 'halden'],
      body: [
        'She’s been in since six. She has her shoes off, and last year’s calendar is still on the wall.',
        { when: { any: [{ f: 'after', is: 'later' }, { f: 'after', is: 'never' }] }, text: 'The Ledger is on the desk, folded so that the headline shows. She doesn’t mention it. She moves it a few inches to the left, to make room for your notes.' },
        { when: { f: 'after', is: 'now' }, text: 'The Ledger is on the desk. The correction is in the fourth paragraph, in her words. She’s underlined it. You can’t tell if that’s good.' },
        { when: { f: 'mGrant', is: true }, text: '“Channel 9 found the grant letter,” she says. “I told them I’d signed it and I’d do it again, and I’d ask harder questions. I could say that because I’d had two days to think about it.”', else: '“Channel 9 found a letter I signed in 2023,” she says. “For the grant that bought the thing. I’d forgotten. They asked me on the steps.” She looks at you. “It was in your notes, Priya says. It just wasn’t on my page.”' },
        { when: { f: 'mBill', is: true }, text: '“Leadership’s called twice. They want my name on the big bill, because of Harlan. I told them it doesn’t cover Harlan. There was a very long silence.”', else: '“Leadership’s called twice. They want my name on the big AI bill, because of Harlan. They say it would have stopped this. Would it?” You tell her that it wouldn’t have, because it only covers companies that train the largest models. “That would’ve been good to have yesterday,” she says.' },
        { when: { f: 'mOthers', is: true }, text: '“And I called the hospital association,” she says. “They won’t tell me how many had the check turned off. So it isn’t none.”' },
        { when: { f: 'bState', is: true }, text: 'You have the state lawyer’s advice in your notes: get the logs kept, in writing, by everybody, including the vendor.' },
        'The lawyers who draft bills take individual senators last, so anything you start today won’t be a real bill for weeks. And nobody has asked Corvane to keep its logs.',
        '“So. Everybody wants me to do something. What do I do?”',
      ],
      ask: 'What do you recommend?',
      commit: {
        reasons: [
          'Attention is highest this week, and it won’t come back.',
          'She shouldn’t propose a fix before she knows what broke.',
          'The records are the one thing we can lose for good.',
          'Leadership will remember who helped them early.',
        ],
        forecastAsk: 'What’s most likely to happen in the next three weeks?',
        forecasts: ['The state finishes its review', 'New evidence changes who looks responsible', 'The story fades and nothing new comes out', 'Another senator passes a bill'],
      },
      options: [
        { id: 'bill', label: 'Introduce a hospital AI safety bill Monday, while the whole state is watching.', set: { advice: 'bill' }, result: ['“What does it say?” she asks. You tell her it could require a human to approve every change. “They had that. They turned it off.”', 'She lets you start. It goes in the queue as four sentences. It comes back on Tuesday as nine questions, and you can answer two. But there’s a file now, with her name on it.'] },
        { id: 'letter', label: 'Send letters today asking the hospital, Corvane, and Wexmoor to keep their records and logs.', set: { advice: 'letter' }, result: ['She reads the draft twice and changes “demand” to “ask.” “I can’t demand,” she says. “I’m one senator, and I’m not a chair. They’ll know that. You should too.”', 'She signs three. It makes a small story on page six. There are three sets of lawyers now who can’t say nobody asked. There’s still no bill. She doesn’t want one drafted until they answer.'] },
        { id: 'notyet', label: 'Not yet. Name what would change that: the logs, or the state’s first findings. Look again February 1.', set: { advice: 'notyet' }, result: ['She writes FEB 1 on last year’s calendar, crosses it out, and finds this year’s. “I can say ‘not yet’ if I can say what I’m waiting for,” she says. “People will put up with a date.”', 'A senator from the next state introduces a bill on Monday. It has a good name. Rosa sends you the link.'] },
        { id: 'cosponsor', label: 'Put her name on the big AI bill now, while leadership needs her, and ask them to add hospitals later.', set: { advice: 'cosponsor' }, result: ['“Later,” she says, tasting it. Leadership is delighted. They say adding hospitals is “absolutely part of the conversation.”', 'You ask which section. They say they’ll circle back. Her name goes out in a release at nine that night, above a quotation about Harlan that she hasn’t seen.'] },
      ],
    },
    {
      id: 'ticket', day: 'Thursday, January 28', time: '4:35 p.m.', place: 'Your desk, three weeks later', title: 'Please rate your experience',
      docs: ['ticket', 'luis2', 'halden'],
      body: [
        'Doug’s name has finally come off the chair. The Ledger reporter who broke the story emails you a Corvane support ticket from December, and a question: does the Senator want to comment by six?',
        'The hospital turned the check off. The vendor had told it how.',
        { when: { f: 'ostrander', is: 'asked' }, text: 'It’s been in your notes from the coffee bar for three weeks. “Did anyone there suggest it?” “I’d have to check on that.”' },
        { when: { f: 'ostrander', is: 'took' }, text: 'You think about Neil Ostrander’s cup, turning a quarter turn. He’d told you to ask what the hospital switched off. He’d left out one thing.' },
        { when: { f: 'ostrander', is: 'refused' }, text: 'Neil Ostrander told you to ask what the hospital had switched off, and you told him you couldn’t take tips. He’d left out one thing.' },
        { when: { f: 'sure', is: 'hospital' }, text: 'On January 7, the Senator told the whole state it was the hospital, because you’d told her so, forty steps from the microphones: “This is on them.”' },
        { when: { f: 'line', is: 'named' }, text: 'Wexmoor’s lawyer has written, about what the Senator said on Channel 9 on January 4. Rosa has clipped it to the line you gave her.' },
        { when: { f: 'advice', is: 'letter' }, text: 'Under the ticket, the reporter has added a note: Corvane kept its support records “in response to a congressional request.” That was page six.' },
        { when: { f: 'wen', is: 'used' }, text: 'There’s a second question at the bottom of the reporter’s email. Is it correct that the Senator’s analysis was written by a fellow who’s paid by a foundation lobbying on AI?' },
        { when: { f: 'halden', is: 'cleared' }, text: 'On January 5 you wrote that Wexmoor was “not at fault.” Its statement never mentioned Corvane, and you’d turned that silence into an answer.' },
        { when: { f: 'promise', is: 'friday' }, text: 'You’ve called Joanne Amsel every Friday at four, mostly to say there was nothing. Tomorrow there’ll be something. She’ll have thoughts about “please rate your experience.”' },
        { when: { all: [{ f: 'promise', is: 'findout' }, { f: 'bJoanne', is: false }] }, text: 'You told Joanne Amsel you’d find out what happened. You haven’t called since, because you hadn’t.' },
        { when: { all: [{ f: 'promise', is: 'findout' }, { f: 'bJoanne', is: true }] }, text: 'You told Joanne Amsel you’d find out what happened. You haven’t called since January 6, because you hadn’t.' },
        'Priya is in a budget meeting across the street. The Senator is upstairs, for once doing nothing.',
      ],
      ask: 'It’s 4:35. What do you do?',
      options: [
        { id: 'tell', label: 'Take it up to her now, before it’s checked, next to everything she’s said since January 4.', set: { ticket: 'tell' }, result: [
          { when: blamed, text: '“So I was wrong,” she says. You say she’d been told wrong, by you. She looks at you for a moment. “Then we’ll both be right by six.” The statement says that she spoke too soon, and what she knows now. The Ledger runs it whole.' },
          { when: { all: [{ not: blamed }, { not: { f: 'after', is: 'none' } }] }, text: 'She reads it, and reads what she’s said since January 4, which you’ve put side by side. She stops at January 7. “Well, I’ve already had to take that one back,” she says. Then: “Nobody was lying, were they? They each told us the true part.”' },
          { when: { all: [{ not: blamed }, { f: 'after', is: 'none' }] }, text: 'She reads it, and reads what she’s said since January 4, which you’ve put side by side. “I don’t have to take anything back,” she says, a little surprised. Then: “Nobody was lying, were they? They each told us the true part.”' },
        ] },
        { id: 'comms', label: 'Give it to Rosa now. Statements are her job, and she can have one ready before six.', set: { ticket: 'comms' }, result: [
          { when: blamed, text: 'Rosa writes a good one. It says the Senator “has always believed all parties share responsibility.” She hasn’t always said so, and the reporter has the tape. The Senator reads her own statement in the paper.', else: 'Rosa writes a good one, and it’s accurate. The Senator reads it in the paper. “It’s fine,” she tells Rosa. “I’d have liked to have met it first.”' },
        ] },
        { id: 'hold', label: 'Check that the ticket’s real before you tell anyone, even if that means missing the reporter’s deadline.', set: { ticket: 'hold' }, result: ['It’s real. You confirm it at 6:40. The story went up at 6:05, and it says that the Senator’s office did not respond.', 'You could have told her at 4:36 that you had it and hadn’t confirmed it.'] },
      ],
    },
  ],
  endings: [
    {
      id: 'stopped', title: 'She stops asking', when: { any: [{ f: 'after', is: 'never' }, { all: [{ f: 'after', is: 'later' }, { not: { f: 'ticket', is: 'tell' } }] }] },
      text: [{ when: { all: [{ f: 'after', is: 'never' }, { f: 'ticket', is: 'tell' }] }, text: 'You took her the ticket the minute you had it, and she thanked you. She also remembered the seventh.' }, 'Nothing happens to you. That’s the first sign.', 'In February there’s a meeting about the hospital, and you see it on Marcus’s calendar afterward. Priya’s still kind. The Senator still says good morning. She’s asked Luis to call her directly from now on.', 'You kept your job. You’re very well informed, and nobody’s asking.'],
    },
    {
      id: 'mended', title: 'Mended, with the seam showing', when: { any: [{ f: 'after', is: 'now' }, { f: 'after', is: 'later' }, { all: [blamed, { f: 'ticket', is: 'tell' }] }] },
      text: [{ when: { f: 'after', is: 'later' }, text: 'You let her get something wrong where people could see it, and she heard it from Priya. The next time, you went up and told her yourself.', else: 'You got something wrong where people could see it, and you were the one who told her.' }, { when: { f: 'after', is: 'now' }, text: 'She brings it up once, in February, in front of the whole staff. “When you’ve got something I won’t like,” she says, “do it the way it was done on the seventh.” She doesn’t say who. Everyone knows who.', else: 'She brings it up once, in February, in front of the whole staff. “When you’ve got something I won’t like,” she says, “do it the way it was done on the twenty-eighth.” She doesn’t say who. Everyone knows who.' }, 'It’ll be a while before she stops asking “how sure?” twice.'],
    },
    {
      id: 'trusted', title: 'Walk with me', when: { all: [{ f: 'sure', is: 'bounded' }, { f: 'ticket', is: 'tell' }, { not: blamed }] },
      text: [{ when: { f: 'advice', is: 'letter' }, text: 'On the first of February the Senator asks what the letters got you, what you still don’t know, and what it would take. She writes down all three.', else: 'On February 1 the Senator opens this year’s calendar and asks what you know, what you don’t, and what it would take. She writes down all three.' }, { when: { any: [{ f: 'advice', is: 'letter' }, { f: 'advice', is: 'notyet' }] }, text: 'Somebody else got a clip out of Harlan. Your senator didn’t, and she hasn’t brought it up.' }, 'Nobody outside the building could tell you what you did this month. Joanne Amsel still doesn’t know why her mother died, and neither do you.', 'But when the Senator comes off the floor now, she looks for you before she looks for the cameras.'],
    },
    {
      id: 'useful', title: 'Useful, so far', when: { all: [] },
      text: ['The Senator’s still making up her mind about you.', { when: blamed, text: 'She said something in public that was firmer than anything you knew. It’s in the clip file for good, and someone will read it back to her in June.', else: 'She hasn’t had to take back a word.' },
        { when: { f: 'ticket', is: 'hold' }, text: 'You had the support ticket at 4:36 that day, and the Ledger’s story was up before you told her. She remembers that.' },
        { when: { f: 'ticket', is: 'comms' }, text: 'Her office’s statement on the support ticket went out before she’d seen it. She remembers that.' },
        { when: { all: [{ f: 'ticket', is: 'tell' }, { f: 'sure', is: 'skip' }] }, text: 'On January 7 you asked her to skip the questions before you told her why, and the headline was that she left. She remembers that.' },
        'She listens when you talk. Then she calls Luis, just to hear it twice.', { when: { f: 'bExport', is: true }, text: 'The defense advisor, who owes you, says that’s normal. She says it took her two years.' }],
    },
  ],
}
