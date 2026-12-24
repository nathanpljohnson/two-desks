import type { Who } from '../pack.ts'
import type { Fact2 } from './two.ts'

export const who: Who<Fact2>[] = [
  {
    name: 'Cloakroom', match: ['cloakroom'],
    is: 'A private room beside the Senate chamber, where senators wait and make calls.',
  },
  {
    name: 'Senator Ada Calloway', match: ['Senator Ada Calloway', 'Senator Calloway', 'Sen. Calloway', 'CALLOWAY', 'Calloway'],
    is: 'The senator you work for. You advise, and she decides.',
    notes: [
      { after: 'line', when: { f: 'line', is: 'named' }, text: 'She blamed Wexmoor AI on Channel 9, using your line.' },
      { after: 'sure', when: { f: 'sure', is: 'hospital' }, text: 'She told the cameras it was the hospital, because you’d said so.' },
      { after: 'watching', text: 'She told reporters nurses approved every change. You had the memo and hadn’t said.' },
    ],
  },
  {
    name: 'Priya Venn', match: ['Priya'],
    is: 'The legislative director, who runs the policy staff. She’s your boss.',
    notes: [
      { after: 'memo', text: 'Her rule: if you can’t find her and it can’t wait, tell the Senator.' },
      { after: 'phone', when: { f: 'reach', is: 'priya' }, text: 'You left her a message about the memo on January 7, and waited.' },
      { after: 'watching', when: { f: 'after', is: 'later' }, text: 'She had to tell the Senator what you hadn’t.' },
    ],
  },
  {
    name: 'Luis Ferrer', match: ['Luis'],
    is: 'The state director. He runs the Senator’s offices back home.',
    notes: [
      { after: 'blocks', when: { f: 'bLuis', is: true }, text: 'He agreed to send you any paper at once, and say what’s unconfirmed.' },
      { after: 'phone', text: 'He sent you the December 22 memo before he could confirm it.' },
    ],
  },
  {
    name: 'Rosa Lind', match: ['Rosa'],
    is: 'The communications director. She handles reporters and the Senator’s public statements.',
    notes: [
      { after: 'ticket', when: { f: 'ticket', is: 'comms' }, text: 'Her statement on the ticket ran before the Senator had seen it.' },
      { after: 'soft', when: { f: 'soft', is: 'list' }, text: 'You let her announce Senator Carraway before he’d said yes.' },
      { after: 'soft', when: { f: 'soft', is: 'ask' }, text: 'You asked her to hold the Carraway headline until he said yes.' },
    ],
  },
  {
    name: 'Marcus Bell', match: ['Marcus'],
    is: 'The Senator’s scheduler. He knows where she is and how much time you’ve got.',
    notes: [
      { after: 'phone', when: { f: 'reach', is: 'walk' }, text: 'He got you to the cloakroom door in time.' },
      { after: 'phone', when: { f: 'reach', is: 'text' }, text: 'He had her phone when you texted, so he ran it to her.' },
    ],
  },
  {
    name: 'Wen Li', match: ['Wen'],
    is: 'A fellow in your office, who wrote the four-page analysis of how Larkspur could fail.',
    notes: [
      { after: 'wen', text: 'The foundation that pays Wen also funds the big AI bill’s campaign.' },
      { after: 'wen', when: { f: 'wen', is: 'ethics' }, text: 'You asked the Ethics Committee what Wen is allowed to work on.' },
      { after: 'wen', when: { f: 'wen', is: 'used' }, text: 'You sent Wen’s analysis to the Senator under your own name.' },
    ],
  },
  {
    name: 'The defense advisor', match: ['defense advisor'],
    is: 'A colleague in your office who covers defense, including export controls.',
    notes: [
      { after: 'blocks', when: { f: 'bExport', is: true }, text: 'You helped her with export controls, and she says she owes you.' },
      { after: 'blocks2', when: { f: 'bExport', is: true }, text: 'She offered to vouch for you with Senator Carraway’s aide.' },
    ],
  },
  {
    name: 'Neil Ostrander', match: ['Neil Ostrander', 'Ostrander'],
    is: 'Corvane’s lobbyist. He used to have your job.',
    notes: [
      { after: 'ostrander', when: { f: 'ostrander', is: 'asked' }, text: 'You asked if Corvane had suggested it. He said he’d have to check.' },
      { after: 'ostrander', when: { f: 'ostrander', is: 'took' }, text: 'He told you to ask what the hospital had switched off.' },
      { after: 'ostrander', when: { f: 'ostrander', is: 'refused' }, text: 'You turned down his tip, and he took it to another office.' },
    ],
  },
  {
    name: 'Ruth Amsel', match: ['Ruth Amsel', 'RUTH AMSEL'],
    is: 'The woman from Harlan who died on January 2 while waiting for a transfer.',
    notes: [
      { after: 'blocks', when: { f: 'bJoanne', is: true }, text: 'She ran the post office. She’d been told she was next on the list.' },
      { after: 'review', text: 'The state says the delay “possibly contributed” to her death, and can’t say more.' },
    ],
  },
  {
    name: 'Joanne Amsel', match: ['Joanne Amsel', 'Joanne'],
    is: 'Ruth Amsel’s daughter. She teaches high school chemistry.',
    notes: [
      { after: 'joanne', when: { f: 'promise', is: 'friday' }, text: 'You promised to call her on Friday at four, news or not.' },
      { after: 'joanne', when: { f: 'promise', is: 'findout' }, text: 'You promised her you’d find out what happened to her mother.' },
      { after: 'joanne', when: { f: 'promise', is: 'referred' }, text: 'You gave her two phone numbers she already had.' },
      { after: 'blocks2', when: { all: [{ f: 'cJoanne', is: true }, { f: 'ruth', is: 'none' }] }, text: 'You told her about the bill. It’s for the next one, not her mother.' },
      { after: 'ruth', when: { f: 'ruth', is: 'ask' }, text: 'She told you not to put her mother’s name on the bill.' },
      { after: 'ruth', when: { f: 'ruth', is: 'use' }, text: 'She called Luis, and not you, about the photograph.' },
    ],
  },
  {
    name: 'Teresa Boyle', match: ['Teresa Boyle', 'Teresa'],
    is: 'The nurse who told the Ledger that “the AI overrode us.”',
    notes: [
      { after: 'nurse', text: 'She pressed Deny twice, and the system moved the patient down anyway.' },
      { after: 'nurse', when: { f: 'nurse', is: 'owner' }, text: 'She read the two duties you added, and said, “That’s it.”' },
      { after: 'nurse', when: { f: 'nurse', is: 'ban' }, text: 'She says nobody reads the approvals on a normal night.' },
      { after: 'nurse', when: { f: 'nurse', is: 'story' }, text: 'You suggested going on camera. She’s worried about her job.' },
    ],
  },
  {
    name: 'Channel 9', match: ['Channel 9'],
    is: 'The TV station that has the Senator on live at five on January 4.',
  },
  {
    name: 'The Harlan Ledger', match: ['Ledger'],
    is: 'The local paper back home. It broke the story about the hospital.',
    notes: [
      { after: 'watching', when: { not: { f: 'after', is: 'now' } }, text: 'It got its own copy of the memo by eight on January 7.' },
      { after: 'ticket', text: 'Its reporter sent you Corvane’s support ticket on January 28.' },
    ],
  },
  {
    name: 'Tamarack Valley Health', match: ['Tamarack Valley Health', 'Tamarack'],
    is: 'The hospital network back home where transfers ran late over the holiday weekend.',
    notes: [
      { after: 'phone', when: { f: 'ticket', is: 'none' }, text: 'A memo says it turned off the nurse approval step. That’s unconfirmed.' },
      { after: 'ticket', text: 'It turned off the nurse approval step after asking Corvane’s support desk.' },
      { after: 'nurse', text: 'Larkspur warned it about old bed counts, at a former employee’s email address.' },
    ],
  },
  {
    name: 'Corvane Systems', match: ['Corvane Systems', 'Corvane'],
    is: 'The company that sells Larkspur to hospitals. It doesn’t make the AI model inside.',
    notes: [
      { after: 'ticket', text: 'Its support desk told the hospital many customers turn the approval step off.' },
      { after: 'nurse', when: { f: 'advice', is: 'letter' }, text: 'It kept its records because the Senator’s letter asked it to.' },
      { after: 'nurse', when: { not: { f: 'advice', is: 'letter' } }, text: 'It clears old files every thirty days, so some records are gone.' },
    ],
  },
  {
    name: 'Wexmoor AI', match: ['Wexmoor AI', 'Wexmoor'],
    is: 'The company that made the AI model Larkspur runs on. It didn’t sell Larkspur.',
    notes: [
      { after: 'line', when: { f: 'line', is: 'named' }, text: 'The Senator blamed it by name on Channel 9, using your line.' },
      { after: 'statement', text: 'It says its model “performed as designed.” It doesn’t mention Corvane.' },
      { after: 'review', when: { f: 'line', is: 'named' }, text: 'The state says its model responded as expected to what it was given.' },
    ],
  },
  {
    name: 'Larkspur', match: ['Larkspur'],
    is: 'The hospital’s scheduling system. It ranks patients waiting to be moved, using Wexmoor’s model.',
    notes: [
      { after: 'memo', text: 'Nineteen other hospitals in the state use it.' },
      { after: 'nurse', text: 'It warned the hospital that its bed counts looked out of date.' },
    ],
  },
  {
    name: 'State health department', match: ['State health department', 'state health department'],
    is: 'The agency back home whose job is to review what happened at the hospital.',
    notes: [
      { after: 'blocks', when: { all: [{ f: 'bState', is: true }, { f: 'nurse', is: 'none' }] }, text: 'It can require the logs, whatever the contract says. That takes months.' },
      { after: 'blocks', when: { all: [{ f: 'bState', is: true }, { f: 'advice', is: 'none' }] }, text: 'Its lawyer wants everybody asked, in writing, to keep the logs.' },
      { after: 'review', text: 'It says the delay “possibly contributed” to a death.' },
    ],
  },
  {
    name: 'Health department in Washington', match: ['health department in Washington'],
    is: 'The federal agency whose staff would have to read the reports.',
    notes: [
      { after: 'blocks2', when: { f: 'cAgency', is: true }, text: 'They have four people, so you narrowed what has to be reported.' },
      { after: 'blocks2', when: { f: 'cAgency', is: true }, text: 'They asked you not to say they support the bill.' },
    ],
  },
  {
    name: 'The hospital association', match: ['hospital association'],
    is: 'The group that speaks for hospitals when lawmakers are writing rules.',
    notes: [
      { after: 'decide', when: { f: 'mOthers', is: true }, text: 'It won’t tell the Senator how many hospitals had the check off.' },
      { after: 'price', when: { any: [{ f: 'conf', is: 'public' }, { f: 'cAddis', is: false }] }, text: 'It opposes the bill, with eleven names from Senator Carraway’s state.' },
    ],
  },
  {
    name: 'Glenn Addis', match: ['Glenn Addis', 'Addis'],
    is: 'He speaks for the hospital association, and he used to run a hospital.',
    notes: [
      { after: 'secret', when: { f: 'conf', is: 'secret' }, text: 'You agreed to keep reports confidential. He promised a letter of support.' },
      { after: 'secret', when: { f: 'conf', is: 'split' }, text: 'He won’t support the bill, but he said he won’t fight it.' },
      { after: 'secret', when: { f: 'conf', is: 'public' }, text: 'You wanted reports public, so his forty hospitals oppose the bill.' },
    ],
  },
  {
    name: 'Margaret Dunn', match: ['Margaret Dunn', 'Dunn'],
    is: 'The Senate lawyer drafting your bill. She asks questions, and the choices are yours.',
    notes: [
      { after: 'want', when: { f: 'spec', is: 'page' }, text: 'She liked that you’d listed what wasn’t decided yet.' },
      { after: 'inbox', when: { f: 'late', is: true }, text: 'You sent the draft back to her in March, for two more weeks.' },
    ],
  },
  {
    name: 'Legislative Counsel', match: ['lawyers who draft bills', 'drafting lawyers', 'Senate’s own lawyers'],
    is: 'The Senate’s own lawyers, who write the text of bills. Individual senators wait at the back.',
  },
  {
    name: 'Senator Carraway', match: ['Senator Carraway', 'Sen. Carraway', 'Carraway'],
    is: 'A senator in the majority, on the Health Committee, who talks mostly about rural hospitals.',
    notes: [
      { after: 'soft', when: { f: 'soft', is: 'list' }, text: 'He learned from the Ledger that he supported your bill.' },
      { after: 'price', when: { any: [{ f: 'keep', is: 'money' }, { f: 'keep', is: 'name' }] }, text: 'He’s the lead sponsor now, and your Senator is second.' },
      { after: 'price', when: { f: 'keep', is: 'lead' }, text: 'He signed on second. He’ll vote for it, but he won’t push it.' },
    ],
  },
  {
    name: 'Jonah Reyes', match: ['Jonah Reyes', 'Jonah'],
    is: 'Senator Carraway’s health aide. He’s 26, and he can’t say yes for his boss.',
    notes: [
      { after: 'blocks2', when: { f: 'cCarraway', is: true }, text: 'His boss needs something he can say in a diner, and no money.' },
      { after: 'soft', when: { f: 'soft', is: 'list' }, text: 'Your headline left him wondering if he still had a job.' },
      { after: 'soft', when: { f: 'soft', is: 'alone' }, text: 'He said his boss had wanted to be there at the start.' },
    ],
  },
  {
    name: 'Senator Miriam Tate', match: ['Senator Tate', 'Sen. Tate'],
    is: 'The senator behind the big AI bill, which is in the Commerce Committee.',
    notes: [
      { after: 'blocks2', when: { f: 'cTate', is: true }, text: 'You went to her office. They filed Harlan under “health.”' },
      { after: 'study', when: { f: 'tate', is: 'words' }, text: 'Her office said no to “or deployer,” but they saw the gap.' },
      { after: 'study', when: { f: 'tate', is: 'pass' }, text: 'Your senator turned down the hospital study her office offered.' },
    ],
  },
  {
    name: 'The big AI bill', match: ['American Frontier AI Act', 'big AI bill', 'Tate bill', 'the big bill'],
    is: 'The AI bill everyone expects this spring. It covers companies that train the very largest models.',
    notes: [
      { after: 'decide', text: 'It wouldn’t have covered Corvane or the hospital in Harlan.' },
      { after: 'decide', when: { f: 'advice', is: 'cosponsor' }, text: 'You advised putting the Senator’s name on it in January.' },
      { after: 'study', when: { f: 'tate', is: 'take' }, text: 'It now has section 22, a study of AI in rural hospitals.' },
    ],
  },
  {
    name: 'Safe Systems Fund', match: ['Safe Systems Fund', 'The Fund'],
    is: 'An outside group that wrote a ready-made AI bill, and pays for fellowships in Congress.',
    notes: [
      { after: 'want', when: { f: 'spec', is: 'draft' }, text: 'It pays for Wen’s fellowship. You sent its bill to the drafting lawyers.' },
    ],
  },
  {
    name: 'Rural Care Technology Act', match: ['Rural Care Technology Act'],
    is: 'The name Senator Carraway wants on a hospital AI bill.',
  },
  {
    name: 'Ruth’s Law', match: ['RUTH’S LAW'],
    is: 'Rosa’s idea for what people should call the bill.',
    notes: [
      { after: 'ruth', when: { f: 'ruth', is: 'use' }, text: 'It went out before Joanne Amsel had heard about it.' },
      { after: 'ruth', when: { f: 'ruth', is: 'ask' }, text: 'Joanne Amsel said no to the name, and Rosa deleted it.' },
      { after: 'ruth', when: { f: 'ruth', is: 'drop' }, text: 'You dropped it without asking Joanne Amsel.' },
    ],
  },
  {
    name: 'Ethics Committee', match: ['Ethics Committee'],
    is: 'The Senate committee staff can call to ask what the conflict-of-interest rules allow.',
  },
  {
    name: 'Health Committee', match: ['Health Committee', 'Health'],
    is: 'The Senate committee that handles hospitals and public health.',
    notes: [
      { after: 'home', when: { f: 'home', is: 'health' }, text: 'Your bill goes here, because its penalty is a public health duty.' },
    ],
  },
  {
    name: 'Finance Committee', match: ['Finance Committee', 'Finance'],
    is: 'The Senate committee that handles taxes, trade and Medicare.',
    notes: [
      { after: 'home', when: { f: 'home', is: 'finance' }, text: 'Your bill goes here, because the penalty is Medicare money.' },
    ],
  },
  {
    name: 'Commerce Committee', match: ['Commerce'],
    is: 'The Senate committee that handles the Federal Trade Commission. It also has the big AI bill.',
    notes: [
      { after: 'home', when: { f: 'home', is: 'commerce' }, text: 'Your bill goes here, because the FTC would enforce it.' },
    ],
  },
  {
    name: 'Judiciary Committee', match: ['Judiciary'],
    is: 'The Senate committee that handles courts and lawsuits. A bill mostly about letting people sue goes there.',
    notes: [
      { after: 'home', when: { f: 'home', is: 'judiciary' }, text: 'Your bill probably goes here, because it lets families sue.' },
    ],
  },
  {
    name: 'Agriculture and Small Business', match: ['Agriculture and Small Business'],
    is: 'The two committees your Senator sits on. Neither one handles hospitals or software.',
  },
  {
    name: 'The spending committee', match: ['spending committee'],
    is: 'The Senate committee that decides, every year, which programs actually get money.',
    notes: [
      { after: 'blocks2', when: { f: 'cMoney', is: true }, text: 'You filled in the form asking it to fund your bill.' },
      { after: 'price', when: { f: 'cMoney', is: false }, text: 'Nobody asked it to fund your bill. You’d missed Priya’s February cutoff.' },
    ],
  },
  {
    name: 'Federal Trade Commission', match: ['Federal Trade Commission', 'FTC'],
    is: 'The federal agency that goes after companies for unfair practices. It mostly can’t touch nonprofits.',
  },
  {
    name: 'Medicare', match: ['Medicare'],
    is: 'Federal health insurance, mostly for people over 65. Hospitals depend on what it pays them.',
  },
  {
    name: 'Leadership', match: ['Leadership', 'leadership'],
    is: 'The senators in charge of a party in the Senate. They push the bills they want passed.',
    notes: [
      { after: 'decide', text: 'In January they wanted your Senator’s name on the big AI bill.' },
      { after: 'decide', when: { f: 'advice', is: 'cosponsor' }, text: 'They said they’d circle back about hospitals, and didn’t name a section.' },
    ],
  },
  {
    name: 'Majority', match: ['majority'],
    is: 'The party with more seats. It picks the committee chairs and decides what gets a vote.',
  },
  {
    name: 'Minority', match: ['minority'],
    is: 'The party with fewer seats, which is your Senator’s. It can’t schedule anything on its own.',
  },
  {
    name: 'The floor', match: ['the floor', 'floor speech'],
    is: 'The Senate chamber, where senators speak and vote. Being “on the floor” means being in there.',
  },
  {
    name: 'Cosponsorship', match: ['cosponsorships'],
    is: 'Adding a senator’s name to someone else’s bill, to show support for it.',
  },
  {
    name: 'Sponsor', match: ['lead sponsor', 'sponsor'],
    is: 'A bill has one sponsor, the senator who leads it. Everyone else who signs on is a cosponsor.',
  },
  {
    name: 'Committee vote', match: ['committee vote'],
    is: 'The vote on whether a committee sends a bill on to the full Senate.',
  },
  {
    name: 'Authorizes', match: ['authorizes', 'permission to spend'],
    is: 'A bill that authorizes money allows it to be spent. It doesn’t provide any.',
  },
  {
    name: 'Funding request', match: ['funding request', 'Funding requests'],
    is: 'A form asking the spending committee to put money behind something this year.',
    notes: [
      { after: 'blocks2', when: { f: 'cMoney', is: true }, text: 'You filed yours in February.' },
    ],
  },
  {
    name: 'Public health duty', match: ['public health duty'],
    is: 'Something health law says you must do, with a fine if you don’t.',
  },
  {
    name: 'Model bill', match: ['model bill'],
    is: 'Ready-made text an outside group writes, hoping a senator will introduce it.',
  },
  {
    name: 'Frontier model', match: ['frontier model'],
    is: 'One of the largest, most capable AI models. Only a few companies train them.',
  },
  {
    name: 'Deployer', match: ['deployer'],
    is: 'Whoever puts an AI system to work, such as a hospital.',
  },
  {
    name: 'Fellow', match: ['fellowships', 'fellowship', 'fellows', 'fellow'],
    is: 'Someone who works in a Senate office for a while, usually paid by an outside group.',
  },
  {
    name: 'Approval step', match: ['nurse approval step', 'approval step'],
    is: 'The point where a nurse has to say yes before Larkspur changes a transfer.',
    notes: [
      { after: 'nurse', text: 'Staff weren’t told it was off. The Deny button stayed on the screen.' },
    ],
  },
  {
    name: 'The 2023 grant', match: ['rural health technology grant', 'the grant letter', 'the grant'],
    is: 'Money the Senator supported in 2023. Tamarack used part of it to buy Larkspur.',
    notes: [
      { after: 'decide', when: { f: 'mGrant', is: true }, text: 'Channel 9 asked about her letter, and she’d had two days to think.' },
      { after: 'decide', when: { f: 'mGrant', is: false }, text: 'Channel 9 asked about her letter. It wasn’t on the page you gave her.' },
    ],
  },
  {
    name: 'Broadband letter', match: ['broadband letter', 'Broadband memo'],
    is: 'A letter about internet access, from the members of Congress who represent your state.',
  },
  {
    name: 'Export controls', match: ['Export controls', 'export controls'],
    is: 'Rules on which technology, including advanced chips, can be sold to other countries.',
  },
  {
    name: 'Farm loan office', match: ['farm loan office'],
    is: 'An office in Harlan that handles loans for farmers.',
    notes: [
      { after: 'blocks2', when: { f: 'cFarm', is: true }, text: 'You wrote four letters, and it got six more months.' },
      { after: 'blocks2', when: { f: 'cFarm', is: false }, text: 'You had no slot for it. It was due to close February 26.' },
    ],
  },
]
