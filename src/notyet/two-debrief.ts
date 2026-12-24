import type { Debriefing } from '../pack.ts'
import type { Fact2 } from './two.ts'

const protecting = [
  'The idea, whoever ended up with it',
  'The Senator’s credit for it',
  'The people in Harlan',
  'My relationships in the building',
  'The bill’s wording',
]

const moments: Debriefing<Fact2>['moments'] = [
  {
    scene: 'want', title: 'One sentence, in pencil',
    record: [
      { when: { f: 'spec', is: 'line' }, text: 'You sent the drafting lawyers a goal. They sent back the decisions it was missing.' },
      { when: { f: 'spec', is: 'draft' }, text: 'You sent them someone else’s decisions, already formatted.' },
      { when: { f: 'spec', is: 'page' }, text: 'You sent them your decisions, and a list of the ones you hadn’t made.' },
    ],
    views: [
      { who: 'A former drafting attorney', text: 'We can write anything. What we can’t do is guess who you want to regulate. The offices that got good drafts back quickly were the ones that knew what they hadn’t decided.' },
      { who: 'A former legislative director', dissent: true, text: 'I’d have started from the outside draft. You’ll learn more from arguing with 31 bad pages than from staring at a blank one. Just say where it came from, and don’t let anybody file it.' },
    ],
  },
  {
    scene: 'cover', title: 'Who’s “someone”?',
    record: [
      { when: { f: 'cover', is: 'labs' }, text: 'Your definition left out the hospital and the company that sold it the system. Fixing that cost you another trip to the back of the line.' },
      { when: { f: 'cover', is: 'both' }, text: 'Your definition reached both of the organizations that had a hand in the weekend.' },
      { when: { any: [{ f: 'cover', is: 'hospital' }, { f: 'cover', is: 'vendor' }] }, text: 'Your definition reached one of the two organizations that had a hand in the weekend.' },
    ],
    views: [
      { who: 'A former committee counsel', text: 'Run the bill against the case that made you write it. Say the names out loud. Is Tamarack in? Is Corvane in? You’d be amazed how many bills fail their own story. Then take the answer to the Senator, because who’s covered is her decision.' },
      { who: 'A former agency official', dissent: true, text: 'I’d have started with hospitals only. Regulators already know where they are. Once you add “anyone who sells it,” you’ll spend two years arguing about who that is, and get no reports at all in the meantime.' },
    ],
  },
  {
    scene: 'home', title: 'The penalty picked the room',
    record: [
      { when: { all: [{ f: 'home', is: 'health' }, { f: 'late', is: false }] }, text: 'You chose the weaker penalty, and it sent the bill to a committee with a possible friend on it.' },
      { when: { all: [{ f: 'home', is: 'health' }, { f: 'late', is: true }] }, text: 'You chose a penalty first and found out about the committee later. It cost a redraft and two weeks.' },
      { when: { all: [{ f: 'home', is: 'elsewhere' }, { f: 'late', is: true }] }, text: 'You split the bill in two. One half still went to a committee where nobody was waiting for it.' },
      { when: { all: [{ f: 'home', is: 'elsewhere' }, { f: 'late', is: false }] }, text: 'You kept the penalty you wanted. It sent the bill to a committee where nobody was waiting for it.' },
    ],
    views: [
      { who: 'A former committee staff director', text: 'Bills go where their main subject belongs, and the parliamentarian’s office decides that quietly. You can ask them early what they think. It isn’t a promise, but it’s free, and you can do it while the text can still change.' },
      { who: 'A former senator’s counsel', dissent: true, text: 'Everybody trims the enforcement to get the friendly committee. Then they’re surprised when nobody complies. I’d rather have a strong bill in the wrong room for a year than a weak law forever.' },
    ],
  },
  {
    scene: 'secret', title: 'Who gets to read them',
    record: [
      { when: { f: 'conf', is: 'secret' }, text: 'You got forty hospitals behind the bill, and nurses have less reason to be scared of reporting. The next family won’t be able to see the reports.' },
      { when: { f: 'conf', is: 'split' }, text: 'The next family can find out which product failed. The hospitals stayed out of it, and in a small one, a nurse may still be scared to report.' },
      { when: { f: 'conf', is: 'public' }, text: 'You kept the reports public, and forty hospitals came out against the bill.' },
    ],
    views: [
      { who: 'A former patient safety official', text: 'Two different things get called confidentiality. One protects the nurse. The other protects the company. Give the first one away freely, and make them ask for the second one out loud. Before you promise anyone either, check with your senator.' },
      { who: 'A former hospital executive', dissent: true, text: 'Publish the product name and the vendor’s lawyers will be in every incident meeting. I’ve sat in those meetings. People stop talking. A secret report that gets written beats a public one that doesn’t.' },
    ],
  },
  {
    scene: 'soft', title: '“Boss is VERY interested”',
    record: [
      { when: { f: 'soft', is: 'list' }, text: 'You announced a senator’s support on the word of an aide who’d told you the senator hadn’t read it.' },
      { when: { f: 'soft', is: 'ask' }, text: 'You waited for his yes, and you got a list of terms. You also held back her own news, which didn’t need his permission.' },
      { when: { f: 'soft', is: 'alone' }, text: 'You didn’t claim him, and you didn’t wait for him. Harlan knew whose idea it was before the bargaining started.' },
    ],
    views: [
      { who: 'A former chief of staff', text: 'Only the member can say yes. Aides say “very interested” because they’re hopeful, or because it’s polite. Ask what he’d need. If the answer’s vague, he hasn’t read it.' },
      { who: 'A former press secretary', dissent: true, text: 'Waiting has a price, too. By the time you’ve got everybody’s written permission, no one remembers why the bill mattered. I’d have run it that day under her name alone.' },
    ],
  },
  {
    scene: 'study', title: 'Section 22',
    record: [
      { when: { f: 'tate', is: 'take' }, text: 'You took the offer to the Senator, and she decided. Harlan is in the bill that’s moving, as a study, and two offices think the problem’s been handled.' },
      { when: { f: 'tate', is: 'words' }, text: 'You asked for the two words that would have reached Harlan. They said no, and now they know why you asked. You’d also turned down the study without asking the Senator, and she heard about it from Senator Tate.' },
      { when: { f: 'tate', is: 'pass' }, text: 'You took the offer to the Senator and advised against it. She turned it down, and Harlan isn’t in the bill that’s moving.' },
      { when: { f: 'cTate', is: true }, text: 'You’d been to see that office in February. They’d filed you under “health.”' },
    ],
    views: [
      { who: 'A former committee counsel', text: 'A study is what you’re offered when somebody wants your name and not your idea. Sometimes that’s a fair price. Know that you’re selling, and get something you can point to.' },
      { who: 'A former lobbyist for hospitals', dissent: true, text: 'I’d have taken it. Studies have deadlines, and deadlines make agencies hire somebody who knows about the subject. That person’s phone number was worth more to me than most laws I worked on.' },
    ],
  },
  {
    scene: 'price', title: 'The lead, the name, or the money',
    record: [
      { when: { f: 'keep', is: 'money' }, text: 'You advised her to give up the credit, and keep the money for people to read the reports.' },
      { when: { f: 'keep', is: 'lead' }, text: 'You advised her to keep the credit. The person who could have pushed the bill had less reason to.' },
      { when: { f: 'keep', is: 'name' }, text: 'You advised her to keep the name. The bill has a duty in it, and nobody paid to enforce it.' },
      { when: { f: 'keep', is: 'walk' }, text: 'You advised her to keep everything, and she did.' },
      { when: { all: [{ f: 'cMoney', is: true }, { any: [{ f: 'keep', is: 'money' }, { f: 'keep', is: 'walk' }] }] }, text: 'You’d filed the funding request in February, so the number had a request behind it, and somebody could argue for it.' },
      { when: { all: [{ f: 'cMoney', is: false }, { any: [{ f: 'keep', is: 'money' }, { f: 'keep', is: 'walk' }] }] }, text: 'No funding request was ever filed. Any number in the bill is permission to spend, and nothing more this year.' },
    ],
    views: [
      { who: 'A former legislative director', text: 'Decide what you’ll give up before you go asking. Then you’re making a trade. If you find out in the room, it’s a loss, and she’ll remember it as one.' },
      { who: 'A former senator’s political director', dissent: true, text: 'Staff love to give away credit, because it isn’t theirs. She has to go home and explain what she did all year. A senator who gets nothing for a good idea will be slower to bring you the next one.' },
    ],
  },
  {
    scene: 'ruth', title: 'Ruth’s Law',
    record: [
      { when: { f: 'ruth', is: 'use' }, text: 'Joanne Amsel found out after it was already public. That happened in January, too.' },
      { when: { all: [{ f: 'ruth', is: 'ask' }, { any: [{ f: 'promise', is: 'friday' }, { f: 'cJoanne', is: true }] }] }, text: 'You asked, and she told you what she wanted. It was something neither you nor Rosa had thought of.' },
      { when: { all: [{ f: 'ruth', is: 'ask' }, { not: { any: [{ f: 'promise', is: 'friday' }, { f: 'cJoanne', is: true }] } }] }, text: 'You asked, and she said no. She thanked you for asking before, and not after.' },
      { when: { f: 'ruth', is: 'drop' }, text: 'You kept her out of it. Nobody asked her if she wanted to be kept out.' },
    ],
    views: [
      { who: 'A former state director', text: 'Ask, and be ready for no. And ask about each thing: the name, the photograph, the day itself. People will often say yes to one and no to another, and you won’t guess which.' },
      { who: 'A former advocate for families', dissent: true, text: 'Even asking is a weight. A senator’s office calls, and it’s hard to say no. I’d have waited for her to raise it. If she wanted her mother’s name on a law, she’d have told you.' },
    ],
  },
]

const control = {
  others: ['Senator Carraway wanted the lead, the name, and no spending, before you’d said a word.', 'The parliamentarian’s office decides which committee gets a bill.', 'Corvane deletes its records every thirty days unless it’s asked not to.', 'The hospital turned off the approval step and left the button on the screen.'],
  nobody: ['Whether the delay is why Ruth Amsel died. The state has now said it can’t know.', 'How many bills were in line ahead of yours.'],
}

const forecasts: Debriefing<Fact2>['forecasts'] = {
  cover: ['What happened: the wording took a month. Finding someone in the majority took two, and it’s what set the price.'],
  price: [
    { when: { f: 'keep', is: 'walk' }, text: 'What happened: it’s introduced, and waiting.' },
    { when: { all: [{ not: { f: 'keep', is: 'walk' } }, { f: 'home', is: 'elsewhere' }, { f: 'late', is: true }] }, text: 'What happened: it’s introduced as two bills, and both are waiting.' },
    { when: { all: [{ not: { f: 'keep', is: 'walk' } }, { f: 'home', is: 'elsewhere' }, { f: 'late', is: false }] }, text: 'What happened: it’s introduced, and waiting in a committee your partner isn’t on.' },
    { when: { all: [{ f: 'keep', is: 'lead' }, { f: 'home', is: 'health' }] }, text: 'What happened: it’s introduced, in the right committee, and waiting.' },
    { when: { all: [{ any: [{ f: 'keep', is: 'money' }, { f: 'keep', is: 'name' }] }, { f: 'home', is: 'health' }] }, text: 'What happened: it’s got a hearing in June. A hearing isn’t a vote, and most bills that get one still don’t become law.' },
  ],
}

const threads: Debriefing<Fact2>['threads'] = [
  { when: { all: [{ f: 'keep', is: 'name' }, { f: 'home', is: 'health' }] }, text: 'There’s a hearing in June on a bill with no money in it. Somebody will ask who’s going to read the reports.' },
  { when: { all: [{ f: 'keep', is: 'money' }, { f: 'cMoney', is: false }] }, text: 'The bill allows twelve million dollars. Nobody has asked the spending committee for it.' },
  { when: { f: 'soft', is: 'list' }, text: 'Senator Carraway remembers reading about himself in the Ledger.' },
  { when: { f: 'conf', is: 'secret' }, text: 'You haven’t told Joanne Amsel that the reports will be secret.' },
  { when: { f: 'nurse', is: 'story' }, text: 'Teresa Boyle told you how it broke, and it isn’t in the bill.' },
  { when: { f: 'nurse', is: 'ban' }, text: 'The bill requires an approval step that the nurse told you nobody reads.' },
  { when: { f: 'ruth', is: 'use' }, text: 'Joanne Amsel isn’t taking your calls. She takes Luis’s.' },
  { when: { f: 'said', is: 'proved' }, text: 'The Senator had to put “possibly” back in herself. She’ll check your next one.' },
  { when: { f: 'wen', is: 'ethics' }, text: 'Wen’s been cleared to work on hospitals, and not on the big AI bill. There’s a letter in the file that says so.' },
  { when: { any: [{ f: 'wen', is: 'used' }, { f: 'wen', is: 'learned' }] }, text: 'Nobody has settled what Wen is allowed to work on.' },
  { when: { f: 'cFarm', is: true }, text: 'There’s a calf in Harlan named Ada.' },
  { when: { f: 'cFarm', is: false }, text: 'The Harlan farm loan office closed on February 26. You’ll hear about it at the next town hall.' },
]

export const debrief2: Debriefing<Fact2> = { blocks: 'blocks2', protecting, moments, control, forecasts, threads }
