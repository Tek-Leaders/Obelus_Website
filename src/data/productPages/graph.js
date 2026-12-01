export default {
  slug: 'graph-investigations',
  name: 'Investigations By Graph',
  icon: 'graph',
  card: 'The whole incident as one picture anyone can follow.',
  hero: {
    title: ['One picture', 'of the whole attack'],
    lead:
      'The investigation graph lays an incident out from left to right: who and what was involved, how the attacker got in, what they ran, who they talked to and what they reached. Your analysts, your managers and your auditors can all follow the same story.',
    screen: 'graph-case',
    screenTitle: 'OBELUS · Investigation graph',
  },
  glance: [
    ['Start to end', 'of the attack marked on the graph, laid out by attack stage'],
    ['Replay', 'the incident with a time slider to see the order things happened in'],
    ['Expand', 'any point with a suggested hunt, and keep what you find'],
    ['Snapshot', 'straight into the case report for management or regulators'],
  ],
  people: {
    photo: '/assets/img/photos/graph-investigation.webp',
    photoAlt: 'A team looking closely at documents and a laptop during an investigation',
    title: 'Who uses it day to day',
    items: [
      ['Incident responders', 'See where the attack started and everything it touched.'],
      ['Threat hunters', 'Expand a machine or address to find the second victim.'],
      ['CISOs and managers', 'Understand an incident without reading raw logs.'],
      ['Auditors and regulators', 'Receive the attack path in time order in the case report.'],
    ],
  },
  problem: {
    title: 'Lists of alerts hide the story',
    items: [
      { tag: 'Context', title: 'Alerts arrive one by one', text: 'An email, a script and a network connection look unrelated in a list. Together they are one attack.' },
      { tag: 'Communication', title: 'Hard to explain to anyone else', text: 'Managers and auditors need to know what happened, not read log lines.' },
      { tag: 'Scope', title: 'What else did it touch?', text: 'Finding the second machine the attacker reached usually means many manual searches.' },
    ],
  },
  how: {
    title: 'How the graph is built',
    steps: [
      { title: 'From the case', text: 'Open the graph from any case. It reads the case’s alerts and the events behind them.' },
      { title: 'Laid out by stage', text: 'People, machines and AI agents on the left, then columns from initial access to impact, with programs, files, addresses and domains placed where they belong.' },
      { title: 'Explore', text: 'Replay it in time, expand a node with a suggested hunt, pin, note or hide items, and show the path from the start.' },
      { title: 'Act and share', text: 'Run a playbook on a node, add items as evidence, and save a snapshot into the case report.' },
    ],
  },
  features: {
    title: 'What your team gets',
    items: [
      {
        art: 'graph', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 0,
        title: 'The attack, stage by stage',
        short: 'End-to-end attack visibility',
        who: 'Incident responder',
        text: 'See the whole attack, not just the alerts. The investigation graph lays out every person, device, process and connection by attack stage, from first access to impact, so responders scope incidents completely and fast.',
        points: ['Attack mapped from initial access to impact', 'Entry and impact points highlighted', 'Noise-free view with trusted software hidden', 'Export for reports and briefings'],
        screen: 'graph-case',
        screenTitle: 'Investigation graph · Storyline',
      },
      {
        art: 'check', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 1,
        title: 'Expand by hunting',
        short: 'Guided incident scoping',
        who: 'Threat hunter',
        text: 'Find the second victim before the attacker uses it. Guided hunts from any point on the graph reveal everything else an attacker touched, so containment is complete the first time.',
        points: ['Suggested hunts from any entity', 'Analyst-curated additions to the graph', 'Every path to sensitive data revealed'],
        screen: 'graph-expand',
        screenTitle: 'Investigation graph · Expand',
      },
      {
        art: 'prove', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 2,
        title: 'Replay and report',
        short: 'Executive-ready incident stories',
        who: 'Manager · Auditor',
        text: 'Explain any incident to anyone. Replay the attack in time order and drop the picture straight into the case report, giving leadership, auditors and regulators a story they can follow.',
        points: ['Timeline replay of the full attack', 'One-click snapshot to the case', 'Board and regulator-ready reporting'],
        screen: 'graph-case',
        screenTitle: 'Investigation graph · Replay',
      },
    ],
  },
  scenarios: {
    title: 'What it looks like in practice',
    items: [
      {
        title: 'From a phishing email to the finance share',
        situation: 'A user opens a phishing link, a script runs, and later the finance file share is accessed.',
        action: 'The graph lays out the email, the user, the laptop, the script, the attacker’s address and the share in attack stage order.',
        result: 'The responder sees the whole path, and the manager understands it in one look.',
      },
      {
        title: 'Finding the second laptop',
        situation: 'The team suspects the attacker did not stop at one machine.',
        action: 'Expanding the attacker’s address with the suggested hunt shows another laptop that contacted it.',
        result: 'Both machines are in the case before the attacker can use the second one.',
      },
    ],
  },
  faq: [
    { q: 'Is this a separate product?', a: 'The investigation graph is part of every OBELUS product that has cases, starting with SIEM.' },
    { q: 'Do I need to know query languages to use it?', a: 'No. You can explore the graph by clicking. Hunts are suggested for you, and experts can edit them.' },
    { q: 'Can I share it with people outside the security team?', a: 'Yes. Save a snapshot and it appears in the case report, or export it as an image.' },
  ],
};
