import type { Cond } from '../engine.ts'
import type { Guide } from '../pack.ts'
import type { Fact } from './story.ts'

const blamedHalden: Cond<Fact> = { f: 'line', is: 'named' }
const blamedHospital: Cond<Fact> = { f: 'sure', is: 'hospital' }
const wrongOnAir: Cond<Fact> = { not: { f: 'after', is: 'none' } }

export const guide: Guide<Fact> = {
  stand: {
    morning: [
      'You advise a senator on AI.',
      'She makes the decisions. You tell her what she needs to know.',
    ],
    line: [
      'Ruth Amsel died Saturday, waiting for a hospital bed. Nobody’s said why.',
      { when: { f: 'family', is: 'first' }, text: 'You sent Luis to Ruth’s daughter, Joanne, before anything else.' },
      { when: { f: 'family', is: 'late' }, text: 'Luis set out late. He hasn’t reached Ruth’s daughter, Joanne, yet.' },
      { when: { f: 'family', is: 'missed' }, text: 'You put this line first. Ruth’s daughter, Joanne, hasn’t heard from you.' },
      'Rosa, who runs press, needs your line by 3:45.',
    ],
    joanne: [
      { when: { f: 'family', is: 'first' }, text: 'Joanne is Ruth’s daughter. The Senator called her this afternoon.' },
      { when: { f: 'family', is: 'late' }, text: 'Joanne is Ruth’s daughter. Reporters called her before Luis got there.' },
      { when: { f: 'family', is: 'missed' }, text: 'Joanne is Ruth’s daughter. Luis couldn’t reach her this afternoon.' },
      { when: blamedHalden, text: 'On Channel 9, the Senator blamed Wexmoor AI, using your line.' },
      { when: { f: 'line', is: 'careful' }, text: 'On Channel 9, the Senator said we don’t know why yet.' },
      { when: { f: 'line', is: 'silent' }, text: 'On Channel 9, the Senator wouldn’t comment during the state’s review.' },
      { when: { f: 'line', is: 'policy' }, text: 'On Channel 9, the Senator called for national rules on AI.' },
      'Nobody has told you why Ruth’s transfer was late.',
    ],
    statement: [
      'Corvane sells Larkspur, the hospital’s scheduling software. Wexmoor AI makes its model.',
      { when: blamedHalden, text: 'The Senator blamed Wexmoor on television last night, using your line.', else: 'The Senator didn’t blame any company on television last night.' },
    ],
    memo: [
      'Tamarack runs the hospital. Corvane sold it Larkspur. Wexmoor made the model.',
      'None of them has explained why the transfers ran late.',
      { when: { f: 'halden', is: 'cleared' }, text: 'You wrote that Wexmoor was cleared. The Senator saw it wasn’t.' },
      { when: { f: 'halden', is: 'narrow' }, text: 'You told the Senator that Wexmoor’s statement doesn’t mention Corvane’s product.' },
      { when: { f: 'halden', is: 'deny' }, text: 'You wrote that Wexmoor denied responsibility. The Senator couldn’t find the denial.' },
    ],
    gap: [
      'Your half page for the Senator has its three facts.',
      { when: { f: 'halden', is: 'narrow' }, text: 'She underlined part of your sentence on Wexmoor this morning.', else: 'She’s already questioned one sentence of yours today, the one on Wexmoor.' },
    ],
    blocks: [
      { when: { f: 'promise', is: 'friday' }, text: 'You promised to call Joanne Amsel on Friday at four.' },
      { when: { f: 'promise', is: 'findout' }, text: 'You promised Joanne Amsel you’d find out what happened to her mother.' },
      { when: { f: 'promise', is: 'referred' }, text: 'You gave Joanne Amsel two phone numbers. She already had both.' },
      { when: { f: 'gap', is: 'named' }, text: 'The Senator’s page tells her what you still don’t know.' },
      { when: { f: 'gap', is: 'broad' }, text: 'The Senator sent your last line back, asking “such as?”' },
      { when: { f: 'gap', is: 'none' }, text: 'Priya’s in a meeting. Nobody has briefed the Senator on the unknowns.' },
      'The Senator decides tomorrow on a broadband letter. Priya needs a memo.',
    ],
    ostrander: [
      'Ostrander once had your job. Now he lobbies for Corvane, Larkspur’s seller.',
      'Corvane hadn’t answered the Ledger when the story ran.',
      { when: { f: 'bLuis', is: true }, text: 'Luis hears that nobody was checking the software. He can’t prove it.', else: 'You still don’t know why the transfers ran late.' },
    ],
    wen: [
      'Wen is your fellow, and wrote the four-page analysis of Larkspur.',
      { when: { f: 'bOstrander', is: true }, text: 'Ostrander said to ask what the hospital had switched off.', else: 'It asks who had to approve moving a patient down the list.' },
      'This spring’s big AI bill wouldn’t reach Corvane or the hospital.',
    ],
    phone: [
      { when: { f: 'bLuis', is: true }, text: 'Luis agreed to send you any paper the minute he has it.', else: 'Luis runs the Senator’s offices back home.' },
      { when: { f: 'bOstrander', is: true }, text: 'Ostrander said to ask what the hospital had switched off.', else: 'Wen’s paper asks whether a person had to approve each change.' },
      { when: { f: 'gap', is: 'named' }, text: 'You told the Senator we don’t know who approved the settings.', else: 'Your page didn’t tell the Senator the settings were an open question.' },
    ],
    sure: [
      'A December 22 hospital memo says the nurse approval step was off.',
      'Luis trusts whoever sent it. The hospital hasn’t confirmed it.',
      { when: blamedHalden, text: 'On Monday the Senator blamed Wexmoor, using your line.' },
      { when: { f: 'line', is: 'careful' }, text: 'On Monday the Senator said we don’t know why yet.' },
      { when: { f: 'line', is: 'silent' }, text: 'On Monday the Senator said it wasn’t right to comment.' },
      { when: { f: 'line', is: 'policy' }, text: 'On Monday the Senator called for national rules on AI.' },
    ],
    watching: [
      'A December 22 hospital memo says the nurse approval step was off.',
      { when: { f: 'reach', is: 'priya' }, text: 'You left Priya a message about it and waited.', else: 'You held it for Luis to confirm. He couldn’t by 2:30.' },
      'The Senator went out to the cameras without hearing about it.',
    ],
    decide: [
      { when: blamedHospital, text: 'Yesterday the Senator blamed the hospital on camera, on your word.' },
      { when: { f: 'sure', is: 'bounded' }, text: 'The Senator knows about the hospital memo. She kept it off camera.' },
      { when: { f: 'sure', is: 'skip' }, text: 'The Senator knows about the hospital memo. She cut yesterday’s questions short.' },
      { when: { f: 'after', is: 'now' }, text: 'The Senator got the approval step wrong on air. You told her.' },
      { when: { f: 'after', is: 'later' }, text: 'The Senator got the approval step wrong on air. Priya told her.' },
      { when: { f: 'after', is: 'never' }, text: 'The Senator got the approval step wrong on air. You stayed quiet.' },
      'The state’s review is open, with no end date.',
      { when: { f: 'promise', is: 'friday' }, text: 'You promised Joanne Amsel a call at four today, news or not.' },
      { when: { f: 'promise', is: 'findout' }, text: 'You promised Joanne Amsel you’d find out what happened to her mother.' },
    ],
    ticket: [
      'The December 22 memo said the hospital had turned off nurse approval.',
      { when: { all: [blamedHalden, blamedHospital] }, text: 'On your word, the Senator has publicly blamed Wexmoor, then the hospital.' },
      { when: { all: [blamedHalden, wrongOnAir] }, text: 'On air, the Senator blamed Wexmoor, then got the approval step wrong.' },
      { when: { all: [blamedHalden, { not: blamedHospital }, { not: wrongOnAir }] }, text: 'The Senator has publicly blamed Wexmoor, using your line.' },
      { when: { all: [{ not: blamedHalden }, blamedHospital] }, text: 'The Senator has publicly blamed the hospital, on your word.' },
      { when: { all: [{ not: blamedHalden }, wrongOnAir] }, text: 'The Senator got the approval step wrong on air January 7.' },
      { when: { not: { any: [blamedHalden, blamedHospital, wrongOnAir] } }, text: 'The Senator hasn’t publicly blamed the hospital or either company.' },
      { when: { f: 'advice', is: 'bill' }, text: 'You recommended a hospital bill. The drafting lawyers had nine questions.' },
      { when: { f: 'advice', is: 'letter' }, text: 'She wrote asking the hospital, Corvane, and Wexmoor to keep their records.' },
      { when: { f: 'advice', is: 'notyet' }, text: 'You advised waiting. She’s due to look again February 1.' },
      { when: { f: 'advice', is: 'cosponsor' }, text: 'Her name is on the big AI bill, which doesn’t cover hospitals.' },
    ],
  },
  now: {
    morning: 'A woman back home died waiting for a hospital bed.',
    statement: 'Wexmoor says its model “performed as designed.” Customers handle the setup.',
    phone: 'Luis sent an unconfirmed memo: the hospital turned off nurse approval.',
    ticket: 'A leaked ticket shows Corvane told the hospital how. The reporter’s deadline is six.',
  },
  lessons: {
    morning: 'When someone has died, make sure the family hears from your office before the reporters call them.',
    line: 'A quote in a news story tells you what someone said, so don’t present it as what happened.',
    joanne: 'Promise a grieving family when you’ll call, because you can’t promise what you’ll find out.',
    statement: 'When a company says its product worked, check which product it means and who it doesn’t mention.',
    memo: 'Put the awkward fact in, like an old letter your boss signed, so she doesn’t hear it from a reporter.',
    gap: 'Name the exact thing you don’t know, because “this could change” gives your boss nothing to ask about.',
    blocks: 'You can’t do everything on the list, so choose what gets skipped before the day chooses for you.',
    ostrander: 'You can hear out a lobbyist, but ask about his own client and write down what he doesn’t answer.',
    wen: 'Ask who pays an outside fellow before you hand out work, and take possible conflicts to the Ethics Committee.',
    phone: 'If it can’t wait and you can’t find your supervisor, tell the senator, then tell your supervisor you did.',
    sure: 'Say what the document shows, how you got it, and what nobody has confirmed, before you say who’s responsible.',
    watching: 'If your boss gets a fact wrong in public, tell her right away, while she can still correct it herself.',
    decide: 'Before recommending a bill, check it covers what happened, and ask in writing for the records to be kept.',
    ticket: 'Before anyone drafts a statement, put what your boss has already said next to what you’ve just learned.',
  },
  top: ['watching', 'sure', 'phone', 'ticket', 'line', 'decide', 'memo'],
}
