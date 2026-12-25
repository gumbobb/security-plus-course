lesson({
  id: '5.3',
  title: 'Third-party risk',
  short: 'Vendors',
  objective: 'Explain the assessment and management processes associated with third-party risk.',
  mins: 12,
  big: 'You can lock every door in your company and still be robbed through a supplier. Every vendor that can reach your data or systems is part of your security. This stop shows how to choose vendors carefully, what to put in the contract, and how to keep watching after everyone has signed.',
  goals: [
    'Put EOI, RFI, RFP, and RFQ in the right order',
    'Choose the right agreement: MSA, SOW, SLA, SLO, NDA, MOU, or MOA',
    'Read the warning signs in a vendor\'s answers',
    'Explain what a SOC 2 Type II report proves'
  ],
  read: `
## You can outsource the work, not the responsibility

If your payroll company loses your employees' data, your employees will ask *you* what happened. So will the regulator. That is why vendors are checked before you sign, during the contract, and when it ends.

## From "who is out there?" to one signature

[[fig:funnel]]

: Expression of interest (EOI) | "Who would like to do this work?" An early, short request that builds a list.
: Request for information (RFI) | "What can you do?" Used while you are still learning what is available.
: Request for proposal (RFP) | "Here is our problem. How would you solve it?" Vendors describe their solution, their security controls, and a price.
: Request for quote (RFQ) | "How much for exactly this?" Used when you already know what you want.

Not every purchase needs all four. Security questions belong in every one that you use.

Two checks come before the signature:

- **Due diligence:** investigate the vendor. Is it financially healthy? Has it had breaches? Where will it store your data? Which other companies does it use?
- **Conflict of interest:** make sure that nobody who chooses the vendor gains from the choice, for example because a relative works there.

## The agreements

[[fig:papers]]

: Master services agreement (MSA) | The main legal terms for a long relationship, so that you do not have to negotiate everything again for each project.
: Statement of work (SOW) | One project: the tasks, the dates, the results, and the cost.
: Service-level agreement (SLA) | The level of service that is promised, and what you get if the vendor misses it.
: Service-level objective (SLO) | One measurable target inside the SLA, such as 99.9 percent uptime.
: Non-disclosure agreement (NDA) | Keep what you learn secret. Usually signed first.
: Memorandum of understanding (MOU) | "We intend to work together." Usually not legally binding.
: Memorandum of agreement (MOA) | "You will do this, and we will do that." More formal, and it can be binding.

:::tip Exam tip
Look for the key word. **One project** means SOW. **Uptime or response time** means SLA. **Keep it secret** means NDA. **Intend to cooperate** means MOU. **Umbrella for many projects** means MSA.
:::

## Keep watching after you sign

[[fig:life]]

: Vendor registry | One list of all vendors: what each one can reach, how risky it is, and when its contract ends.
: Right to audit | A clause in the contract that lets you, or someone you hire, check the vendor's security. Without it, you may never be allowed to look.
: Vendor assessment | A new check from time to time, with questionnaires and evidence.
: Compliance attestation | The vendor formally states that it meets a standard, such as PCI DSS or ISO 27001, and shows proof.
: Service-level monitoring | Measuring whether the vendor really delivers what the SLA promises.
: Penetration testing | You test the vendor, with permission, or it shares the results of a recent independent test.

### Reading a SOC 2 report

Large providers will not let every customer walk through the building. Instead, an independent auditor checks them and writes a **SOC 2** report.

[[fig:soc]]

:::mix Easy to mix up
The **SLA** is the whole promise, including what happens when it is broken. The **SLO** is one number inside it. An **MOU** says what both sides *hope* to do. An **MOA** says what each side *will* do.
:::

## What gets in the way

- **People and time:** a small team cannot check 200 vendors deeply. Rank them by risk, and look hardest at the riskiest ones.
- **Environment:** many customers share one cloud, so the vendor may limit what you can test or change.
- **Laws and location:** the country where the data is stored decides which laws apply and which court can help you.
- **Money:** the cost of checking a vendor must make sense for the value and the risk. Managers ask about the return on investment (**ROI**).
- **Vendor lock-in:** if leaving is too expensive, you have little power to ask for better security.
- **Limited assurance:** sometimes a standard report is all that you will ever get.

## Rules of engagement

Before anyone tests anything, both sides sign the **rules of engagement**: which systems, which dates, which techniques, how data is handled, and whom to call if something breaks. Without this document, a security test looks exactly like an attack.

:::case One product, thousands of victims
In May 2023, a criminal group used an unknown flaw in MOVEit, a product that companies use to send files. More than 2,700 organizations were affected. Some of them had never bought MOVEit. Their payroll company had. A vendor's vendor is your risk too, and that is why you ask about subcontractors.
:::

:::why Why this matters
Even a small organization depends on dozens of vendors, and each one is a door. Careful selection, clear contracts, and regular checks keep someone else's weakness from becoming your breach.
:::
`,
  figs: [
    {
      id: 'funnel', title: 'From many vendors to one',
      cap: 'Each step asks a sharper question, and fewer vendors remain.',
      svg: (() => {
        const s = [['EOI', 'Who is interested?', 9], ['RFI', 'What can you do?', 6], ['RFP', 'How would you solve it?', 3], ['RFQ', 'How much for exactly this?', 2], ['Sign', 'Contract', 1]];
        let o = '';
        s.forEach(([t, q, n], i) => {
          const x = 4 + i * 136, last = i === 4; o += B(x, 4, 128, 48, t, last ? 'good' : 'line', { z: 19 }) + B(x, 60, 128, 190, '', 'card') + T(x + 64, 88, q, { z: 15.5, w: 650, width: 112, v: 'mid' });
          for (let k = 0; k < n; k++) o += PIC('building', x + (n === 1 ? 64 : n === 2 ? 44 + k * 40 : 26 + (k % 3) * 38), 140 + Math.floor(k / 3) * 40, last ? 'good' : 'line', .85);
          if (i < 4) o += A([[x + 128, 28], [x + 137, 28]], { c: 'ink', h: 8 });
        });
        return SVG(680, 254, 'Nine vendors answer the EOI, six answer the RFI, three the RFP, two the RFQ, and one signs the contract.', o);
      })(),
      how: [
        'Read from left to right. The questions change from "who?" to "what?" to "how?" to "how much?"',
        'The buildings show how many vendors are still in the running. The numbers are only an example.',
        'Due diligence happens before the last step. Checking two finalists closely is possible. Checking nine is not.'
      ],
      check: ['You need 200 laptops, and you know the exact model. Which step can you go to directly?', 'The RFQ. You do not need ideas or solutions. You only need a price for a clearly defined item.']
    },
    {
      id: 'papers', title: 'How the agreements fit together',
      svg: SVG(682, 330, 'An NDA comes first. The MSA is the umbrella over statements of work and the SLA, and the SLA contains service-level objectives. Separately, an MOU is less formal than an MOA.',
        B(4, 4, 430, 46, 'NDA: signed first, so that you can talk openly', 'tint', { z: 16 }),
        B(4, 60, 430, 266, '', 'card') + `<rect x="4" y="60" width="430" height="48" rx="12" style="fill:var(--fill)"/>` + T(219, 84, 'MSA: the main terms for everything', { z: 17, w: 700, c: 'white', v: 'mid' }),
        B(20, 122, 190, 88, 'SOW 1\nMove payroll to the cloud, by June, for $40,000', 'tint', { z: 16.5, pad: 8 }) + B(20, 222, 190, 88, 'SOW 2\nTrain the staff, in July, for $6,000', 'tint', { z: 16.5, pad: 8 }),
        B(224, 122, 194, 188, '', 'tint') + T(321, 144, 'SLA', { z: 16.5, w: 700 }) + T(321, 168, 'The service promise', { z: 14.5, c: 'ink2' }) + B(238, 188, 166, 48, 'SLO: 99.9% uptime', 'line', { z: 15, pad: 4 }) + B(238, 248, 166, 48, 'SLO: reply in 1 hour', 'line', { z: 15, pad: 4 }),
        T(566, 24, 'Between partners', { z: 16.5, w: 700 }) + B(456, 60, 222, 104, 'MOU\n"We intend to share research." Usually not binding.', 'ghost', { z: 17, s: 15 }) + A([[567, 168], [567, 214]], { c: 'ink' }) + T(582, 191, 'more formal', { a: 'start', z: 14.5, c: 'ink2', v: 'mid' }) + B(456, 218, 222, 108, 'MOA\n"You provide the lab. We provide two staff."', 'card', { z: 17, s: 15 })),
      how: [
        'The large box is the **MSA**. It holds the legal terms once, so that every new project is quick to start.',
        'Each **SOW** inside it is one project with its own tasks, date, and price.',
        'The **SLA** promises a level of service. Each **SLO** in it is one number that you can measure.',
        'On the right are two partners who are not buying anything from each other. The dashed box is an intention. The solid box is a commitment.'
      ],
      check: ['The vendor was down for 9 hours last month. Which document tells you what you get back?', 'The SLA. Its SLO says that 99.9 percent uptime was promised, and the SLA says what happens when the target is missed, such as a credit on the bill.']
    },
    {
      id: 'life', title: 'Security at every stage of the relationship',
      svg: (() => {
        const s = [['Choose', 'Ask about security in every request'], ['Check', 'Due diligence and conflicts of interest'], ['Sign', 'Right to audit, breach notice, SLA'], ['Watch', 'Assess again, measure the service'], ['Leave', 'Remove access, get proof that data is destroyed']];
        let o = LN(66, 34, 614, 34, { c: 'stroke', w: 8 });
        s.forEach(([t, d], i) => { const x = 68 + i * 136; o += C(x, 34, 17, 'card', String(i + 1), { stroke: 'var(--line)', sw: 6, z: 16 }) + T(x, 76, t, { z: 18, w: 720 }) + B(x - 64, 98, 128, 104, '', i === 3 ? 'tint' : 'card') + T(x, 150, d, { z: 15.5, width: 112, v: 'mid' }); });
        return SVG(680, 206, 'Choose, check, sign, watch, and leave, with the security task for each stage.', o);
      })(),
      how: [
        'Most of the time is spent at stage 4. It is also the stage that people forget.',
        'What you can do at stage 4 depends on what you wrote at stage 3. No right to audit in the contract means no audit.',
        'Stage 5 is a security task too. Old vendor accounts are open doors.'
      ],
      check: ['A vendor was replaced a year ago, but its VPN account still works. Which stage was not finished?', 'Leave. Offboarding a vendor is like offboarding an employee: remove the access, and get the data back or have it destroyed.']
    },
    {
      id: 'soc', title: 'SOC 2 Type I and Type II',
      cap: 'Type I is a photo. Type II is a film.',
      svg: (() => {
        const m = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']; let o = '';
        [['Type I', 'Are the controls well designed, on this one day?', 0], ['Type II', 'Did the controls really work, for months?', 1]].forEach(([t, q, two], r) => {
          const y = 4 + r * 118; o += B(4, y, 674, 106, '', 'card') + T(24, y + 28, t, { a: 'start', z: 18, w: 750, c: 'line', v: 'mid' }) + T(104, y + 28, q, { a: 'start', z: 16.5, w: 600, v: 'mid' });
          m.forEach((l, i) => { const on = two ? 1 : i === 5; o += `<rect x="${24 + i * 53}" y="${y + 52}" width="49" height="40" rx="8" style="fill:${on ? 'var(--fill)' : 'var(--soft)'};stroke:${on ? 'var(--fill)' : 'var(--rule)'};stroke-width:2"/>` + T(48.5 + i * 53, y + 72, l, { z: 15, w: 650, c: on ? 'white' : 'ink2', v: 'mid' }); });
        });
        return SVG(682, 230, 'A SOC 2 Type I report covers a single point in time. A Type II report covers a period of many months.', o);
      })(),
      how: [
        'Each square is one month of the year.',
        'The **Type I** auditor looks once: are the right controls in place on that day?',
        'The **Type II** auditor tests over a period of months: were the controls really used, again and again?'
      ],
      check: ['A vendor says, "We are SOC 2 compliant," and sends a Type I report from 18 months ago. What do you ask for?', 'A current Type II report. The old one shows only that the controls looked good on one day, a long time ago.']
    }
  ],
  videos: ['13KNjPexnEI', 'HSZxjj1YAh8', 'fB4n1ID_Ml0'],
  watchFor: [
    'What a right-to-audit clause allows you to do',
    'Why a conflict of interest is a security problem',
    'Which agreement covers one project, and which covers many',
    'When to use an RFI, an RFP, or an RFQ'
  ],
  activity: {
    title: 'Choose a payroll vendor',
    intro: 'Your company wants to move payroll to the cloud. The new vendor will hold names, bank accounts, and tax numbers. Take it from the first question to the last day.',
    parts: [
      {
        kind: 'order', title: 'Put the steps in order',
        items: [
          ['Send an EOI', 'Which payroll companies would like to work with us?'],
          ['Send an RFI', 'What does your service do, and how is it protected?'],
          ['Send an RFP', 'Here is our situation. How would you solve it?'],
          ['Send an RFQ', 'What is the price for 85 employees, paid twice a month?'],
          ['Finish the due diligence and sign', 'The reports are good, and there is no conflict of interest'],
          ['Monitor the vendor', 'Compare its uptime with the SLA, and check it again each year'],
          ['Offboard the vendor', 'Close its accounts, and get a certificate of destruction for the data']
        ],
        why: 'The questions go from broad to exact. Security is part of every step, including the last one.'
      },
      {
        kind: 'spot', title: 'Read the contract',
        intro: 'The vendor sent this draft and wrote, "It is our standard contract, just sign it." Select every line that you should not accept.',
        lines: [
          ['SERVICE AGREEMENT: CLOUD PAYROLL'],
          ['1. The vendor encrypts all customer data in storage and in transit.'],
          ['2. The vendor reports a security breach to the customer within 90 days.', 'Far **too slow**. Many laws give you hours or days to report a breach, so you need to hear about it within a day or two.'],
          ['3. The customer may not audit the service, and no reports are provided.', 'You could **never check** anything. Ask for a right to audit, or at least a yearly SOC 2 Type II report.'],
          ['4. The service is available 99.9% of each month. Credits apply if it is not.'],
          ['5. The vendor may use subcontractors without telling the customer.', '**Unknown companies** would hold your data. Ask for a list and for notice of changes.'],
          ['6. The vendor may store the data in any country.', 'The **location** decides which laws protect the data. The contract should name the countries.'],
          ['7. All vendor staff use MFA to reach customer data.'],
          ['8. Data that is uploaded to the service becomes the property of the vendor.', '**Your data must stay yours.** Otherwise you cannot demand its return or its deletion.'],
          ['9. At the end, the customer has 30 days to export its data. The vendor then destroys its copies and sends a certificate.']
        ],
        why: 'Standard contracts are written to protect the vendor. Asking for changes is normal, and it is much easier before you sign than after a breach.'
      },
      {
        kind: 'cases', title: 'Would you sign?',
        cases: [
          {
            scene: 'Two vendors answer your question, "Can you show us that your security works?"', ex: 'Vendor A   SOC 2 Type I    as of March 3 this year\nVendor B   SOC 2 Type II   March last year to February this year\n                           no exceptions noted',
            q: 'Which one gives better evidence?',
            a: ['Vendor B, because its controls were tested over 12 months', 'Vendor A, because Type I is the highest level', 'Both are the same, because both say SOC 2', 'Neither, because only a visit can prove anything'],
            why: 'Type II shows that the controls worked over time. Type I shows only that they were designed well on one day.'
          },
          {
            scene: 'Your colleague Kim praises Vendor C in every meeting. At lunch, you learn that Kim\'s sister is the head of sales at Vendor C.',
            q: 'What should happen?',
            a: ['Kim tells the company, and somebody else makes the decision', 'Nothing, because Kim knows the vendor well', 'The company signs quickly to get a family discount', 'Vendor C is reported to the police'],
            why: 'It is a conflict of interest. Vendor C may even be the best choice, but Kim cannot be the one who decides.'
          },
          {
            scene: 'A big cloud provider answers your request for an on-site audit.', ex: '"We have 40,000 customers on shared systems, so we cannot offer\nindividual audits. Our SOC 2 Type II and ISO 27001 reports are\navailable to customers under an NDA."',
            q: 'What is the most reasonable next step?',
            a: ['Sign the NDA, read the reports, and decide whether they are enough for this risk', 'Refuse, because every vendor must allow an on-site audit', 'Run a penetration test against the provider without asking', 'Accept the provider\'s word, because it is large'],
            why: 'This is a real limit on assurance. Independent reports are often the best evidence that you can get. Testing without permission is an attack.'
          },
          {
            scene: 'Your company has 140 vendors. Two people have to check them all this year.',
            q: 'What is the **best** plan?',
            a: ['Rank the vendors by the data and systems they can reach, and check the riskiest ones most deeply', 'Give each vendor exactly the same short check', 'Check them in alphabetical order until the year ends', 'Check only the most expensive vendors'],
            why: 'Staff and time are limited, so depth should follow risk. The company that waters the plants needs less attention than the one that runs payroll.'
          }
        ]
      },
      {
        kind: 'match', title: 'Which agreement?',
        pairs: [
          ['The main legal terms for years of work together', 'MSA'],
          ['The tasks, dates, and price of one project', 'SOW'],
          ['A promise of 99.9 percent uptime, with credits if it is missed', 'SLA'],
          ['One target: answer urgent tickets within 1 hour', 'SLO'],
          ['A consultant must not talk about your plans', 'NDA'],
          ['Two agencies write that they intend to cooperate', 'MOU'],
          ['Two agencies write down exactly what each one will do', 'MOA']
        ]
      }
    ]
  },
  terms: [
    ['Due diligence', 'Investigating before you commit, for example checking a vendor before you sign.'],
    ['EOI', 'Expression of interest: asks which vendors would like to do the work.'],
    ['RFI', 'Request for information: asks what vendors can do.'],
    ['RFP', 'Request for proposal: asks how a vendor would solve your problem.'],
    ['RFQ', 'Request for quote: asks for the price of clearly defined items.'],
    ['MSA', 'Master services agreement: the main terms for a long relationship.'],
    ['SOW', 'Statement of work: tasks, dates, and cost for one project.'],
    ['SLA', 'Service-level agreement: the promised level of service, and what happens if it is missed.'],
    ['SLO', 'Service-level objective: one measurable target inside an SLA.'],
    ['NDA', 'Non-disclosure agreement: keep shared information secret.'],
    ['MOU and MOA', 'An MOU states an intention to cooperate. An MOA says what each side will do.'],
    ['Right to audit', 'A contract clause that lets you check a vendor\'s security.'],
    ['SOC 2 Type II', 'An independent report that controls worked over a period of months.'],
    ['Vendor lock-in', 'Leaving a vendor is so expensive that you are stuck with it.'],
    ['Rules of engagement', 'The agreed scope, dates, methods, and contacts for a security test.']
  ],
  quiz: [
    {
      q: 'A company knows exactly which 200 laptops it wants and asks three stores for a price. What does it send?',
      a: ['An RFQ', 'An RFI', 'An EOI', 'An MOU'],
      why: 'A request for quote asks for the price of clearly defined items.'
    },
    {
      q: 'Which document promises 99.9 percent uptime and says what the customer receives if the vendor misses it?',
      a: ['An SLA', 'An NDA', 'An SOW', 'An MOU'],
      why: 'The service-level agreement holds the promise and the penalty. The 99.9 percent target itself is an SLO.'
    },
    {
      q: 'A customer wants evidence that a vendor\'s controls **worked throughout the last year**. What should it request?',
      a: ['A SOC 2 Type II report', 'A SOC 2 Type I report', 'A signed NDA', 'The vendor\'s advertising brochure'],
      why: 'Type II covers a period of time. Type I covers only the design on one day.'
    },
    {
      q: 'Which contract clause lets a customer check how a vendor protects its data?',
      a: ['Right to audit', 'Statement of work', 'Conflict of interest', 'Memorandum of understanding'],
      why: 'Without this clause, the vendor can simply refuse.'
    },
    {
      q: 'A company hires testers to attack its network. Which document sets the targets, the dates, and the techniques that are allowed?',
      a: ['Rules of engagement', 'A vendor registry', 'A service-level objective', 'A request for information'],
      why: 'It protects both sides and separates a legal test from a crime.'
    },
    {
      q: 'A provider\'s security is getting worse, but moving to another one would cost so much that the company stays. What is this called?',
      a: ['Vendor lock-in', 'Due diligence', 'Right to audit', 'Conflict of interest'],
      why: 'Depending on one vendor\'s special platform weakens your power to demand improvements.'
    }
  ],
  exam: [
    {
      q: 'An MSA with a vendor is already in place. The company now wants a new six-week project from the same vendor. What should it sign?',
      a: ['A statement of work', 'A second MSA', 'A memorandum of understanding', 'A request for information'],
      why: 'The MSA holds the general terms. The SOW adds the tasks, dates, and cost of one project.'
    },
    {
      q: 'Two universities write down that they intend to share research. The document is not legally binding. What is it?',
      a: ['An MOU', 'An SLA', 'An MSA', 'An RFQ'],
      why: 'A memorandum of understanding states a shared intention. An MOA would describe firm responsibilities.'
    },
    {
      q: 'The manager who selects a new vendor owns shares in it. What is the problem?',
      a: ['A conflict of interest', 'A single point of failure', 'A missing SLO', 'Vendor lock-in'],
      why: 'The manager gains personally from the choice, so someone else must decide.'
    },
    {
      q: 'Match each request with the question it asks.',
      match: [['EOI', 'Who is interested?'], ['RFI', 'What can you do?'], ['RFP', 'How would you solve our problem?'], ['RFQ', 'What does exactly this cost?']],
      extra: ['Did you meet the uptime target?'],
      why: 'The questions go from broad to exact. Checking the uptime target is service-level monitoring.'
    }
  ]
});
