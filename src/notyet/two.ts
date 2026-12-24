import type { Cond, Ending, Scene } from '../engine.ts'
import type { Fact } from './story.ts'

export const start2 = {
  spec: 'none',
  cover: 'none',
  home: 'none',
  late: false,
  nurse: 'none',
  cCarraway: false, cTate: false, cAddis: false, cAgency: false, cJoanne: false, cFarm: false, cMoney: false,
  conf: 'none',
  soft: 'none',
  tate: 'none',
  keep: 'none',
  ruth: 'none',
  said: 'none',
}
export type Fact2 = Fact | keyof typeof start2
type C = Cond<Fact2>

const sidelined: C = { any: [{ f: 'after', is: 'never' }, { all: [{ f: 'after', is: 'later' }, { not: { f: 'ticket', is: 'tell' } }] }] }
const kept: C = { f: 'advice', is: 'letter' }

export const scenes2: Scene<Fact2>[] = [
  {
    id: 'want', day: 'Tuesday, February 2', time: '9:10 a.m.', place: 'The Senator’s office', title: 'How hard is that?',
    docs: ['priya2', 'model'],
    body: [
      { when: sidelined, text: 'It’s Priya who brings you the note, in pencil on the back of a Rotary Club program. The Senator gave it to her, to give to you. You used to get those yourself.', else: 'The Senator has written it on the back of a Rotary Club program, in pencil, and she hands it to you as though it’s finished.' },
      '“When one of these systems hurts somebody, or nearly does, someone should have to say so. And they should have to keep the records. That’s all I want. How hard is that?”',
      { when: { f: 'advice', is: 'bill' }, text: 'The bill you started in January came back from the drafting lawyers with nine questions, and you could answer two. This is the first time anyone’s said what it’s for.' },
      { when: { f: 'advice', is: 'letter' }, text: 'You asked the hospital, Corvane and Wexmoor to keep their records, and they did. The Senator’s noticed. But nobody started a draft in January, so this is day one.' },
      { when: { f: 'advice', is: 'notyet' }, text: 'It’s the day after the date the Senator wrote down. She said she’d look again on February 1, and she did, and this is what she saw.' },
      { when: { f: 'advice', is: 'cosponsor' }, text: 'The Senator’s name has been on the big AI bill for three weeks. Nobody’s circled back about hospitals. So she wants her own.' },
      { when: sidelined, text: '“Can I have it by Friday?” the Senator asks, when you go in.', else: '“Can I have it by Friday?” she asks.' },
      'It won’t be Friday. Nearly every bill gets drafted by the Senate’s own lawyers, and you’re at the back of their line. What you send them decides how many times you go back to it.',
    ],
    ask: 'What do you send the drafting lawyers?',
    options: [
      { id: 'line', label: 'Her sentence, word for word. They’re the experts at this, and it’s safer than you guessing at what she hasn’t told you.', set: { spec: 'line' }, result: ['It goes over at 9:30, and you feel efficient all day.', 'It comes back the following Wednesday as a page of questions. They’re all good questions. You’ve waited eight days to be asked them.'] },
      { id: 'draft', label: 'The Safe Systems Fund’s model bill. It’s 31 pages, already formatted, and it gives the lawyers something real to mark up.', set: { spec: 'draft' }, result: ['It’s a relief to send something that looks like a bill.', { when: { f: 'wen', is: 'used' }, text: 'You read page 31 that night. The Fund pays for Wen’s fellowship. That reporter’s question from January is still in your inbox.' }, { when: { f: 'wen', is: 'ethics' }, text: 'You read page 31 that night, the bit about fellowships. It’s the foundation you called the Ethics Committee about.' }, { when: { f: 'wen', is: 'learned' }, text: 'You read page 31 that night, the bit about fellowships. It’s the foundation that pays Wen. You still haven’t asked anybody about that.' }, { when: { f: 'wen', is: 'none' }, text: 'You read page 31 that night, the bit about fellowships. It’s the foundation that pays Wen.' }, 'You also find out what you’ve asked for: a bill that covers only the biggest labs, lets anyone sue anyone, and costs two billion dollars.'] },
      { id: 'page', label: 'Nothing today. Spend tomorrow writing one page: what has to happen, by when, and what’s still open.', set: { spec: 'page' }, result: ['It takes a day and it’s harder than it looks. You find four things you’d assumed were settled. You take two of them to Priya. The other two go under a heading that says NOT DECIDED.', 'Margaret Dunn, the lawyer who gets it, calls you herself. “You’d be surprised how rarely I see that heading,” she says.'] },
    ],
  },
  {
    id: 'cover', day: 'Wednesday, February 10', time: '11:00 a.m.', place: 'On the phone with Legislative Counsel', title: 'Who has to say so?',
    docs: ['nine', 'model'],
    body: [
      { when: { f: 'spec', is: 'page' }, text: '“You’ve put ‘who reports’ under NOT DECIDED,” says Margaret Dunn. “That’s the one I need first.”' },
      { when: { f: 'spec', is: 'draft' }, text: '“Your model bill says ‘any developer of a frontier model,’” Margaret Dunn reads. “Is that who you mean?”' },
      { when: { f: 'spec', is: 'line' }, text: '“‘Someone should have to say so,’” Margaret Dunn reads. “Who’s someone?”' },
      'She’s been drafting bills for twenty-six years. She never tells you what to do. She asks a question, waits, and lets you hear yourself.',
      { when: { f: 'mBill', is: true }, text: 'In January you told the Senator that the big AI bill wouldn’t have reached Harlan, because it only covered the biggest labs.', else: 'In January the Senator asked you if the big AI bill would have reached Harlan, and you had to tell her no, too late to be useful.' },
      'Tamarack ran the system. Corvane sold it. Wexmoor built the model underneath. “I can write any of them in,” says Dunn. “Whoever I leave out is out.”',
    ],
    ask: 'Who has the duty to report?',
    commit: {
      reasons: [
        'The duty should sit with whoever sees the harm first.',
        'The company selling it is the one that can fix it everywhere.',
        'If only one of them has to talk, each will point at the other.',
        'The most powerful companies should carry the most responsibility.',
      ],
      forecastAsk: 'What will be hardest about this bill?',
      forecasts: ['Getting the wording right', 'Finding someone in the majority to carry it', 'The hospitals fighting it', 'Keeping the Senator interested'],
    },
    options: [
      { id: 'hospital', label: 'Hospitals. They’re licensed, regulators know where to find them, and they’re the first to know when a patient’s been harmed.', set: { cover: 'hospital' }, result: ['“So Corvane has no duty,” says Dunn. She isn’t arguing. She’s typing.', 'You think of nineteen other hospitals using the same product. Each will know about its own bad weekend, and nobody will have to tell the other eighteen.'] },
      { id: 'both', label: 'Anyone who uses the system on patients, and anyone who sells it to them.', set: { cover: 'both' }, result: ['“Both,” says Dunn. “Then you’ll want to say what each one reports, or they’ll each report that the other one did it.” You can hear her smiling, slightly, for the first time.', 'It makes the bill longer. It also gives two industries a reason to send lobbyists.'] },
      { id: 'vendor', label: 'The companies that sell these systems. They can fix a problem everywhere at once, and a small hospital can’t see inside the software.', set: { cover: 'vendor' }, result: ['“And if the hospital turns off a safety step?” asks Dunn. “Who tells the vendor?”', 'It’s a fair question. Corvane’s defense would be that it didn’t know, and your bill wouldn’t give anyone a duty to tell it.'] },
      { id: 'labs', label: 'The AI labs that train the biggest models. Everything else is built on top of what they make, so start at the source.', set: { cover: 'labs' }, result: ['“That’s the definition in the Tate bill,” says Dunn, “near enough.” She reads it out. Wexmoor’s in. Corvane’s out. Tamarack’s out.', 'You’ve written a bill about Harlan that doesn’t reach Harlan. It’s an easy mistake. The definition’s right there, and everyone uses it.'] },
    ],
  },
  {
    id: 'home', day: 'Wednesday, February 10', time: '11:25 a.m.', place: 'Still on the phone', title: 'Or what?',
    docs: ['nine', 'priya2'],
    body: [
      '“Last one,” says Dunn. “They have to report it, or what?”',
      'You’d thought of this as the boring question. It’s the one that decides who’ll ever read the bill.',
      '“Some people put it on Medicare payments,” she says. “That gets everyone’s attention, and it goes to the Finance Committee.”',
      '“Some make it a public health duty, with a fine. That goes to Health.”',
      '“Some give it to the Federal Trade Commission, and that goes to Commerce. But the FTC mostly can’t touch a nonprofit, and your hospital’s a nonprofit.”',
      '“And some let people sue. If suing is most of the bill, it goes to Judiciary.”',
      'She waits. “I’m not telling you which.”',
    ],
    ask: 'What happens if they don’t report?',
    options: [
      { id: 'finance', label: 'They lose Medicare money. Nearly every hospital depends on it, so nobody could treat the rule as optional.', set: { home: 'finance' }, result: ['It’s a serious penalty. It’s so serious that you wonder about a forty-bed hospital losing its Medicare money over a late form.', { when: { f: 'cover', is: 'labs' }, text: '“And your draft only covers the big labs,” says Dunn. “Wexmoor doesn’t take Medicare.” She waits.' }, { when: { f: 'cover', is: 'vendor' }, text: '“And your draft only covers the companies that sell these systems,” says Dunn. “Corvane doesn’t take Medicare.” She waits.' }, 'It also sends the bill to Finance, which has taxes, trade and all of Medicare to think about, and has never heard of you.'] },
      { id: 'health', label: 'A public health duty, reported to the health department in Washington, with a fine.', set: { home: 'health' }, result: ['“It’s not very frightening,” Dunn says. It isn’t. A big hospital could pay it out of the coffee budget.', 'But the Health Committee knows what a nurse is. It has people who’ve run hospitals. If there’s a room in the Senate where this makes sense to someone, it’s that one.'] },
      { id: 'commerce', label: 'The Federal Trade Commission goes after them. It has investigators, and it already deals with software companies.', set: { home: 'commerce' }, result: [{ when: { f: 'cover', is: 'both' }, text: 'Corvane would be scared of it. Tamarack’s lawyers would send a two-line letter explaining that they’re a nonprofit.' }, { when: { f: 'cover', is: 'hospital' }, text: 'Your draft only covers hospitals. Tamarack’s lawyers would send a two-line letter explaining that they’re a nonprofit.' }, { when: { f: 'cover', is: 'vendor' }, text: 'Corvane would be scared of it. Your draft doesn’t ask anything of Tamarack.' }, { when: { f: 'cover', is: 'labs' }, text: 'Wexmoor would be scared of it. Your draft doesn’t ask anything of Corvane or Tamarack.' }, 'And it’ll go to Commerce, where Senator Tate already has an AI bill and doesn’t need another.'] },
      { id: 'judiciary', label: 'Patients and families can sue, so it doesn’t depend on some agency.', set: { home: 'judiciary' }, result: ['You think about Joanne Amsel, and whether she’d want that. You haven’t asked.', 'It also ends most conversations with the other party, and it sends you to Judiciary.'] },
    ],
  },
  {
    id: 'nurse', day: 'Wednesday, February 17', time: '7:15 p.m.', place: 'The Harlan fire hall', title: 'What “overrode” meant',
    docs: ['logs'],
    body: [
      'It’s a recess week, so you’re in the state, eating a casserole made by someone named Barb. Luis has filled the hall: 90 people, one microphone.',
      { when: kept, text: 'The state has the system’s records, all of them, because the Senator had asked in writing for them to be kept. For three days in January, Larkspur warned the hospital that its bed counts were out of date. It sent forty warnings to the email address of someone who’d left.', else: 'The state has some of the system’s records. Not all. Corvane’s servers clear out old files every thirty days, and nobody had asked it not to. What’s left shows eleven warnings, sent to the email address of someone who’d left. There were more. Nobody will ever know how many.' },
      'Afterward a woman in a hospital fleece waits until the others have gone. Her name’s Teresa Boyle. She’s the nurse.',
      { when: { f: 'mNurse', is: true }, text: 'In January you told the Senator that she hadn’t explained “overrode.”' },
      '“I said it overrode us,” she says. “What I meant was, I pressed Deny. On the screen. I pressed it, and it moved her down anyway, because they’d turned off the bit where it listens. Nobody’d told us. The button was still there.”',
      '“I pressed it twice,” she says.',
    ],
    ask: 'What does that change about the bill?',
    options: [
      { id: 'owner', label: 'Add two more duties: a named person gets the warnings, and staff are told when a safety step is turned off.', set: { nurse: 'owner' }, result: ['You write it on the back of the casserole sign-up sheet. A person with a name. And tell the staff.', 'Teresa reads it. “That’s it,” she says. “That’s all it would’ve took.” Neither of you knows that. But it’s the first line of this bill that came from somebody who was in the room.'] },
      { id: 'ban', label: 'Make it illegal to turn off human approval on a system like this. With that step on, her Deny would have counted.', set: { nurse: 'ban' }, result: ['Teresa frowns. “On a normal night I press Approve three hundred times,” she says. “I don’t read them. Nobody does.”', 'You’d thought it was the obvious fix. She’s telling you the step was half broken when it was on.'] },
      { id: 'story', label: 'Nothing in the text. But she should tell this to the Senator on camera.', set: { nurse: 'story' }, result: ['“On camera,” says Teresa. She looks at the door. “I’ve still got a job there.”', 'She’d just told you how the thing broke, and you’d heard an anecdote. Luis drives you to the airport without the radio on.'] },
    ],
  },
  {
    id: 'blocks2', day: 'Tuesday, February 23', time: '8:20 a.m.', place: 'Your desk', title: 'Who’s going to want this?',
    docs: ['week2', 'priya2', 'addis'],
    body: [
      '“Who’s with us?” That’s the Senator’s first question about any bill. She asks it before she asks what it does.',
      'So far: nobody.',
      { when: { f: 'advice', is: 'bill' }, text: 'You do have something to show them. The drafting lawyers have had your four sentences since January, so Margaret Dunn got a head start, and she’s sent two finished pages. Most offices come with an idea.' },
      { when: { f: 'bExport', is: true }, text: 'The defense advisor stops by. She owes you for January. “You want Carraway,” she says. “Health Committee, majority, hospitals are all he talks about. I used to work with his aide. I’ll tell him you’re normal.”' },
      { when: { f: 'line', is: 'named' }, text: 'You tried Wexmoor AI last week, for help with a definition. They were very polite. They mentioned Channel 9.' },
      'You’ve got four slots.',
    ],
    ask: 'Which four?',
    pick: 4,
    options: [
      { id: 'carraway', label: 'Sen. Carraway’s office. He’s in the majority, he’s on Health, and he has eleven rural hospitals.', set: { cCarraway: true }, result: ['You ask his aide, Jonah Reyes, what his boss needs. He stops and thinks. “Something he can say in a diner,” he says. “And no money.”'] },
      { id: 'tate', label: 'Sen. Tate’s office, which has the big AI bill in Commerce.', set: { cTate: true }, result: ['“So that’s a health thing,” says the aide. You say it’s an AI thing that happened in a hospital. “Right,” she says, and writes down “health.”'] },
      { id: 'addis', label: 'Glenn Addis at the hospital association, before he hears about it from somebody else.', set: { cAddis: true }, result: ['He’s surprised to be asked. “Usually I find out from the press release.” He’s worried that nurses will be too scared to report.'] },
      { id: 'agency', label: 'The people at the health department in Washington who’d have to read the reports.', set: { cAgency: true }, result: ['“If you say ‘any error,’ you’ll get a hundred thousand reports a year,” one says. “We’ve got four people.” You change it to “serious harm, or a near miss that could have caused it.” They ask you not to say they support the bill.'] },
      { id: 'joanne', label: 'Joanne Amsel. Tell her there’s going to be a bill before she reads about it.', set: { cJoanne: true }, result: [
        { when: { f: 'promise', is: 'friday' }, text: 'She asks if it’ll find out what happened to her mother. No, you say. It’s for the next one. “I teach the next ones,” she says.', else: 'She asks if it’ll find out what happened to her mother. No, you say. It’s for the next one. “Then don’t tell people it’s about her,” she says, after a while.' },
      ] },
      { id: 'farm', label: 'The Harlan farm loan office. It closes Friday unless somebody writes a letter.', set: { cFarm: true }, result: ['You write four. On Thursday it gets six more months, and a man in Harlan names a calf after the Senator. She mentions it in every speech until June.'] },
      { id: 'money', label: 'The funding request. If you want anyone to run this, Priya needs a number by Friday.', set: { cMoney: true }, result: ['A law can say “$12 million” and get nothing. Someone has to ask the spending committee for it, by name, every year. You fill in the form. Most people forget it exists.'] },
    ],
  },
  {
    id: 'secret', day: 'Tuesday, March 2', time: '2:00 p.m.', place: 'A conference room with a broken clock', title: 'Who gets to read them?', when: { f: 'cAddis', is: true }, docs: ['addis'],
    body: [
      { when: { any: [{ f: 'cover', is: 'vendor' }, { f: 'cover', is: 'labs' }] }, text: '“You want the companies to report near misses,” says Glenn Addis. “They’ll only hear about them from our nurses. The day one of those turns up in a lawsuit, the nurses will stop.”', else: '“You want nurses to report near misses,” says Glenn Addis. “So do I. The day one of those turns up in a lawsuit, they’ll stop.”' },
      'He ran a hospital for nineteen years, and his tie has little ambulances on it.',
      { when: { f: 'family', is: 'first' }, text: 'Joanne Amsel learned about the software from a newspaper. If every report’s secret, the next family won’t even get that.' },
      { when: { f: 'family', is: 'late' }, text: 'Joanne Amsel learned about the software from two reporters. If every report’s secret, the next family won’t even get that.' },
      { when: { f: 'family', is: 'missed' }, text: 'Joanne Amsel learned about the software from the television. If every report’s secret, the next family won’t even get that.' },
      '“If it’s confidential, I can bring you forty hospitals,” says Addis. “If it’s public, I’ll have to bring them to the other side. And leaving the name off won’t fix it. In a small hospital, there’s one nurse on that desk at night. Everybody knows who it was.”',
    ],
    ask: 'What do you tell him you’ll recommend?',
    options: [
      { id: 'secret', label: 'Keep the reports confidential. Nurses have to feel safe to report, and forty hospitals could carry this bill.', set: { conf: 'secret' }, result: ['He shakes your hand with both of his. He’ll have a letter of support for you by Friday.', 'You’re on the subway before it lands. What happened at the next Harlan will be in a drawer in Washington. The people there can read it. They can’t show it to the family.'] },
      { id: 'split', label: 'Publish which product failed, how, and how many times. Only the nurse’s name and the report itself stay private.', set: { conf: 'split' }, result: ['He doesn’t like “which product.” He does like “the nurse’s name.” You go around it three times.', '“I won’t support it,” he says finally. “But I won’t fight it.” You’ve been here long enough to know that’s a good day. But he’s told you that some reports won’t get written, and you didn’t have an answer.'] },
      { id: 'public', label: 'Make them public. The next family shouldn’t have to learn it secondhand, and other hospitals need the warning.', set: { conf: 'public' }, result: ['“I understand,” says Addis, and he does, and he’s sorry. By the end of the week there’s a letter opposing the bill, and forty hospitals have signed it.'] },
    ],
  },
  {
    id: 'inbox', day: 'Wednesday, March 3', time: '4:40 p.m.', place: 'Your desk', title: 'The wrong inbox', when: { not: { f: 'home', is: 'health' } }, docs: ['nine', 'priya2'],
    body: [
      'The draft’s back from Margaret Dunn. It’s fourteen pages, it’s clean, and it says exactly what you told her to say.',
      { when: { f: 'cCarraway', is: true }, text: 'You show it to Jonah Reyes, from Senator Carraway’s office, by a vending machine.', else: 'Someone stops you by a vending machine. He’s Jonah Reyes, he works for Senator Carraway in the majority, and he’s heard you’ve got a hospital bill. You give him a copy.' },
      'He reads the last page first, which is a habit worth stealing.',
      { when: { f: 'home', is: 'finance' }, text: '“This is Medicare,” he says. “This goes to Finance. We’re Health.”' },
      { when: { f: 'home', is: 'commerce' }, text: '“This is the FTC,” he says. “This goes to Commerce. We’re Health.”' },
      { when: { f: 'home', is: 'judiciary' }, text: '“This is mostly about who can sue,” he says. “This goes to Judiciary. We’re Health.”' },
      '“He can’t do anything with it over there,” says Jonah. “He’d just be a guy with an opinion.”',
    ],
    ask: 'What do you do?',
    options: [
      { id: 'redo', label: 'Send it back to be redrafted as a public health duty with a small fine.', set: { home: 'health', late: true }, result: ['“Of course,” says Margaret Dunn. She doesn’t sigh. You hear her not sighing.', 'The new penalty’s about a tenth as scary. But somebody might actually hold a hearing on it.'] },
      { id: 'leave', label: 'Leave it, even if that costs us Carraway. The penalty is what makes anyone comply.', set: { home: 'elsewhere' }, result: ['“Respect,” says Jonah, and he means it, and he buys you a bag of pretzels. You notice he’s stopped taking notes.'] },
      { id: 'split', label: 'Break it into two bills, one for each committee, so that you can keep the penalty and still give Carraway something.', set: { home: 'elsewhere', late: true }, result: ['It’s tidy on paper. The duty to report is in one bill, and what happens if you don’t is in the other.', 'It takes Dunn two weeks. Then Priya holds one in each hand. “Which one do I tell her she’s for?”'] },
    ],
  },
  {
    id: 'soft', day: 'Thursday, March 4', time: '5:30 p.m.', place: 'Your desk', title: 'Very interested',
    docs: ['jonah'],
    body: [
      { when: { all: [{ f: 'cCarraway', is: true }, { f: 'home', is: 'elsewhere' }, { f: 'late', is: false }] }, text: 'Yesterday Jonah stopped taking notes. Today his text arrives with two exclamation points and a hospital emoji. He showed his boss anyway.' },
      { when: { all: [{ f: 'cCarraway', is: true }, { not: { all: [{ f: 'home', is: 'elsewhere' }, { f: 'late', is: false }] } }] }, text: 'Jonah’s text arrives with two exclamation points and a hospital emoji.' },
      { when: { f: 'cCarraway', is: false }, text: 'You never went looking for Senator Carraway. He’s in the majority, he’s on the Health Committee, and hospitals are all he talks about. His aide, Jonah, had to find you, and now he’s sent a text.' },
      'Rosa’s been waiting for this. “Carraway’s in? That’s huge. That’s the headline. ‘Calloway, Carraway team up after Harlan.’ It practically rhymes. I’ve got the Ledger holding a spot for tomorrow.”',
      'You read the text again. His boss is very interested, and hasn’t focused on the paper yet.',
      'Most of Harlan doesn’t know there’s a bill at all. Luis gets asked at church what the Senator’s doing about it. The Ledger’s the paper they read there.',
    ],
    ask: 'What do you tell Rosa?',
    options: [
      { id: 'list', label: 'Go ahead. His own aide put it in writing.', set: { soft: 'list' }, result: ['It’s a lovely story. It has a photo of each of them.', 'Senator Carraway reads it at breakfast, and learns what he’s in favor of. Jonah calls you from a stairwell. He isn’t angry. He’s 26, and he sounds like he’s working out if he still has a job. “I said INTERESTED,” he says.'] },
      { id: 'ask', label: 'Let the spot go. I want a yes from Carraway himself, and that could take a while.', set: { soft: 'ask' }, result: ['Rosa puts her forehead on the partition. “We could’ve run it with just hers,” she says. “You didn’t need his yes for that.” The Ledger gives the spot to a pig.', 'You write to Jonah: “What would he need, to be a yes?” He goes quiet for five days. When he comes back, he’s got a page of terms, which means that someone senior has read the bill.'] },
      { id: 'alone', label: 'Run it with just the Senator’s name. He can join once he’s read it.', set: { soft: 'alone' }, result: ['The Senator reads it over and changes one word. The Ledger runs it on page three. “Calloway to offer hospital AI bill.” It’s accurate. By Sunday, four people have stopped Luis in the church parking lot to talk about it.', 'Jonah reads it. “He kind of wanted to be there at the start,” he says. Senators whose names are on a bill from the first day are called original cosponsors, and some care about it a great deal. It hasn’t been filed, so he still can be. You ask what he’d need, and it takes Jonah a week to find out.'] },
    ],
  },
  {
    id: 'study', day: 'Tuesday, March 16', time: '3:00 p.m.', place: 'A hallway outside Commerce', title: 'Section 22',
    docs: ['tate', 'model'],
    body: [
      { when: { f: 'advice', is: 'cosponsor' }, text: 'Leadership has finally circled back. It’s taken ten weeks. Senator Tate’s aide has a page for you, and she’s pleased with it.', else: 'Senator Tate’s aide finds you in the hall. Their big AI bill gets its committee vote on Thursday, and they’d like a few more names from your side.' },
      { when: { f: 'cTate', is: true }, text: '“You’re the health thing,” she says. “We put in a section for you.”', else: '“We put in a section for you,” she says. “On hospitals.”' },
      'It’s a study. Two years from now, somebody will have to write a report on AI in rural hospitals. It doesn’t require anybody to do anything if it happens again. But that bill’s moving, and yours hasn’t been filed.',
      '“She could say she got Harlan into the biggest AI bill in the country,” says the aide. It’s true.',
      'You remember Priya’s rule from your first week. Anything with the Senator’s name on it goes to her, every time.',
    ],
    ask: 'What do you say?',
    options: [
      { id: 'take', label: 'Take it to the Senator and recommend yes. It’s only a study, but that bill is moving.', set: { tate: 'take' }, result: ['It’s done in a day. Rosa has her headline. The Senator reads section 22 twice.', { when: { f: 'advice', is: 'cosponsor' }, text: '“I signed in January for this?” she says. “It’s a study. I’ve asked for studies before. Do you know where they go?”', else: '“It’s a study,” she says. Yes. “I’ve asked for studies before. Do you know where they go?” She thinks about it, and signs on. “It’s a foot in the door,” she says. “Thanks for asking me.”' }, 'On Thursday the bill clears its committee, with Harlan in it. When you bring up the hospital bill on Friday, two different offices say to you, kindly, “Didn’t you get that already?”'] },
      { id: 'words', label: 'Turn down the study yourself, and ask them to add “or deployer” to their definitions instead.', set: { tate: 'words' }, result: ['She looks at the two words for a while. She’s good. She sees it. “That would cover, like, everyone,” she says. It would cover whoever puts the thing to work. That’s the idea.', 'She takes it back to her boss. The answer’s no, but it’s a no with a phone call, from a person with a title. They now know there’s a hole in their bill, and that you know where.', 'That night Senator Tate thanks your boss, in an elevator, for considering section 22. “Considering what?” the Senator asks you. You explain. “That was mine to turn down,” she says.'] },
      { id: 'pass', label: 'Take it to the Senator and recommend no. A study would let people feel that this is finished.', set: { tate: 'pass' }, result: ['“You want me to turn down a free section?” the Senator asks. You explain. “Fine,” she says.', '“Okay,” says Senator Tate’s aide, puzzled, when you tell her. People don’t usually turn down a section. On Thursday the bill clears its committee without Harlan in it. If yours stalls, there’s nothing else.'] },
    ],
  },
  {
    id: 'price', day: 'Tuesday, April 6', time: '10:30 a.m.', place: 'The Senator’s office', title: 'Pick one to keep',
    docs: ['terms', 'jonah'],
    body: [
      { when: { f: 'soft', is: 'list' }, text: 'It’s taken a month to get back in the room. Senator Carraway accepted an apology, eventually, from Senator Calloway, in person. She didn’t enjoy making it. She’s told you so once.', else: 'Senator Carraway has read the bill. All of it, Jonah says, on a plane, with a pen.' },
      { when: { f: 'soft', is: 'alone' }, text: 'He’d wanted to be there at the start. Now he’d like to be first. But the Ledger’s page three is pinned up behind the Senator’s desk, with only her name on it.' },
      { when: { f: 'soft', is: 'ask' }, text: '“Does anybody at home know we started this?” the Senator asks. You think about the Ledger’s spot in March. It went to a pig.' },
      'You put his page on her desk. He wants to be the lead sponsor. He wants to name it. He wants no money in it. She can keep one of the three.',
      { when: { f: 'cover', is: 'labs' }, text: 'He’s written a question in the margin of page one, too. “This only covers the giant labs? What’s that got to do with my hospitals?” You’ve fixed it since. It cost you another trip to the back of the line.' },
      { when: { all: [{ f: 'home', is: 'elsewhere' }, { f: 'late', is: true }] }, text: 'One thing on the page doesn’t work. He can get a hearing if the bill goes to Health, and only half of it is going to Health. “He’s hoping somebody fixes that,” Jonah told you. The somebody was you, in March.' },
      { when: { all: [{ f: 'home', is: 'elsewhere' }, { f: 'late', is: false }] }, text: 'One thing on the page doesn’t work. He can get a hearing if the bill goes to Health, and it isn’t going to Health. “He’s hoping somebody fixes that,” Jonah told you. The somebody was you, in March.' },
      { when: { any: [{ f: 'conf', is: 'public' }, { f: 'cAddis', is: false }] }, text: 'There’s a letter clipped to the back, from the hospital association, opposing the bill. Eleven of the names on it are from his state. He’s circled them.' },
      { when: { f: 'conf', is: 'secret' }, text: 'There’s a letter clipped to the back, from the hospital association, supporting the bill. Eleven of the names on it are from his state. He’s circled them.' },
      { when: { f: 'conf', is: 'split' }, text: 'Jonah’s added a question about his state’s eleven rural hospitals: “Are they for this?” They haven’t said. The hospital association isn’t fighting the bill, and it isn’t helping.' },
      { when: { f: 'late', is: true }, text: 'It’s April, and it was meant to be March. The redraft ate two weeks, and the recess ate two more.' },
      { when: { f: 'cMoney', is: true }, text: '“The money’s the only bit that hires anybody,” Priya says. She’s got your form in her folder. It’s for twelve million dollars.', else: '“How much is in it?” Priya asks. You look. You never filed a funding request, and Priya’s cutoff was in February. The committee itself might still take one. You could still put a number in the bill. But nobody’s asked the spending committee for it.' },
      '“It was my constituent,” says the Senator. She’s just saying it, to see how it sounds. “What do you think?”',
    ],
    ask: 'What do you recommend she keep?',
    commit: {
      reasons: [
        'What matters is that it becomes law, whoever’s name is on it.',
        'She earned this, and people in Harlan should know who did it.',
        'A duty with nobody to enforce it isn’t a duty.',
        'If we give this much away now, we’ll be giving things away for two years.',
      ],
      forecastAsk: 'Where will this bill be at the end of April?',
      forecasts: ['Scheduled for a hearing', 'Introduced, and waiting', 'Folded into someone else’s bill', 'Dead'],
    },
    options: [
      { id: 'money', label: 'The money. He gets the lead and the name, and people in Harlan may never hear whose idea it was.', set: { keep: 'money' }, result: ['She doesn’t say anything for a bit. She looks at the Rotary program, which you’ve kept in the file. “So it’s his bill,” she says, “with my idea in it, and my number.”', '“Yes,” you say. She laughs, not very much. “Well. Call the boy.”', { when: { f: 'cMoney', is: true }, text: 'Carraway swallows the number, because there’s already a request in for it, and he can say that he didn’t add a cent.', else: 'Carraway lets the number stay in the bill. He knows it’s only permission to spend, and that nobody’s asked for it. You know it, too, now.' }] },
      { id: 'lead', label: 'The lead. It’s her constituent, and nobody will care about it more than she does. He gets the name, and there’s no money.', set: { keep: 'lead' }, result: ['“Good,” she says quickly. You’ve told her what she wanted to hear, and you both know it.', 'Carraway’s gracious. He signs on second. Jonah’s honest with you about it, by the vending machine. “He’ll vote for it,” he says. “He’s just not going to bug the chair about it. It isn’t his.”'] },
      { id: 'name', label: 'The name. “Harlan” is what people will remember when it comes to a vote. He gets the lead, and there’s no money.', set: { keep: 'name' }, result: ['The Harlan Act. She says it out loud. Carraway’s fine with it. He’s never been to Harlan, but it sounds like a place where something happened.', { when: { f: 'cAgency', is: true }, text: 'It has a name people will remember. It has the same four people to open the reports.', else: 'It has a name people will remember. It doesn’t have anybody to open the reports.' }] },
      { id: 'walk', label: 'All three. Thank him, and file it on her own terms. If we give this much away now, everyone will expect it.', set: { keep: 'walk' }, result: ['She’ll file it on Monday, by herself. It’s everything she wanted, in the words she wanted.'] },
    ],
  },
  {
    id: 'ruth', day: 'Thursday, April 8', time: '4:15 p.m.', place: 'Rosa’s desk', title: 'Ruth’s Law',
    body: [
      'Rosa turns her screen around. She’s made a mock-up. There’s a photograph of Ruth Amsel outside the post office, squinting, holding someone’s parcel. Across the top it says RUTH’S LAW.',
      '“That’s how people will talk about it, whatever it’s called,” Rosa says. “And the daughter standing next to the Senator when we announce it on Monday. I’m not being cynical. It works because it’s true.”',
      { when: { f: 'promise', is: 'findout' }, text: 'You told Joanne Amsel in January that you’d find out what happened to her mother. You haven’t.' },
      { when: { f: 'promise', is: 'referred' }, text: 'In January you gave Joanne Amsel two phone numbers she already had.' },
      { when: { all: [{ f: 'cJoanne', is: true }, { not: { f: 'promise', is: 'friday' } }] }, text: 'Joanne knows there’s a bill. In February she asked you not to tell people it’s about her mother. She doesn’t know there’s a photograph.' },
      { when: { f: 'promise', is: 'friday' }, text: 'Joanne knows there’s a bill. She doesn’t know there’s a photograph.' },
      { when: { not: { any: [{ f: 'cJoanne', is: true }, { f: 'promise', is: 'friday' }] } }, text: 'As far as you know, nobody’s told her there’s a bill.' },
    ],
    ask: 'What do you tell Rosa?',
    options: [
      { id: 'ask', label: 'Hold it until I’ve talked to Joanne, even if that means there’s nothing to show on Monday.', set: { ruth: 'ask' }, result: [
        { when: { any: [{ f: 'promise', is: 'friday' }, { f: 'cJoanne', is: true }] }, text: '“Not her name,” says Joanne. “She’d have hated that. She didn’t like her name on an envelope.” There’s a pause. “You can say what happened. You can say it was a woman in Harlan and she’d been told she was next. I’ll come on Monday. I don’t want to stand next to anyone.”', else: 'It takes her a while to answer. “Nobody told me you were writing a bill,” Joanne says. You say that you should have called. “Yes,” she says. Then: “Not her name. And I won’t be there. But thank you for asking before, and not after.”' },
        'Rosa deletes the mock-up while you’re watching. She keeps the photograph open for a second longer than she needs to.',
      ] },
      { id: 'use', label: 'Use it. The story’s already public, and it honors her. I’ll call Joanne before it goes out, so she hears it from us.', set: { ruth: 'use' }, result: ['You leave her a message at 6. The release goes at 7. She’s at a parent-teacher evening until 9.', 'She doesn’t call you. She calls Luis. He tells you what she said, and he doesn’t clean it up. The photograph came from the post office wall. She’d never given it to anyone.'] },
      { id: 'drop', label: 'Drop it, even though it would work. No name, no photo, no family.', set: { ruth: 'drop' }, result: ['It’s principled. Rosa thinks so, too, and is a bit surprised.', 'You mention it to Luis a week later. “Did you ask her?” he says. No, you’d protected her from it. “She might’ve wanted to come,” says Luis.'] },
    ],
  },
  {
    id: 'review', day: 'Thursday, April 29', time: '2:20 p.m.', place: 'Your desk', title: 'Possibly contributed',
    docs: ['review', 'logs'],
    body: [
      { when: { all: [{ f: 'keep', is: 'walk' }, { f: 'cFarm', is: true }] }, text: 'She filed the bill by herself, with a good speech, calf included, to a room with six people in it. Nobody’s done anything to it at all.' },
      { when: { all: [{ f: 'keep', is: 'walk' }, { f: 'cFarm', is: false }] }, text: 'She filed the bill by herself, with a good speech, to a room with six people in it. Nobody’s done anything to it at all.' },
      'The state’s report came today. It’s nineteen pages, and you read all of it before you let yourself read the sentence.',
      '“The delay possibly contributed to the death.”',
      'That’s as close as anyone will ever get.',
      { when: kept, text: 'There’s a line in the back thanking the companies for keeping complete records, “at the request of the state’s senator.” It’s on page seventeen. Nobody will ever quote it.', else: 'There’s a line on page seventeen. “Our review was limited because some system records were deleted after January 31.” Nobody had asked the vendor to keep them.' },
      { when: { f: 'line', is: 'named' }, text: 'On Wexmoor AI, it says only that the model “responded as expected to the information it was given.” In January, the Senator told Channel 9 that Wexmoor’s system had overruled the nurses.' },
      { when: { f: 'promise', is: 'findout' }, text: 'You told Joanne Amsel you’d find out what happened. This is what happened. Possibly.' },
      { when: { all: [{ f: 'promise', is: 'friday' }, { not: { f: 'ruth', is: 'use' } }] }, text: 'Tomorrow’s Friday. You call Joanne today instead. She’s read it. “‘Possibly,’” she says. “I’d give a student half marks for that.” Then she says, “But it’s true, isn’t it? I’d rather have the true one.”' },
      { when: { f: 'ruth', is: 'use' }, text: 'Joanne Amsel will be reading it, too. She only takes Luis’s calls now.' },
      'The Ledger’s on line two. They want a sentence from the Senator. They’ve got a headline ready, and it’s STATE: AI PLAYED ROLE IN DEATH.',
    ],
    ask: 'What sentence do you take to her?',
    options: [
      { id: 'proved', label: '“The state has found that AI contributed to a woman’s death. Nobody had to report it, and that should change.”', set: { said: 'proved' }, result: [{ when: { f: 'mDeath', is: true }, text: 'She takes the cap off her pencil. In January she’d circled “no one has said.” “Where’s ‘possibly’?” she says.', else: 'She reads it, and takes the cap off her pencil. “Where’s ‘possibly’?” she says.' }, 'You’d left it out. It was the only word in nineteen pages that they’d fought over. She puts it back in, and hands you the page. “They were careful, and we nearly weren’t,” she says.'] },
      { id: 'duty', label: '“Nobody had to report this. The state read it in a newspaper. We may never know if the delay killed her.”', set: { said: 'duty' }, result: ['She reads it once and nods. “That’s the bill,” she says. “That’s the whole bill, isn’t it?”', { when: { f: 'cover', is: 'hospital' }, text: 'For the hospital, it is. The way you wrote it, Corvane still wouldn’t have to tell anyone.' }, { when: { f: 'cover', is: 'vendor' }, text: 'For Corvane, it is. The way you wrote it, the hospital still wouldn’t have to tell anyone.' }, { when: { any: [{ f: 'cover', is: 'both' }, { f: 'cover', is: 'labs' }] }, text: 'It is.' }, 'The bill works even if the machine didn’t kill anyone. The Ledger changes its headline. It’s duller, and it’s right.'] },
      { id: 'none', label: 'No sentence today. The family’s only just seen this, and the Senator can speak tomorrow.', set: { said: 'none' }, result: ['It’s a kind thought. She considers it. “They’ll run it anyway,” she says. “And it’ll say ‘AI played role,’ and it’ll say I didn’t call back.”', 'She writes the sentence herself. It takes her four tries and it’s better than yours would have been. You wish you’d brought her something to cross out.'] },
    ],
  },
]

export const endings2: Ending<Fact2>[] = [
  {
    id: 'alone', title: 'One name at the bottom', when: { f: 'keep', is: 'walk' },
    text: [
      { when: { all: [{ f: 'home', is: 'elsewhere' }, { f: 'late', is: true }] }, text: 'It’s two bills, with two numbers. Each has one sponsor. You can look them up, and see when they were introduced, and see that nothing’s happened since.', else: 'It has a number now. It has one sponsor. You can look it up, and see when it was introduced, and see that nothing’s happened since.' },
      'Senator Carraway files his own in May. It’s called the Rural Care Technology Act. It’s about a third as good as yours, and it’s getting a hearing.',
      '“Is that ours?” the Senator asks. Bits of it, you say. She thinks it over. “Are they the good bits?”',
      { when: { f: 'ruth', is: 'use' }, text: 'Luis took the photograph back to the post office himself. Joanne hasn’t called you.' },
    ],
  },
  {
    id: 'inbox', title: 'The wrong inbox', when: { not: { f: 'home', is: 'health' } },
    text: [
      'It’s introduced on a Monday. By the evening it’s been sent to its committee, by someone in a quiet office who read it carefully and followed the rules.',
      { when: { f: 'late', is: true }, text: 'Half of it has, anyway. The other half’s gone somewhere else. Senator Carraway’s name is on both. He can help with the half that went to Health, but it doesn’t say what happens to anyone who ignores it. The half that does is in a committee where nobody wants it.', else: 'Senator Carraway’s name is on it, and there’s nothing he can do. He isn’t in that room. The bill’s as good as it was, and nobody on the committee that has it wants it.' },
      { when: { f: 'late', is: true }, text: 'You’ve got two bills, two numbers, and a spreadsheet. Priya still asks which one the Senator’s for.', else: 'You call the committee’s staff. They’re nice about it. They’ve got four hundred bills. They ask you to spell “Larkspur.”' },
      { when: { f: 'ruth', is: 'use' }, text: 'Luis took the photograph back to the post office himself. Joanne hasn’t called you.' },
    ],
  },
  {
    id: 'yours', title: 'Her bill', when: { f: 'keep', is: 'lead' },
    text: [
      'It’s hers. Her name’s first. The Ledger prints it that way, and somebody’s framed it in the Harlan diner.',
      'It’s in the right committee, with a cosponsor from the majority. That’s further than most ever get. And it sits there. There are ninety bills ahead of it, and nobody in that room wakes up in the morning thinking about yours.',
      '“What’s it waiting for?” the Senator asks in May. You tell her. Somebody who thinks of it as theirs. She’s quiet for a minute. “I could still give Carraway the lead,” she says. She could. It’ll cost more now.',
      { when: { f: 'ruth', is: 'use' }, text: 'Luis took the photograph back to the post office himself. Joanne hasn’t called you.' },
    ],
  },
  {
    id: 'someone', title: 'Somebody else’s name', when: { all: [] },
    text: [
      { when: { f: 'keep', is: 'name' }, text: 'It’s Senator Carraway’s bill. It’s called the Harlan Act. Your senator is second.', else: 'It’s Senator Carraway’s bill. It’s called the Rural Care Technology Act. Your senator is second. There’s twelve million dollars in it.' },
      'On the last Friday in April, the Health Committee posts a notice for a hearing in June. Carraway called the chair himself. Twice. Jonah sends you a screenshot and, for once, no punctuation at all.',
      { when: { f: 'ruth', is: 'use' }, text: 'Luis took the photograph back to the post office himself. Joanne hasn’t called you.' },
      { when: { f: 'nurse', is: 'owner' }, text: 'You read the draft again that night. Section 4 says that warnings have to go to a person with a name, and that staff have to be told when a safety step’s turned off. It came from a fire hall in Harlan, on the back of a sign-up sheet. Nobody who votes on it will know that.', else: 'You read the draft again that night. It’s a good reporting bill.' },
      { when: { f: 'nurse', is: 'ban' }, text: 'It says nobody may ever turn off the approval step. You think about Teresa Boyle, pressing Approve three hundred times a night without reading them.' },
      { when: { f: 'nurse', is: 'story' }, text: 'There’s nothing in it about a button that was still on the screen after someone had switched it off. You think about Teresa Boyle, pressing Deny.' },
      { when: { f: 'conf', is: 'secret' }, text: 'It isn’t clean. Forty hospitals are for it, because the reports will go in a drawer in Washington, and the families can’t see them. You haven’t told Joanne Amsel.' },
      { when: { f: 'conf', is: 'public' }, text: 'The next family will be able to read the whole report, if this passes. Forty hospitals are working to see that it doesn’t.' },
      { when: { f: 'conf', is: 'split' }, text: 'The next family will be able to look up which product it was. Not one hospital has said it’s for the bill.' },
      { when: { all: [{ f: 'tate', is: 'take' }, { not: { f: 'conf', is: 'secret' } }] }, text: 'It isn’t clean. People still ask you about Tate’s study, kindly: “Didn’t you get that already?” But Tate’s bill is out of its committee with Harlan in it. If yours stalls, that one might not.' },
      { when: { all: [{ f: 'soft', is: 'alone' }, { not: { any: [{ f: 'tate', is: 'take' }, { f: 'conf', is: 'secret' }] } }] }, text: 'The Senator stops you in the hall. “In thirty years nobody’ll know that was me,” she says. Harlan will, you say. It was on page three. “Page three,” she says, and she looks pleased.' },
      { when: { not: { any: [{ f: 'soft', is: 'alone' }, { f: 'tate', is: 'take' }, { f: 'conf', is: 'secret' }] } }, text: 'The Senator stops you in the hall. “In thirty years nobody’ll know that was me,” she says. She doesn’t sound sorry. She sounds like she’s checking how heavy it is.' },
    ],
  },
]

