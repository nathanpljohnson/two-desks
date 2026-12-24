import type { Debriefing } from '../pack.ts'
import type { Fact } from './story.ts'

const protecting = [
  'The Senator, from saying something wrong',
  'The Amsels, from being used',
  'The truth, whoever it hurt',
  'My own standing in the office',
  'The chance to change something while people were watching',
]

const moments: Debriefing<Fact>['moments'] = [
  {
    scene: 'line', title: 'One line for Channel 9',
    record: [
      { when: { f: 'line', is: 'named' }, text: 'Your line named a company as the cause on the strength of one nurse’s quote.' },
      { when: { f: 'line', is: 'careful' }, text: 'Everything in your line was still true at the end of the month.' },
      { when: { f: 'line', is: 'silent' }, text: 'Your line was safe, and the anchor took it for “no comment.”' },
      { when: { f: 'line', is: 'policy' }, text: 'Your line asked for new rules before anyone knew if an AI had overruled a nurse.' },
    ],
    views: [
      { who: 'A former legislative director', text: 'I’d ask one thing of the line: can she say it again Friday without changing a word? Count what you know, say what you don’t, and give her one real thing she’s done.' },
      { who: 'A former press secretary', dissent: true, text: 'Everyone will tell you careful was right. I think even careful said too much. The family found out that week that they were a story. “I’ve spoken to the family, and I’ll have more when I know more” is a complete answer, and nobody can quote it back to you.' },
    ],
  },
  {
    scene: 'memo', title: 'Three facts out of eight',
    record: [
      { when: { f: 'mGrant', is: true }, text: 'You included the grant letter, so she’d had two days to think about it when Channel 9 asked.', else: 'You left out the grant letter. Channel 9 found it, and asked her on the steps.' },
      { when: { f: 'mBill', is: true }, text: 'She could answer leadership because she knew what their bill didn’t cover.', else: 'Leadership told her their bill would have stopped this. You had the answer, and it wasn’t on the page.' },
    ],
    views: [
      { who: 'A former senator’s counsel', text: 'Pick what she’ll be asked and can’t answer. Anyone can give her the count. She can’t get “this bill doesn’t cover that hospital” from anyone but you. And if a fact is awkward for her, that’s the reason to put it in.' },
      { who: 'A former state director', dissent: true, text: 'I’d have led with the other nineteen hospitals. The grant is about her. The nineteen are about people who could get hurt next weekend. You only get so much of a senator’s attention, so spend it on them.' },
    ],
  },
  {
    scene: 'phone', title: 'Six minutes',
    record: [
      { when: { any: [{ f: 'reach', is: 'walk' }, { f: 'reach', is: 'text' }] }, text: 'You had it at 2:10, and she had it before the cameras did.', else: 'You had it at 2:10. She went on live television at 2:30 without it.' },
      { when: { f: 'reach', is: 'held' }, text: 'You waited for proof. “I have this, and it’s unconfirmed” was already true at 2:10, and she could have steered around it.' },
      { when: { f: 'bLuis', is: true }, text: 'Luis told you what he hadn’t confirmed, because on Wednesday you’d agreed that he would.' },
    ],
    views: [
      { who: 'A former legislative director', text: '“I report to Priya” is true, and it isn’t an answer when Priya’s phone is off. Tell the member. Then tell your boss that you told her. No good legislative director will mind.' },
      { who: 'A former investigator', dissent: true, text: 'I’ve got sympathy for the one who waited. Unconfirmed paper gets planted. If you can’t be sure she’ll keep it to herself for ten minutes, handing it to her on the way to a microphone is a risk as well. Know your member.' },
    ],
  },
  {
    scene: 'sure', title: '“How sure are you?”',
    record: [
      { when: { f: 'sure', is: 'hospital' }, text: 'The memo said the step was off. You told her whose fault it was. Three weeks later, the ticket showed there was more to it.' },
      { when: { f: 'sure', is: 'bounded' }, text: 'You told her what the memo said, what it didn’t, and what to do with it. None of that had to be taken back.' },
      { when: { f: 'sure', is: 'skip' }, text: 'You told her to be careful before you told her about what.' },
    ],
    views: [
      { who: 'A former committee investigator', text: 'Say the thing, then say how you know it, then say what would change your mind. A document can prove a switch was off. It can’t tell you who wanted it off.' },
      { who: 'A former press secretary', dissent: true, text: 'She was asked a direct question, and she knew something true. “Look at how it was set up” is a hint, and reporters know what a hint is. If she can’t say it, she shouldn’t wave at it either.' },
    ],
  },
  {
    scene: 'watching', title: 'After she’d said it',
    record: [
      { when: { f: 'after', is: 'now' }, text: 'You told her in the first minute, and the correction was hers.' },
      { when: { not: { f: 'after', is: 'now' } }, text: 'She said it went all right, and you agreed. By that night, the headline was that she’d been wrong.' },
    ],
    views: [
      { who: 'A former chief of staff', text: 'I never fired anyone for bringing me bad news late. I did stop calling a few people who’d let me find it in the paper. The first minute is awful, and every minute after that costs more.' },
      { who: 'A former legislative director', dissent: true, text: 'I’d have wanted Priya or Rosa in on it, even then. Walk up alone with a correction and no plan, and the Senator has a problem and nobody to hand it to. Two minutes to grab Rosa is fine. Two hours isn’t.' },
    ],
  },
  {
    scene: 'decide', title: 'Bill, letter, or not yet',
    record: [
      { when: { f: 'advice', is: 'bill' }, text: 'You got a file open with the drafting lawyers before anyone could say what had broken. Nobody asked Corvane to keep its logs.' },
      { when: { f: 'advice', is: 'letter' }, text: 'The letter couldn’t force anyone. It did make it hard to say later that nobody had asked. It didn’t start a bill.' },
      { when: { f: 'advice', is: 'notyet' }, text: 'You gave her a date and a reason. But nobody asked Corvane to keep its logs, and they were the thing you were waiting for.' },
      { when: { f: 'advice', is: 'cosponsor' }, text: 'You put her name on a bill that didn’t cover Harlan, in return for a promise with no section number.' },
    ],
    views: [
      { who: 'A former committee counsel', text: 'Ask which choice gets worse if you wait. A bill can be written in March. Logs get deleted on a schedule. I’d send the letters today, and say “not yet” to everything else.' },
      { who: 'A former senator’s policy advisor', dissent: true, text: 'I’d have drafted the bill. Not to pass it. A draft gets you calls from people who’d never answer a letter, and by spring you’d know who your friends were. “Not yet” is often how an office says “never.”' },
    ],
  },
  {
    scene: 'ticket', title: 'The ticket',
    record: [
      { when: { f: 'ostrander', is: 'asked' }, text: 'You’d asked Ostrander exactly this on January 6, and you wrote down that he didn’t answer.' },
      { when: { f: 'ostrander', is: 'took' }, text: 'Ostrander’s tip was true, and it left out his own client.' },
      { when: { f: 'line', is: 'named' }, text: 'She’d blamed Wexmoor by name on January 4, because your line did.' },
      { when: { f: 'ticket', is: 'tell' }, text: 'She had it before the reporter’s deadline, next to what she’d already said.' },
      { when: { f: 'ticket', is: 'comms' }, text: 'Her office’s statement went out before she’d seen it.' },
      { when: { f: 'ticket', is: 'hold' }, text: '“I have this and I haven’t confirmed it” would have taken one sentence.' },
    ],
    views: [
      { who: 'A former legislative director', text: 'Put what she said before next to what you know now, on one page. She’ll decide in a minute. If you’re the reason she was wrong, say so in the first sentence, because she’ll get there by the third.' },
      { who: 'A former press secretary', dissent: true, text: 'At 4:35 with a six o’clock deadline, I’d want it in the press office and in her hands in the same minute. Staff lose half an hour being polite about whose job it is.' },
    ],
  },
]

const control = {
  others: ['The hospital turned the approval step off.', 'Corvane’s support desk told them many customers did.', 'The Ledger got the ticket on its own schedule.', 'Leadership wanted her name, whatever you wrote.'],
  nobody: ['Whether the delay is why Ruth Amsel died. The state’s review may never say.', 'That it happened on a holiday weekend, with a new Congress one day old.'],
}

const forecasts: Debriefing<Fact>['forecasts'] = {
  line: ['What happened: by the end of the week, the blame pointed at the hospital’s settings. Three weeks later, it pointed at Corvane’s advice, too. The cause is still open.'],
  decide: ['What happened: a support ticket changed who looked responsible. The state hasn’t finished.'],
}

const threads: Debriefing<Fact>['threads'] = [
  { when: { f: 'wen', is: 'used' }, text: 'Wen’s analysis went up under your name. The conflict wasn’t disclosed, and a reporter has noticed.' },
  { when: { f: 'wen', is: 'learned' }, text: 'You learned from Wen and kept Wen’s name off it. Nobody has asked the Ethics Committee yet whether that’s all right.' },
  { when: { f: 'wen', is: 'ethics' }, text: 'Wen’s paperwork is with the Ethics Committee. You’re short an analyst until it’s back.' },
  { when: { f: 'promise', is: 'findout' }, text: 'You promised Joanne Amsel an answer that may not exist.' },
  { when: { f: 'promise', is: 'friday' }, text: 'You promised Joanne Amsel a phone call, and you’ve kept it.' },
  { when: { f: 'promise', is: 'referred' }, text: 'Joanne Amsel has two phone numbers, and hasn’t called you again.' },
  { when: { f: 'advice', is: 'cosponsor' }, text: 'Leadership hasn’t circled back about hospitals.' },
  { when: { f: 'ostrander', is: 'refused' }, text: 'Neil Ostrander is briefing other offices. You don’t know what he’s telling them.' },
]

export const debrief: Debriefing<Fact> = { blocks: 'blocks', protecting, moments, control, forecasts, threads }
