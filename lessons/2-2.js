lesson({
  id: '2.2',
  title: 'Threat actors and motivations',
  short: 'Threat actors',
  objective: 'Describe common threat actors and motivations.',
  mins: 9,
  big: 'Attackers are people with goals and budgets. Once you know who is likely to come after you and what they want, you can guess what they will try and how long they will keep trying.',
  goals: [
    'Compare attackers by access, money, and skill',
    'Recognize the eight actors the exam uses',
    'Connect an attack to its most likely motive',
    'Decide which actors matter most to a given organization'
  ],
  read: `
## Three things that set attackers apart

: Internal or external | An insider already has an account, a badge, and knowledge of your systems. An outsider must first find a way in.
: Resources and funding | Money buys time, tools, skilled people, and unknown flaws to exploit. A government or a big ransomware gang can outspend most defenders.
: Sophistication and capability | This runs from copying a script off the internet to writing custom malware and hiding for months.

[[fig:map]]

The map is a rough guide. A competitor might hire experts, and an insider might be a skilled engineer. Insiders are dangerous mostly because of their **access**, whatever their skill.

## The eight threat actors

| Actor | Who they are and what they do | What usually drives them |
|---|---|---|
| State-sponsored | Government teams or groups a government pays. Patient and well equipped. Often behind an **advanced persistent threat (APT)**, a long campaign that stays hidden. | Espionage, politics, influence, disruption |
| Organized crime | Criminal businesses with specialists, help desks, and partners. Ransomware, fraud, stolen data for sale. | Money, extortion |
| Terrorist | Groups that want to cause fear, possibly by hitting power, water, or hospitals. | Ideology, fear and chaos |
| Hacktivist | Activists who hack for a cause: defaced websites, denial of service, leaked documents. | Ideology, politics, attention |
| Competitor | A rival business after designs, prices, or customer lists. | Intellectual property, money |
| Malicious insider | A current or former employee, contractor, or partner who abuses real access. | Revenge, money |
| Accidental insider | Someone who causes harm by mistake, such as emailing a file to the wrong person or leaving cloud storage open. | None. It was an error. |
| Unskilled attacker | Uses tools written by others without really understanding them. Once called a "script kiddie." Still a danger to unpatched systems. | Curiosity, bragging rights |

:::mix Easy to mix up
**Hacktivists** and **terrorists** both act on beliefs. A hacktivist wants attention for a cause. A terrorist wants fear and real-world harm.
**Organized crime** and **state-sponsored** groups can both be highly skilled. Follow the money: criminals want to get paid, while states usually want secrets or influence and prefer that you never notice.
:::

## Motivations on the exam

: Financial | Money, taken directly or made by selling data or access.
: Extortion | "Pay us, or we leak it, lock it, or keep attacking."
: Espionage | Secretly collecting government or business information.
: Intellectual property | Stealing designs, formulas, or source code.
: Influence | Shaping opinions, elections, or decisions, often with false information.
: Political | Helping or punishing a government or policy.
: Ideological | Acting on a belief system or cause.
: Fear and chaos | Frightening and disrupting people, with no interest in profit.
: Revenge | Getting back at an employer or a person.
: Notoriety | Fame and reputation in a community.
: General curiosity | "Can I get in?" Exploring with no clear goal.
: Ethical | Authorized hacking to find and fix flaws. Penetration testers and bug bounty hunters work here.

:::tip Exam tip
Read the scenario for what the attacker **did after getting in**. Files encrypted with a payment demand means extortion. Files copied quietly for a year means espionage. A homepage replaced with a slogan means ideology. Files deleted the day someone was fired means revenge.
:::

## Turning this into defense: threat modeling

**Threat modeling** means matching likely actors to your organization. A coffee shop should worry about crime groups and careless mistakes. A defense contractor has to plan for patient, well-funded spies. A school has to plan for ransomware gangs, curious students, and rushed staff.

:::case Same tool, different actor
Two companies are both hit by a flood of traffic. The first gets a note: "Send payment or it continues." The second sees a social media post: "Shut down until you stop testing on animals." The attack is the same. The first is **organized crime** with a motive of **extortion**. The second is a **hacktivist** with an **ideological** motive.
:::

:::why Why this matters
Money for security is limited. Knowing whether your real problem is ransomware, curious students, careless staff, or a foreign government tells you where to spend it first.
:::
`,
  figs: [
    {
      id: 'map', title: 'Who has the money and the skill?',
      cap: 'A rough map of threat actors by resources and sophistication.',
      svg: (() => {
        const X = v => 60 + v * 5.8, Y = v => 356 - v * 3.3;
        let o = B(58, 14, 612, 344, '', 'card', { r: 14 }) + A([[58, 358], [674, 358]], { c: 'ink2' }) + A([[58, 358], [58, 8]], { c: 'ink2' });
        o += T(364, 384, 'More sophisticated', { w: 700, z: 16 }) + T(24, 186, 'More money and people', { w: 700, z: 16, r: -90 });
        const p = [['Unskilled attacker', 10, 10, 'card'], ['Accidental insider', 17, 27, 'tint'], ['Hacktivist', 43, 24, 'card'], ['Malicious insider', 50, 41, 'tint'], ['Terrorist', 43, 58, 'card'], ['Competitor', 68, 60, 'card'], ['Organized crime', 79, 77, 'line'], ['State-sponsored', 87, 95, 'navy']];
        p.forEach(([n, x, y, k]) => { const w = 34 + n.length * 7.6, cx = Math.min(X(x) + 30, 662 - w / 2); o += B(cx - w / 2, Y(y) - 19, w, 38, n, k, { r: 19, z: 15.5, pad: 4, sw: 2.5 }); });
        o += B(78, 28, 150, 54, 'Shaded violet:\nalready inside', 'tint', { z: 14.5 });
        return SVG(690, 398, 'A map with sophistication across and resources up. Unskilled attackers are lowest. State-sponsored groups are highest, followed by organized crime.', o);
      })(),
      how: [
        'Moving right means more skill. Moving up means more money, people, and time.',
        'The top right corner is the hardest to stop. State-sponsored groups and organized crime have both.',
        'The two shaded actors are insiders. Skill is not what makes them dangerous. They already have a way in.'
      ],
      check: ['Why can an unskilled attacker still take down a business?', 'Ready-made tools work well against systems that are missing patches or use weak passwords. The attacker needs only one easy target.']
    },
    {
      id: 'motive', title: 'Who wants what?',
      svg: (() => {
        const cols = ['Money', 'Secrets', 'A cause', 'Fear, chaos', 'Fame, fun', 'Revenge'], rows = [['State-sponsored', 0, 1, 1, 1, 0, 0], ['Organized crime', 1, 0, 0, 0, 0, 0], ['Terrorist', 0, 0, 1, 1, 0, 0], ['Hacktivist', 0, 0, 1, 0, 1, 0], ['Competitor', 1, 1, 0, 0, 0, 0], ['Malicious insider', 1, 0, 0, 0, 0, 1], ['Unskilled attacker', 0, 0, 0, 0, 1, 0]];
        const cx = i => 206 + i * 86; let o = '';
        cols.forEach((c, i) => { o += T(cx(i), 18, c, { z: 15, w: 700 }); });
        rows.forEach((r, j) => { const y = 38 + j * 44; o += B(2, y, 676, 40, '', j % 2 ? 'plain' : 'card', { r: 10, sw: 1 }) + T(16, y + 20, r[0], { a: 'start', z: 16, w: 650 }); r.slice(1).forEach((v, i) => { o += v ? C(cx(i), y + 20, 11, 'line') : C(cx(i), y + 20, 4, 'plain', null, { f: 'var(--rule)', stroke: 'none' }); }); });
        o += B(2, 352, 676, 44, 'Accidental insider: no motive at all. It was a mistake.', 'ghost', { r: 10, z: 16, w: 650 });
        return SVG(680, 400, 'A grid of actors and motives. State-sponsored: secrets, a cause, chaos. Organized crime: money. Terrorist: cause and fear. Hacktivist: cause and fame. Competitor: money and secrets. Malicious insider: money and revenge. Unskilled attacker: fame and fun.', o);
      })(),
      how: [
        'Pick a row to see one actor. A large dot marks a usual motive.',
        'Pick a column to work backward. If a scenario says the attacker wanted money, three rows are left.',
        'Then use another clue to choose. Inside access points to an insider. Stolen designs point to a competitor.'
      ],
      check: ['An attack is clearly about a cause. Three actors fit. What clue would you look for next?', 'What they did with the access. Quiet spying suggests a state, physical harm and fear suggest a terrorist group, and a public message suggests a hacktivist.']
    }
  ],
  videos: ['KQjXBidMuKY', 'p03_RAwWgcI'],
  watchFor: [
    'Which actors are internal and which are external',
    'How long an advanced persistent threat can stay hidden',
    'What makes an insider hard to detect',
    'Which actors have the most funding'
  ],
  activity: {
    title: 'Who did it, and why?',
    intro: 'Investigators care about who and why because it predicts what comes next. Read the clues and make the call.',
    parts: [
      {
        kind: 'sort', title: 'Name the actor and the motive', n: 10,
        ask: [{ label: 'Who is the most likely actor?', opts: ['State-sponsored', 'Organized crime', 'Hacktivist', 'Competitor', 'Malicious insider', 'Accidental insider', 'Unskilled attacker'] },
          { label: 'What is the main motive?', opts: ['Money or extortion', 'Espionage', 'Ideology', 'Trade secrets', 'Revenge', 'Curiosity or fame', 'None, a mistake'] }],
        cards: [
          ['A city\'s files are encrypted. A note demands payment and offers a "customer support" chat.', ['Organized crime', 'Money or extortion'], 'Ransomware with a help desk is a criminal business.'],
          ['For 14 months, someone quietly copies emails from a foreign ministry. Nothing is damaged, and the malware was written just for this target.', ['State-sponsored', 'Espionage'], 'Patience, custom tools, and government secrets point to a state.'],
          ['An oil company\'s homepage is replaced with a message about climate change.', ['Hacktivist', 'Ideology'], 'A public message for a cause is hacktivism.'],
          ['The day after being let go, an administrator uses a login nobody turned off and deletes the virtual servers.', ['Malicious insider', 'Revenge'], 'Former employees with working access count as insiders, and the timing gives the motive.'],
          ['A nurse emails a patient list to the wrong clinic.', ['Accidental insider', 'None, a mistake'], 'There was no intent to do harm. Mistakes like this are very common.'],
          ['A teenager downloads a ready-made tool, breaks into a school web page, and posts a screenshot to impress friends.', ['Unskilled attacker', 'Curiosity or fame'], 'Someone else\'s tool plus bragging is the classic sign.'],
          ['A rival phone maker is caught paying for stolen design files two weeks before a product launch.', ['Competitor', 'Trade secrets'], 'A business rival after designs is stealing intellectual property.'],
          ['A payroll clerk sells coworkers\' tax records to a buyer online.', ['Malicious insider', 'Money or extortion'], 'The clerk used real access on purpose and did it for cash.'],
          ['An engineer leaves a cloud storage bucket open to the public while testing.', ['Accidental insider', 'None, a mistake'], 'A misconfiguration by staff is an unintentional insider threat.'],
          ['A group floods a clothing brand\'s website and says it will not stop until the brand changes its labor practices.', ['Hacktivist', 'Ideology'], 'The demand is about a cause. A criminal group would ask for payment.'],
          ['Attackers slip into a power company and do nothing visible. They only map the control systems and keep a way back in.', ['State-sponsored', 'Espionage'], 'Quiet positioning in critical infrastructure is typical of a state-sponsored APT.'],
          ['Stolen card numbers from 40 restaurants appear for sale in bulk.', ['Organized crime', 'Money or extortion'], 'Theft at scale for resale is a business model.']
        ]
      },
      {
        kind: 'cases', title: 'Who should they worry about most?',
        cases: [
          { scene: '**Maple Street Dental** has 9 employees, one server, and patient billing records. It runs older software and has no security staff.', q: 'Which actor should be first on its list?', a: ['Organized crime', 'State-sponsored', 'Terrorist', 'Competitor'], why: 'Small offices with weak defenses and records worth ransoming are regular ransomware targets. The other actors have little reason to pick a small dental office.' },
          { scene: '**Aerodyne Labs** designs guidance parts for military drones. Its engineers often travel to international trade shows.', q: 'Which actor should shape its defenses the most?', a: ['State-sponsored', 'Unskilled attacker', 'Hacktivist', 'Accidental insider'], why: 'Military designs attract governments with time and money. Everyday mistakes still matter, but the hardest and most likely determined attacker is a state-sponsored group.' },
          { scene: '**Harbor Middle School** gives laptops to 600 students. Last year there were 31 incidents. Most were guessed teacher passwords, blocked games, and staff opening bad links.', q: 'Which pair explains most of those incidents?', a: ['Curious unskilled insiders and accidental insiders', 'State-sponsored groups and competitors', 'Terrorists and hacktivists', 'Organized crime and competitors'], why: 'Guessed passwords and blocked games point to curious students, and opened links point to staff mistakes. Ransomware gangs also target schools, so the school should plan for them too.' },
          { scene: '**GreenLeaf Foods** plans to announce that it is closing two plants. A database administrator with full access will lose their job. HR plans to tell them on Friday and turn off accounts "sometime next week."', q: 'What is the biggest risk, and what should change?', a: ['A malicious insider. Remove access at the moment they are told.', 'A hacktivist. Buy protection against denial of service.', 'A competitor. Encrypt the company website.', 'An unskilled attacker. Hide the server names.'], why: 'An upset person with working access is a serious risk. Offboarding should turn off accounts at the same time as the conversation.' }
        ]
      }
    ]
  },
  terms: [
    ['State-sponsored actor', 'A government team or a group funded by one. Patient, skilled, and well funded.'],
    ['Advanced persistent threat (APT)', 'A long, hidden campaign by a skilled and well-funded group.'],
    ['Organized crime', 'Criminal businesses that attack for money, often with ransomware.'],
    ['Hacktivist', 'Someone who hacks to promote a cause.'],
    ['Terrorist', 'An actor who wants to cause fear and disruption for ideological reasons.'],
    ['Competitor', 'A rival business seeking designs, prices, or customer lists.'],
    ['Malicious insider', 'A current or former trusted person who abuses real access.'],
    ['Accidental insider', 'A trusted person who causes harm by mistake.'],
    ['Unskilled attacker', 'Someone who uses ready-made tools without deep understanding.'],
    ['Extortion', 'Demanding payment under threat of harm, such as leaking files.'],
    ['Espionage', 'Secretly gathering government or business information.'],
    ['Threat modeling', 'Working out which actors are likely to target you and how.']
  ],
  quiz: [
    {
      q: 'Malware that has never been seen before sits quietly on a defense ministry\'s network for a year, sending out small amounts of data at night. Which actor is most likely?',
      a: ['State-sponsored', 'Unskilled attacker', 'Hacktivist', 'Organized crime'],
      why: 'Custom malware, patience, stealth, and a government target all point to a state-sponsored APT. Organized crime usually wants a quick payout.'
    },
    {
      q: 'What makes a malicious insider harder to stop than most outsiders?',
      a: ['They already have authorized access and know the systems', 'They always have advanced hacking skills', 'They have more funding than other actors', 'They always work together with a foreign government'],
      why: 'Insiders start with accounts, badges, and knowledge. Many have no special hacking skill at all.'
    },
    {
      q: 'A group defaces a fur company\'s website with photos of animals and a list of demands about how it treats them. What is the motivation?',
      a: ['Ideological', 'Financial', 'Espionage', 'Revenge'],
      why: 'The group is acting on a belief and wants attention for a cause. No money was requested, and nothing suggests a personal grudge.'
    },
    {
      q: 'An employee uploads a spreadsheet of customer data to a public website, thinking it was a private folder. How should this be classified?',
      a: ['Accidental insider threat', 'Malicious insider threat', 'Unskilled attacker', 'Competitor'],
      why: 'The person is trusted and made a mistake. There was no intent to do harm.'
    },
    {
      q: 'Which **two** attributes best separate an unskilled attacker from a state-sponsored one?', n: 2,
      a: ['Level of sophistication', 'Resources and funding', 'Whether they are external', 'Whether they use the internet'],
      why: 'Both are external and both use the internet. The gap is in skill and in the money, time, and people behind them.'
    },
    {
      q: 'After breaking in, attackers threaten to publish a law firm\'s client files unless they are paid. Which motivation fits **best**?',
      a: ['Extortion', 'Espionage', 'Notoriety', 'Influence'],
      why: 'A threat plus a demand for payment is extortion. Spies would want to stay hidden rather than announce themselves.'
    }
  ],
  exam: [
    {
      q: 'A company learns that a former contractor\'s account was used last night to delete source code. The contract ended badly three weeks ago. Which **two** facts describe this actor?', n: 2,
      a: ['Malicious insider', 'Likely motivated by revenge', 'Advanced persistent threat', 'Likely motivated by influence'],
      why: 'A former contractor with working access is an insider threat, and the bad ending suggests revenge. Destroying code in one night is loud, which does not fit a stealthy APT.'
    },
    {
      q: 'Before an election, thousands of fake accounts spread false stories to push voters toward one candidate. Which motivation does this show?',
      a: ['Influence', 'Extortion', 'General curiosity', 'Intellectual property theft'],
      why: 'The goal is to shape opinions and decisions, usually with false information. Nobody is being asked for money.'
    },
    {
      q: 'A tester finds a flaw in a bank\'s app, reports it through the bank\'s bug bounty program, and is paid. Which motivation category does the exam use for this person?',
      a: ['Ethical', 'Extortion', 'Hacktivism', 'Notoriety'],
      why: 'The testing was authorized and the goal was to get the flaw fixed. Being paid through an official program does not make it extortion.'
    },
    {
      q: 'Match each clue to the most likely threat actor.',
      match: [['Attack kit bought online, aimed at random unpatched sites', 'Unskilled attacker'], ['Ransom demand with a payment deadline', 'Organized crime'], ['Bidding data copied just before a contract is awarded', 'Competitor'], ['Plan to shut off a region\'s water to spread fear', 'Terrorist']],
      extra: ['Hacktivist'],
      why: 'Ready-made kits suggest low skill, ransom means crime for profit, bid data helps a rival, and causing fear through critical services is terrorism.'
    },
    {
      q: 'Which organization has the **most** reason to plan for a well-funded actor that will spend years trying to stay hidden?',
      a: ['A company that builds satellite communication systems for the military', 'A neighborhood bakery that takes cake orders through an online form', 'A local gym that keeps its member list in a small cloud database', 'A one-person photography business that sells prints on the web'],
      why: 'Military technology attracts state-sponsored groups. The others are more likely to face opportunistic crime and simple mistakes.'
    }
  ]
});
