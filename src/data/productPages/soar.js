export default {
  slug: 'soar',
  name: 'SOAR',
  icon: 'soar',
  card: 'Response steps that run themselves, with a second person’s approval.',
  hero: {
    title: ['Respond faster', 'with a second check'],
    lead:
      'When an alert is real, the next steps are usually the same: isolate the laptop, disable the account, block the address, collect the evidence. OBELUS SOAR turns those steps into playbooks that run on their own, and waits for a second person to approve the ones that could disrupt the business.',
    screen: 'soar-approval',
    screenTitle: 'OBELUS SOAR · Run playbook',
  },
  glance: [
    ['Dry run', 'for every action: see what would change before anything changes'],
    ['2 people', 'for risky actions: you can never approve your own request'],
    ['Every step', 'written back to the case, with who approved it and why'],
    ['Credentials', 'stay in OBELUS; playbooks get short lived access when they run'],
  ],
  people: {
    photo: '/assets/img/photos/soar-approval.webp',
    photoAlt: 'A team reviewing a decision together on a laptop',
    title: 'Who uses it day to day',
    items: [
      ['SOC analysts', 'Start a playbook from an alert or case instead of clicking through five consoles.'],
      ['Incident responders', 'Contain a machine or account fast, with the evidence collected for them.'],
      ['SOC managers', 'Approve the risky steps and see every run in one list.'],
      ['Auditors', 'See who asked for an action, who approved it and what it changed.'],
    ],
  },
  problem: {
    title: 'Slow response is expensive. Careless response is too.',
    items: [
      { tag: 'Speed', title: 'Containment waits for a person', text: 'At night or at the weekend, an infected laptop can stay online for hours before someone isolates it.' },
      { tag: 'Risk', title: 'One click can stop the business', text: 'Disabling the wrong account or blocking the wrong address causes its own outage. Big actions need a check.' },
      { tag: 'Proof', title: 'Who did what, and why?', text: 'Regulators and auditors ask who approved each action. Screenshots and chat messages are not evidence.' },
    ],
  },
  how: {
    title: 'How a playbook runs',
    steps: [
      { title: 'Something asks for it', text: 'A detection rule, an analyst on an alert or case, or the investigation graph asks for a playbook to run.' },
      { title: 'Dry run first', text: 'The playbook finds its targets and shows what it would do, without changing anything.' },
      { title: 'Approval if needed', text: 'If the playbook’s rule says so, it waits for a second person. The reason is kept for the audit trail.' },
      { title: 'Act and record', text: 'It carries out the steps through connected tools and writes what it did back onto the case.' },
    ],
  },
  features: {
    title: 'What your team gets',
    items: [
      {
        art: 'compliance', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 0,
        title: 'Maker and checker approvals',
        short: 'Governed automation',
        who: 'SOC manager',
        text: 'Automate response without losing control. Risky actions follow maker-checker approval with separation of duties built in, so you respond at machine speed while every disruptive step is authorised and justified.',
        points: ['Approval policy per playbook', 'Risk-based approval thresholds', 'Separation of duties enforced', 'Full justification trail for auditors'],
        screen: 'soar-approval',
        screenTitle: 'SOAR · Approval',
      },
      {
        art: 'soar', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 1,
        title: 'Ready made playbooks',
        short: 'Response at machine speed',
        who: 'Incident responder',
        text: 'Contain common incidents in minutes, not hours. Proven playbooks for the threats teams face most often are ready from day one and adapt easily to your own process.',
        points: ['Contain compromised hosts', 'Disable compromised accounts', 'Block malicious infrastructure', 'CERT-In evidence collection and reporting'],
        screen: 'soar-runs',
        screenTitle: 'SOAR · Playbook runs',
      },
      {
        art: 'prove', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 2,
        title: 'Every run on record',
        short: 'Audit-ready automation',
        who: 'Auditor · Manager',
        text: 'Prove what was done, by whom and why. Every automated action is recorded end to end and linked to its case, giving auditors and regulators a complete, defensible response record.',
        points: ['Complete playbook run history', 'Actions written to the case timeline', 'Evidence bundles attached to every case'],
        screen: 'soar-runs',
        screenTitle: 'SOAR · Playbook runs',
      },
    ],
  },
  scenarios: {
    title: 'What it looks like in practice',
    items: [
      {
        title: 'Ransomware style activity on a laptop',
        situation: 'A laptop starts changing many files quickly in the middle of the night.',
        action: 'The analyst runs "Contain compromised host". After a dry run and approval, the laptop is isolated through endpoint protection.',
        result: 'The laptop is off the network and the case shows exactly what was done.',
      },
      {
        title: 'A stolen account',
        situation: 'An account signs in from two countries within an hour.',
        action: '"Disable compromised account" disables it and signs it out everywhere, after approval.',
        result: 'The attacker loses access; the user gets a password reset.',
      },
      {
        title: 'A reportable incident',
        situation: 'An incident meets the threshold for a CERT‑In report.',
        action: 'A playbook collects the evidence and opens the report draft on the case.',
        result: 'The team starts from a filled in draft, not a blank form.',
      },
    ],
  },
  candid: {
    title: 'Straight answers',
    does: ['Connects today to Microsoft Defender for Endpoint, Sophos Central, Microsoft Entra ID, Sophos Firewall and OBELUS itself.'],
    doesnt: ['Connect to every security product yet. Tell us what you run and we will tell you honestly where it is on the plan.'],
  },
  faq: [
    { q: 'What does SOAR stand for?', a: 'Security Orchestration, Automation and Response: tools that carry out response steps across your other security products.' },
    { q: 'Will it take actions without anyone knowing?', a: 'Only if you set it up that way. Every playbook can be set to need a second person’s approval, and every run is recorded on the case.' },
    { q: 'What is a dry run?', a: 'The playbook finds what it would act on and shows you, without changing anything. You can then run it for real.' },
    { q: 'Where are the passwords and keys for our tools kept?', a: 'In OBELUS. Playbooks get short lived access when they run.' },
  ],
};
