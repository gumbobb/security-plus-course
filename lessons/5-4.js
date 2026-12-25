lesson({
  id: '5.4',
  title: 'Security compliance',
  short: 'Compliance',
  objective: 'Summarize elements of effective security compliance.',
  mins: 12,
  big: 'Some security rules are your own idea. Others come from a law, a contract, or a regulator, and breaking them has a price. This stop explains how a company proves that it follows the rules, what happens when it does not, and which rights people have over their own data.',
  goals: [
    'Match the major laws and standards with the data they protect',
    'Tell due diligence from due care, and attestation from acknowledgement',
    'Tell a data controller from a data processor',
    'Decide what to do with privacy requests and legal holds'
  ],
  read: `
## Following the rules, and proving it

**Compliance** means meeting the requirements that come from laws, contracts, and your own policies, **and being able to prove it**. The second half matters. If you cannot show evidence, an auditor has to treat the control as if it did not exist.

Being compliant is not the same as being secure. A car can pass its yearly inspection and still be driven badly.

## Who makes the rules?

| Rule | What it protects |
|---|---|
| GDPR (European Union) | Personal data of people in the EU, even when the company is somewhere else |
| HIPAA (U.S.) | Health information |
| PCI DSS (worldwide) | Payment card data. It is an industry standard in contracts, not a law |
| SOX (U.S.) | Honest financial reports from public companies |
| GLBA (U.S.) | Customers' financial information at banks and lenders |
| FERPA (U.S.) | Student education records |
| COPPA (U.S.) | Information collected online from children under 13 |
| State laws (U.S.) | Every state has a breach notification law. Some, such as California's CCPA, also give people privacy rights |

## Compliance training and proof

Some rules require training for particular jobs. Anyone who touches regulated data learns **data handling**. Banks train people to notice **money laundering and terrorism financing (AML/CTF)**. Companies that work with governments or in other countries teach **anti-bribery** rules.

: Attestation | A formal statement that the controls are in place and working, made by management or by an outside party.
: Acknowledgement | One person confirms, "I have read this policy, and I agree."
: Compliance reports | Regular evidence for managers (internal) or for regulators and customers (external).
: Automated monitoring | Tools that check the settings all the time, not just before the audit.

[[fig:care]]

:::mix Easy to mix up
**Due diligence** is finding out. **Due care** is doing something about it. An **attestation** is about *controls* ("our systems are protected"). An **acknowledgement** is about a *person* ("I read the policy").
:::

## What it costs to break the rules

- **Fines:** under the GDPR, up to 20 million euros or 4 percent of worldwide yearly revenue, whichever is higher.
- **Legal trouble:** lawsuits, investigations, and sometimes criminal charges for individuals.
- **Reputation:** customers and partners stop trusting you.
- **Contracts:** partners can cancel, or ask for damages.
- **Sanctions:** a government limits or forbids certain business.
- **Loss of license:** you lose the right to do something, such as accepting payment cards.

## Privacy: people have rights over their data

[[fig:roles]]

: Data subject | The person whom the data describes.
: Controller | Decides **why** and **how** the data is used. Carries the main responsibility.
: Processor | Works with the data **for** the controller, and only as instructed.

[[fig:rights]]

: Right to be forgotten | "Erase what you have about me." The company must do it when it has no valid reason to keep the data.
: Data correction | "This is wrong. Please fix it."
: Processing restriction | "Keep it, but do not use it until this is settled."
: Processing prevention | "Stop using it for this," for example for advertising.

**Opt-in** means that nothing happens until the person says yes. **Opt-out** means that it happens until the person says no.

[[fig:opt]]

## When the lawyers call

[[fig:hold]]

: Legal hold | An order to keep everything that is related to a lawsuit or an investigation. It pauses all normal deletion.
: Legal order | A subpoena, a search warrant, or a court order. Send it to the legal team. Do not answer on your own.
: Data retention requirement | A law says how long a record must be kept, and sometimes how soon it must be deleted.

:::tip Exam tip
A **legal hold wins**. It beats the retention schedule, the full mailbox, and the manager who wants to clean up. If a question mentions a lawsuit and somebody is about to delete something, the answer is the legal hold.
:::

:::why Why this matters
Laws are written by lawyers and carried out by people like you. Security staff turn "protect the records" into real controls, and they hand over the evidence when an auditor asks. Knowing this language makes you useful in rooms where the budget is decided.
:::
`,
  figs: [
    {
      id: 'care', title: 'Due diligence and due care',
      cap: 'Regulators and judges ask about both.',
      svg: SVG(682, 172, 'Due diligence is finding out that 40 laptops are not encrypted. Due care is encrypting them by Friday.',
        B(4, 4, 306, 164, '', 'card') + PIC('doc', 46, 50, 'line', 1.2) + T(82, 36, 'Due diligence', { a: 'start', z: 19, w: 750, v: 'mid' }) + T(82, 62, 'Find out.', { a: 'start', z: 16, c: 'ink2', v: 'mid' }) + T(26, 122, '"We checked. 40 laptops are not encrypted."', { a: 'start', z: 16.5, w: 600, width: 264, v: 'mid' }),
        A([[316, 86], [366, 86]], { c: 'ink', w: 4 }),
        B(372, 4, 306, 164, '', 'good') + PIC('lock', 414, 50, 'good', 1.2) + T(450, 36, 'Due care', { a: 'start', z: 19, w: 750, v: 'mid' }) + T(450, 62, 'Act on it.', { a: 'start', z: 16, c: 'ink2', v: 'mid' }) + T(394, 122, '"All 40 were encrypted by Friday, and we saved the report."', { a: 'start', z: 16.5, w: 600, width: 264, v: 'mid' })),
      how: [
        'On the left, the company investigates and learns the truth.',
        'On the right, it does what a reasonable company would do with that knowledge, and keeps the proof.',
        'A company that only does the left half is in a worse position than before. Now it knew, and did nothing.'
      ],
      check: ['A report shows that the server room door does not lock. A year later, it still does not. What was missing?', 'Due care. The due diligence was done, because the problem was found. Nobody acted on it.']
    },
    {
      id: 'roles', title: 'Who decides, and who follows instructions?',
      svg: SVG(682, 276, 'A customer asks an online shop to delete data. The shop is the controller. It tells its email company, the processor, to delete the data too.',
        B(4, 60, 150, 134, '', 'card') + PIC('person', 79, 102, 'line', 1.3) + T(79, 150, 'Customer', { z: 17, w: 700 }) + T(79, 174, 'data subject', { z: 15, c: 'ink2' }),
        B(248, 34, 186, 186, '', 'tint') + PIC('building', 341, 78, 'line', 1.3) + T(341, 122, 'Online shop', { z: 17, w: 700 }) + T(341, 146, 'controller', { z: 15, c: 'ink2' }) + T(341, 186, 'Decides why and how. Stays responsible.', { z: 14.5, w: 600, width: 162, v: 'mid' }),
        B(528, 48, 150, 158, '', 'card') + PIC('mail', 603, 90, 'line', 1.3) + T(603, 130, 'Email company', { z: 17, w: 700 }) + T(603, 154, 'processor', { z: 15, c: 'ink2' }) + T(603, 182, 'Follows orders.', { z: 14.5, w: 600 }),
        A([[156, 102], [246, 102]], { c: 'ink' }) + T(201, 82, 'gives data', { z: 14.5 }) + A([[156, 156], [246, 156]], { c: 'line' }) + T(201, 178, '"Delete it"', { z: 14.5, w: 650 }),
        A([[436, 102], [526, 102]], { c: 'ink' }) + T(481, 82, 'instructions', { z: 14.5 }) + A([[436, 156], [526, 156]], { c: 'line' }) + T(481, 178, '"Delete it"', { z: 14.5, w: 650 }),
        B(248, 236, 430, 36, 'A contract sets the rules between these two', 'ghost', { z: 15 })),
      how: [
        'The customer gives data to the shop. The shop decides what it is used for, so it is the **controller**.',
        'The email company only sends the messages that the shop orders, so it is the **processor**.',
        'When the customer says "delete it," the shop must act, and it must pass the request on.'
      ],
      check: ['The email company is hacked, and the customer list is stolen. Whom will the customers and the regulator ask first?', 'The shop. The controller carries the main responsibility, although the processor has duties too.']
    },
    {
      id: 'rights', title: 'Four requests you should recognize',
      svg: (() => {
        const r = [['"Delete everything about me."', 'Right to be forgotten', 'Erase it, unless you must keep it.'], ['"My name is spelled wrong."', 'Data correction', 'Fix it.'], ['"This record is wrong. Do not use it until you have checked."', 'Processing restriction', 'Keep it, but leave it alone.'], ['"Stop using my data for ads."', 'Processing prevention', 'Stop that use.']];
        let o = '';
        r.forEach(([q, n, d], i) => { const y = 4 + i * 74; o += PIC('person', 30, y + 32, 'line', .95) + B(60, y, 268, 64, '', 'card') + T(74, y + 32, q, { a: 'start', z: 15.5, w: 600, width: 246, v: 'mid' }) + A([[330, y + 32], [362, y + 32]], { c: 'ink' }) + B(366, y, 312, 64, `${n}\n${d}`, 'tint', { z: 16.5, a: 'start', pad: 14 }); });
        return SVG(682, 292, 'Delete everything is the right to be forgotten. A wrong name is data correction. Do not use it until you have checked is a processing restriction. Stop using it for ads is processing prevention.', o);
      })(),
      how: [
        'On the left is what a person writes. Real people do not use the legal words.',
        'On the right is the name of the right, and what the company does.',
        'The third and fourth look alike. **Restriction** is a pause while something is checked. **Prevention** ends one kind of use.'
      ],
      check: ['A person writes, "I want you to forget me, but I still owe you two payments." Must the company delete everything today?', 'No. It has a valid reason to keep what it needs to collect the debt. It should delete the rest and explain why some data stays.']
    },
    {
      id: 'opt', title: 'Opt-in and opt-out',
      svg: (() => {
        const box = (x, on) => `<rect x="${x}" y="68" width="34" height="34" rx="8" style="fill:${on ? 'var(--fill)' : 'var(--card)'};stroke:var(--line);stroke-width:3"/>` + (on ? `<path d="M${x + 8} 86l7 8 12-16" style="fill:none;stroke:#fff;stroke-width:4;stroke-linecap:round;stroke-linejoin:round"/>` : '');
        return SVG(682, 178, 'With opt-in, the box starts empty and silence means no. With opt-out, the box starts checked and silence means yes.',
          B(4, 4, 330, 170, '', 'good') + T(24, 34, 'Opt-in', { a: 'start', z: 20, w: 750, v: 'mid' }) + box(24, 0) + T(72, 85, 'Send me offers by email', { a: 'start', z: 17, v: 'mid' }) + T(24, 140, 'The box starts empty.\nSilence means no.', { a: 'start', z: 16, w: 600, v: 'mid' }),
          B(348, 4, 330, 170, '', 'card') + T(368, 34, 'Opt-out', { a: 'start', z: 20, w: 750, v: 'mid' }) + box(368, 1) + T(416, 85, 'Send me offers by email', { a: 'start', z: 17, v: 'mid' }) + T(368, 140, 'The box starts checked.\nSilence means yes.', { a: 'start', z: 16, w: 600, v: 'mid' }));
      })(),
      how: [
        'Look at the box before anybody has touched it.',
        '**Opt-in** needs an action from the person. The GDPR expects this for many uses of data.',
        '**Opt-out** goes ahead until the person objects. It is common in U.S. marketing.'
      ],
      check: ['A website checks the "share my data with partners" box for you. Which model is it, and why is it a problem in the EU?', 'Opt-out. Under the GDPR, consent must be a clear action by the person, and a box that is already checked does not count.']
    },
    {
      id: 'hold', title: 'A legal hold stops the clock',
      svg: (() => {
        const row = (y, name) => T(4, y - 26, name, { a: 'start', z: 17, w: 720 });
        return SVG(682, 268, 'Normally an email is deleted after two years. With a legal hold, the deletion date passes and the email stays until the hold is released.',
          row(38, 'Normal retention') + B(4, 34, 420, 48, 'Kept for 2 years', 'tint', { z: 16 }) + A([[428, 58], [462, 58]], { c: 'ink' }) + B(466, 34, 126, 48, 'Deleted', 'card', { z: 16 }),
          row(150, 'With a legal hold') + B(4, 146, 420, 48, '', 'tint') + T(100, 170, 'Kept', { z: 16, w: 700, v: 'mid' }) + B(196, 146, 356, 48, '', 'navy') + T(310, 170, 'Legal hold: keep it all', { z: 16, w: 700, c: 'white', v: 'mid' }) + A([[555, 170], [574, 170]], { c: 'ink', h: 9 }) + B(576, 146, 102, 48, 'Deleted', 'card', { z: 16 }),
          LN(424, 92, 424, 142, { c: 'bad', w: 2.5, dash: '7 6' }) + LN(424, 152, 424, 188, { c: 'white', w: 2.5, dash: '7 6' }) + LN(424, 198, 424, 224, { c: 'bad', w: 2.5, dash: '7 6' }) + T(424, 244, 'Normal deletion date', { z: 15, w: 650, c: 'bad' }) + T(196, 214, 'Lawsuit begins', { z: 15, w: 600, c: 'ink2' }) + T(560, 214, 'Hold released', { z: 15, w: 600, c: 'ink2' }));
      })(),
      how: [
        'In the top row, an email follows the normal schedule and disappears after two years.',
        'In the bottom row, a lawsuit begins, and the dark bar covers the normal deletion date. The email must stay.',
        'Only the legal team can end the hold. After that, the normal rules apply again.'
      ],
      check: ['The automatic cleanup runs tonight, and a hold arrived this morning. What does IT have to do?', 'Stop the cleanup for everything that the hold covers, before tonight. Deleting it by accident can still bring a penalty.']
    }
  ],
  videos: ['IjJf4jLtONQ', 'WGXrbAh0LUI'],
  watchFor: [
    'Examples of what companies lost when they broke the rules',
    'How the speaker describes due care and due diligence',
    'Who is the controller and who is the processor in the payroll example',
    'Why the right to be forgotten is difficult for a company with many systems'
  ],
  activity: {
    title: 'Work in the privacy office',
    intro: 'You are covering for the privacy officer today. The inbox is already full.',
    parts: [
      {
        kind: 'cases', title: 'Answer the inbox',
        cases: [
          {
            scene: '"I closed my account two years ago, and I owe you nothing. Please delete everything that you have about me."',
            q: 'What do you do?',
            a: ['Erase the data, and tell your processors to erase their copies', 'Hide the account but keep the data', 'Explain that data can never be deleted', 'Ask the marketing team whether it still wants the data'],
            why: 'This is the right to be forgotten. There is no valid reason to keep the data, and the request also reaches the companies that work for you.'
          },
          {
            scene: '"Please delete all of my messages with your company at once." Then you notice a note on the file.', ex: 'NOTE FROM LEGAL: This customer filed a lawsuit against us on Monday.\nLegal hold on all records. Do not delete anything.',
            q: 'What do you do?',
            a: ['Keep everything, and let the legal team answer the request', 'Delete the messages, because the customer asked for it', 'Delete the messages, but keep a list of what you deleted', 'Wait until the lawsuit is over before you tell anyone'],
            why: 'A legal hold beats a deletion request. Destroying evidence can bring heavy penalties, so legal should handle the answer.'
          },
          {
            scene: '"Your report says that I missed a payment. That is wrong, and I can prove it. Please do not use my record until you have checked."',
            q: 'Which right is this person using?',
            a: ['Processing restriction', 'The right to be forgotten', 'Opt-in', 'Legal hold'],
            why: 'Keep the record, but do not use it while the facts are checked. If it is wrong, correct it.'
          },
          {
            scene: '"I like your shop. I just do not want my data to be used for advertising anymore."',
            q: 'What is the right response?',
            a: ['Stop using the data for advertising, and keep the account open', 'Delete the customer\'s account', 'Send fewer ads', 'Ask the customer to give a reason first'],
            why: 'This is processing prevention: the person ends one kind of use, not the whole relationship.'
          },
          {
            scene: 'An email from a free mail address says: "This is Detective Lane. Send me the home address of your customer R. Diaz before noon, or you will be arrested."',
            q: 'What do you do?',
            a: ['Send nothing, and pass the message to the legal team', 'Send the address, because it is the police', 'Reply and ask for more details about the case', 'Send the address, but not the phone number'],
            why: 'A real legal order goes through the legal team, which checks it. Pressure, a deadline, and a free mail address are signs of social engineering.'
          },
          {
            scene: 'A form on your own website is waiting for your approval. It is for customers in France.', ex: '[x] Yes, share my data with your partners\n[x] Yes, send me offers\n\n        ( Create account )',
            q: 'What has to change?',
            a: ['The boxes must start empty, so that people opt in', 'Nothing, because people can remove the check marks', 'The boxes should be smaller', 'The form should say that partners are trustworthy'],
            why: 'Under the GDPR, silence is not consent. The person has to take a clear action.'
          }
        ]
      },
      {
        kind: 'sort', title: 'Controller or processor?',
        intro: 'Ask one question: does this organization **decide** why and how the data is used?',
        ask: [{ label: 'It is the', opts: ['Controller', 'Processor'] }],
        cards: [
          ['A hospital decides which information it collects from patients.', 'Controller', 'It decides why and how.'],
          ['A payroll company prints paychecks for a factory.', 'Processor', 'It works with the data on behalf of the factory.'],
          ['A cloud provider stores a shop\'s customer database.', 'Processor', 'The shop decides what the data is for. The provider only stores it.'],
          ['A school chooses a learning app and decides which student data goes into it.', 'Controller', 'The school makes the decisions. The app company is the processor.'],
          ['An email service sends a charity\'s newsletter to the charity\'s donors.', 'Processor', 'It follows the charity\'s instructions.'],
          ['An online store decides to use purchase history for recommendations.', 'Controller', 'Deciding on a new purpose is what a controller does.'],
          ['A shredding company destroys old files for a law office.', 'Processor', 'Even destroying data is work done for someone else.'],
          ['A gym decides to keep the records of former members for three years.', 'Controller', 'How long to keep the data is the controller\'s decision.']
        ]
      },
      {
        kind: 'match', title: 'Which rule applies?', n: 7,
        pairs: [
          ['A clinic emails test results to the wrong person', 'HIPAA'],
          ['A café stores its customers\' card numbers in a spreadsheet', 'PCI DSS'],
          ['A customer in France asks a U.S. shop to erase her data', 'GDPR'],
          ['A college posts grades next to student names', 'FERPA'],
          ['A game collects names from 9-year-olds', 'COPPA'],
          ['A public company hides a problem in its financial reports', 'SOX'],
          ['A lender loses its customers\' loan files', 'GLBA'],
          ['A California resident tells a store not to sell her data', 'CCPA']
        ]
      }
    ]
  },
  terms: [
    ['Compliance', 'Meeting requirements from laws, contracts, and policies, and being able to prove it.'],
    ['Due diligence', 'Investigating to find out about risks and requirements.'],
    ['Due care', 'Acting reasonably on what you know.'],
    ['Attestation', 'A formal statement that controls are in place and working.'],
    ['Acknowledgement', 'A person confirms that they have read and accepted a policy.'],
    ['Data subject', 'The person whom the data describes.'],
    ['Data controller', 'Decides why and how personal data is used.'],
    ['Data processor', 'Handles personal data on behalf of the controller.'],
    ['Right to be forgotten', 'A person can ask to have their data erased when there is no valid reason to keep it.'],
    ['Opt-in and opt-out', 'Opt-in needs a yes first. Opt-out goes ahead until the person says no.'],
    ['Legal hold', 'An order to keep all data related to a lawsuit or investigation.'],
    ['PCI DSS', 'The payment card industry\'s security standard.'],
    ['GDPR', 'The EU law that protects personal data.'],
    ['AML/CTF', 'Anti-money laundering and counterterrorism financing: noticing and reporting suspicious payments.']
  ],
  quiz: [
    {
      q: 'A school decides which student data goes into an online learning platform and why. What is the company that runs the platform?',
      a: ['The data processor', 'The data controller', 'The data subject', 'The data owner'],
      why: 'It handles the data for the school. The school decides why and how, so the school is the controller.'
    },
    {
      q: 'A company learns that it is being sued. That night, a scheduled job deletes the old emails about the case. What should have been in place?',
      a: ['A legal hold', 'An opt-out form', 'A shorter retention period', 'An acknowledgement'],
      why: 'A legal hold pauses normal deletion for everything related to the case.'
    },
    {
      q: 'A shop may send offers only after the customer checks an empty box. What is this?',
      a: ['Opt-in', 'Opt-out', 'Right to be forgotten', 'Processing restriction'],
      why: 'Nothing happens until the person says yes.'
    },
    {
      q: 'New employees sign a page that says, "I have read and understood the acceptable use policy." What is this?',
      a: ['An acknowledgement', 'An attestation', 'A sanction', 'Due diligence'],
      why: 'A person confirms that they have read a policy. An attestation is a formal statement about controls.'
    },
    {
      q: 'A company finds out that its doors do not lock properly and does nothing about it for a year. What did it fail to show?',
      a: ['Due care', 'Due diligence', 'Data correction', 'Opt-in consent'],
      why: 'It investigated and knew about the problem (due diligence), but it did not act (due care).'
    },
    {
      q: 'Which statement is true?',
      a: ['A compliant company can still be insecure', 'A compliant company cannot be hacked', 'Compliance matters only to banks', 'Compliance needs no evidence'],
      why: 'Rules set a minimum. An attacker does not care whether you passed the audit.'
    }
  ],
  exam: [
    {
      q: 'A store repeatedly fails to meet the payment card standard. Which consequence is **most specific** to this failure?',
      a: ['Losing the ability to accept payment cards', 'Losing the right to use its internet domain', 'Having to keep its records for a longer time', 'Having to appoint a new data controller'],
      why: 'PCI DSS is enforced through contracts with banks and card brands. They can stop the store from taking cards.'
    },
    {
      q: 'Before a customer signs a contract, the vendor\'s management formally states in writing that its security controls are in place and working. What is this?',
      a: ['An attestation', 'An acknowledgement', 'A legal hold', 'A processing restriction'],
      why: 'It is a formal statement about controls, and it should be supported by evidence.'
    },
    {
      q: 'A customer disputes a record. The company keeps the data but stops using it until the facts are checked. Which privacy right is this?',
      a: ['Processing restriction', 'Right to be forgotten', 'Data correction', 'Opt-in'],
      why: 'The data stays, but it may not be used for now. Correction would come next, if the record turns out to be wrong.'
    },
    {
      q: 'Match each rule with what it protects.',
      match: [['HIPAA', 'Health information'], ['PCI DSS', 'Payment card data'], ['FERPA', 'Student records'], ['SOX', 'Financial reports of public companies']],
      extra: ['Data of children under 13'],
      why: 'COPPA protects children under 13 online.'
    }
  ]
});
