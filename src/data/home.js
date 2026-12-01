// Home page content. Every claim is backed by the product docs
// (learn.obelus.in) or the code. No customer logos, testimonials or
// statistics are used: none are approved for publication yet. Copy follows
// the landing page skill: no hyphens, sentence case, no filler words.

export const homeHero = {
  // Two lines, broken where the thought breaks. No periods (skill B5).
  title: ['Security operations', 'on one platform'],
  sub:
    'OBELUS collects the logs from everything you run, finds the attacks hiding in them and helps your team respond with the right checks. It keeps the evidence your regulators ask for, and AI Guard brings the same control to how your people and AI agents use AI.',
  proof: 'Built around MITRE ATT&CK, CERT‑In, RBI, SEBI, the DPDP Act and ISO/IEC 42001',
};

export const trustFrameworks = ['MITRE ATT&CK', 'CERT‑In', 'RBI', 'SEBI CSCRF', 'DPDP Act', 'ISO/IEC 42001', 'EU AI Act', 'NIST AI RMF'];

export const compare = {
  title: 'Security teams are not short of tools. They are short of one clear picture.',
  without: [
    ['Logs spread across many consoles', 'Each product describes the same sign in its own way.'],
    ['Alerts without context', 'Analysts chase single alerts while the real incident is split across five.'],
    ['Response by hand, at any hour', 'Isolating a laptop waits for someone to open another tool.'],
    ['AI use nobody can see', 'Staff paste customer data into chatbots and agents act without limits.'],
    ['Audit evidence gathered by hand', 'Every audit starts with screenshots and spreadsheets.'],
  ],
  with: [
    ['Every log in one common format', 'One rule, one hunt and one dashboard work across vendors.'],
    ['Cases with reasons', 'Related alerts become one incident, with a risk score you can explain.'],
    ['Playbooks with approvals', 'Containment runs on its own, with a second person on risky steps.'],
    ['AI Guard at the point of use', 'Sensitive data masked, risky AI blocked, agents held to their task.'],
    ['Evidence kept as you go', 'Signed log archives, audit packs and regulator reports in one place.'],
  ],
};

// Product tour: one tab per product, each with its screen and three points.
export const tour = [
  {
    slug: 'siem',
    screen: 'siem-alerts',
    title: 'See every security event in one place',
    text: 'Logs from laptops, servers, cloud and firewalls, translated into one format and watched by eight detection engines.',
    points: ['A risk score that explains itself', 'One case per incident, with SLA timers', 'Hunting in KQL or ES|QL'],
  },
  {
    slug: 'ueba',
    screen: 'ueba-anomaly',
    title: 'Catch the account that is behaving out of character',
    text: 'UEBA learns what is normal for each person and machine and flags what does not fit, even when no rule says it is wrong.',
    points: ['One risk number per person and host', 'Plain reasons: what was seen and what is normal', 'Works with the SIEM you already run'],
  },
  {
    slug: 'threat-intelligence',
    screen: 'intel-lookup',
    title: 'Know when you touch something known to be dangerous',
    text: 'Your activity is checked against known bad addresses, domains, links and files, and any of them can be looked up in one click.',
    points: ['Shared feeds plus your own', 'Automatic matching rules', 'Internal addresses never leave your company'],
  },
  {
    slug: 'soar',
    screen: 'soar-approval',
    title: 'Respond faster, with a second pair of eyes',
    text: 'Turn the steps your team repeats into playbooks: isolate a laptop, disable an account, block an address.',
    points: ['A dry run before anything changes', 'Maker and checker approvals', 'Every step written back to the case'],
  },
  {
    slug: 'graph-investigations',
    screen: 'graph-case',
    title: 'Turn a pile of alerts into one picture',
    text: 'The investigation graph lays an incident out by attack stage, so anyone can follow where it started and what it reached.',
    points: ['Replay the incident in time order', 'Expand any point with a suggested hunt', 'Snapshot straight into the case report'],
  },
  {
    slug: 'ai-guard',
    screen: 'aig-activity',
    title: 'Use AI at work without losing control of your data',
    text: 'AI Guard sits between your people, apps and agents and the AI models they use. Check it, act on it, prove it.',
    points: ['Personal data, passwords, keys and source code masked inline', 'Approvals and an emergency stop for agents', 'Audit packs mapped to AI frameworks'],
  },
];

// How it works: three steps (skill A2).
export const flow = [
  {
    icon: 'collect',
    title: 'Connect what you run',
    text: 'Install the endpoint agent and connect cloud accounts, firewalls and AI apps. Every event is translated into one common format.',
    tags: ['Endpoint agent', 'Cloud', 'Collectors'],
  },
  {
    icon: 'detect',
    title: 'Find what matters',
    text: 'Rules, behaviour models, threat intelligence and AI detectors work together, and related alerts become one case with its reasons.',
    tags: ['SIEM', 'UEBA', 'Threat intel', 'AI Guard'],
  },
  {
    icon: 'respond',
    title: 'Respond and prove it',
    text: 'Playbooks and AI Guard actions run with approvals where they matter, and reports, signed archives and audit packs are kept as you go.',
    tags: ['SOAR', 'Graph', 'Compliance'],
  },
];

export const tagline = ['See every threat, act with the right checks', 'and prove it to anyone who asks'];

export const why = [
  {
    icon: 'modules',
    title: 'Buy only what you need',
    text: 'SIEM, UEBA, AI Guard and SOAR are licensed separately and share one sign in. Start with one and add the rest without a migration.',
  },
  {
    icon: 'storage',
    title: 'Your logs, your storage',
    text: 'Recent logs stay in OBELUS for fast search. Older logs move to storage you own, in the country you choose.',
  },
  {
    icon: 'regulator',
    title: 'Built for regulated teams',
    text: 'Retention checks, a regulatory tab on every case and evidence exports shaped around CERT‑In, RBI, SEBI and DPDP.',
  },
  {
    icon: 'explain',
    title: 'Explains itself',
    text: 'Every risk score lists its reasons, every behaviour alert shows what is normal and every AI decision records why.',
  },
  {
    icon: 'partners',
    title: 'Ready for service providers',
    text: 'Run many clients from one platform. Each client keeps its own data, and partners work only with access the client approves.',
  },
  {
    icon: 'stack',
    title: 'Works with what you run',
    text: 'OBELUS reads the logs your tools already write, and UEBA can sit on top of the SIEM or data platform you already use.',
  },
];

export const integrations = [
  { title: 'Endpoints', items: ['Windows', 'Linux', 'macOS', 'Sysmon', 'auditd', 'SentinelOne', 'Sophos Central'] },
  { title: 'Identity and cloud', items: ['Microsoft 365', 'Entra ID', 'Defender XDR', 'Azure', 'AWS CloudTrail', 'Okta'] },
  { title: 'Network', items: ['FortiGate', 'Check Point', 'Sophos Firewall', 'Juniper SRX', 'Meraki', 'Suricata'] },
  { title: 'AI and agents', items: ['OpenAI', 'Azure OpenAI', 'Anthropic', 'Gemini', 'Amazon Bedrock', 'MCP servers'] },
];

export const gettingStarted = [
  { title: 'Talk to us', text: 'Tell us what you run, what you need to protect and which regulators you answer to.' },
  { title: 'See it on realistic data', text: 'We walk you through the products that fit, on the kind of activity your team sees.' },
  { title: 'Connect your sources', text: 'Install the agent and connect cloud accounts and firewalls. Data arrives as each one is connected.' },
  { title: 'Tune and go live', text: 'Mark your critical assets, set retention and approvals, and switch on the rules that matter to you.' },
];

export const homeFaq = [
  {
    q: 'What is OBELUS, in one sentence?',
    a: 'A security platform that collects your logs, finds attacks in them, helps you respond and proves it to regulators, with AI Guard to control how your organization uses AI.',
  },
  {
    q: 'Do we have to buy everything?',
    a: 'No. SIEM, UEBA, AI Guard and SOAR are licensed separately. The shared platform (users, roles, dashboards, reports, retention and compliance) comes with any of them.',
  },
  {
    q: 'Do we need to replace the security tools we already have?',
    a: 'No. OBELUS reads the logs your firewall, endpoint protection, Microsoft 365 and cloud accounts already produce, and brings them together.',
  },
  {
    q: 'Where is our data kept?',
    a: 'Each organization’s data is kept apart, and each product keeps its own. Long term logs go to storage you own, in the country you choose.',
  },
  {
    q: 'Can a managed security provider run OBELUS for us?',
    a: 'Yes. Partners work in your environment only through access you approve, and you can see what they did in the activity log.',
  },
  {
    q: 'Can OBELUS run in our own data centre?',
    a: 'AI Guard scan nodes can run on premises, including without internet access. Talk to us about the deployment that fits your rules.',
  },
  {
    q: 'What happens in the demo?',
    a: 'A conversation about what you run, then a walkthrough of the products that fit, on realistic sample data, with straight answers on licensing and data residency.',
  },
  {
    q: 'Can we read the documentation before we talk to anyone?',
    a: 'Yes. The full help centre, with guides for every product and role, is public at learn.obelus.in.',
  },
];

// ---- Sections modelled on covasant.com's page structure (2026-11-18) ----

export const announcement = {
  tag: 'New',
  text: 'OBELUS AI Guard: secure enterprise AI at the point of use',
  href: '/products/ai-guard',
};

export const problemCards = [
  { label: 'Alert overload', title: 'Alerts nobody can get through', text: 'Analysts chase single alerts while the real incident is split across five of them.' },
  { label: 'Scattered data', title: 'Logs in a dozen consoles', text: 'Every product describes the same sign in its own way, so nobody sees the whole picture.' },
  { label: 'Slow containment', title: 'Response that waits for a person', text: 'An infected laptop stays online until someone logs in to another tool to isolate it.' },
  { label: 'Shadow AI', title: 'AI use nobody can see', text: 'Staff paste customer data into chatbots, and AI agents act without limits or records.' },
];

export const shift = {
  title: 'Stop stitching tools together by hand',
  before: { label: 'The old way', steps: ['Logs', 'Separate consoles', 'Manual stitching', 'Spreadsheets for the audit'] },
  after: { label: 'With OBELUS', steps: ['Logs', 'One common format', 'Cases with reasons', 'Playbooks with approvals', 'Evidence kept as you go'] },
};

// One layer per product, in the order data moves through the platform.
export const layers = [
  { verb: 'Collect', slug: 'siem', text: 'Every log in one common format, watched by eight detection engines.' },
  { verb: 'Understand', slug: 'ueba', text: 'Learns what is normal for each person and machine, and flags what is not.' },
  { verb: 'Recognise', slug: 'threat-intelligence', text: 'Known bad addresses, domains and files, matched against your activity.' },
  { verb: 'Investigate', slug: 'graph-investigations', text: 'The whole incident laid out as one picture, by attack stage.' },
  { verb: 'Respond', slug: 'soar', text: 'Playbooks that run on their own, with a second person on risky steps.' },
  { verb: 'Govern AI', slug: 'ai-guard', text: 'Control how your people and AI agents use AI, with proof for auditors.' },
];

export const governance = {
  title: 'Governance is built in, not added later',
  intro: 'Every product runs on the same controls: who can see what, where data lives and how evidence is kept.',
  points: [
    ['Each organization kept apart', 'Data, users, roles and settings are separate for every organization, including clients of a service provider.'],
    ['Access you approve', 'Partners work in your environment only through delegated access you approve, and every action lands in the activity log.'],
    ['Evidence you can verify', 'Signed log archives in your own storage, and audit packs an auditor can check independently.'],
  ],
};

export const advantages = [
  { title: 'One sign in for every product', text: 'SIEM, UEBA, threat intelligence, SOAR, investigation and AI Guard share users, roles, dashboards and reports.', instead: 'Instead of a separate console for every job' },
  { title: 'Every alert explains itself', text: 'Risk scores list their reasons, behaviour alerts show what is normal and AI decisions record why.', instead: 'Instead of scores nobody can question' },
  { title: 'Your logs in your storage', text: 'Recent logs stay in OBELUS for fast search; older logs move to storage you own, in the country you choose.', instead: 'Instead of paying to keep years of logs in hot storage' },
  { title: 'Built for regulators', text: 'Retention checks, a regulatory tab on every case and evidence exports shaped around CERT‑In, RBI, SEBI and DPDP.', instead: 'Instead of assembling evidence by hand at audit time' },
];

// ---- Microsoft style home (owner, 2026-11-18): design taken from
// microsoft.com, ideas and options from paloaltonetworks.com ----

export const promo = {
  title: 'OBELUS AI Guard is here',
  text: 'See and control how your people and AI agents use AI, with proof for your auditors.',
  cta: 'Learn more',
  href: '/products/ai-guard',
};

// Hero carousel. Each slide: a light band colour, copy, one button, a screen.
export const heroSlides = [
  {
    // Microsoft.com hero layout: ivory band, artwork on the left, copy and
    // one button on the right (owner request 2026-11-18, owner's artwork).
    band: '#f8f9f1',
    title: 'Security operations on one platform',
    text: 'Collect every log, find the attacks hiding in them and respond with the right checks, on one sign in.',
    cta: 'See the platform',
    href: '/products',
    art: 'platform', // drawn in SVG: components/common/HeroArt.jsx
    imageAlt: 'The OBELUS mark surrounded by its products: SIEM, UEBA, threat intelligence, SOAR, graph investigations and AI Guard',
  },
  {
    // Owner request 2026-11-19: AI Guard slide (launching soon badge and rocket
    // later removed by the owner); the former third slide (SIEM evidence / log retention) was removed.
    band: '#ede8f6',
    kicker: 'OBELUS AI Guard', // shown above the title in the AI Guard gradient
    title: 'Secure enterprise AI at the point of use',
    // owner's copy, 2026-11-19
    text: 'The unified AI security and governance layer for the enterprise. Get real-time visibility, inline control, and audit-ready proof across people, apps, autonomous agents, models, and MCP tools.',
    cta: 'Explore AI Guard',
    href: '/products/ai-guard',
    cta2: 'Read the overview',
    href2: 'https://learn.obelus.in/ai-guard/overview/',
    art: 'aiguard', // drawn in SVG: components/common/AiGuardArt.jsx
    imageAlt: 'The OBELUS AI Guard shield on frosted glass tiles',
  },
];

// Two more "Recommended for you" cards after the six products (owner
// 2026-11-19). No product page yet, so they link to the docs.
export const extraCards = [
  {
    key: 'assets',
    name: 'OBELUS Asset Management',
    text: 'Every machine and server in one list, filled in and kept current by the OBELUS agent.',
    photo: '/assets/img/photos/asset-management.webp',
    alt: 'An engineer with a laptop checking server racks in a data centre',
    href: 'https://learn.obelus.in/platform/overview/',
  },
  {
    key: 'reports',
    name: 'OBELUS Audit-ready Reports',
    text: "Compliance reports for your industry's rules, with the evidence an auditor can check.",
    photo: '/assets/img/photos/audit-reports.webp',
    alt: 'A person reviewing printed reports with charts next to a laptop',
    href: 'https://learn.obelus.in/compliance/overview/',
  },
];

export const quickLinks = [
  { icon: 'siem', label: 'Explore SIEM', href: '/products/siem' },
  { icon: 'aiguard', label: 'Explore AI Guard', href: '/products/ai-guard' },
  { icon: 'graph', label: 'See all products', href: '/products' },
  { icon: 'docs', label: 'Read the documentation', href: 'https://learn.obelus.in/', external: true },
];

// Palo Alto style "solutions by need": one tab per need, each with links.
export const solutions = [
  {
    tab: 'Detect threats',
    text: 'Find attacks across every system you run, including the ones no rule describes yet.',
    links: [
      ['Detection on every log', 'Eight rule engines mapped to MITRE ATT&CK', '/products/siem'],
      ['Behaviour analytics', 'Accounts and machines acting out of character', '/products/ueba'],
      ['Known bad indicators', 'Addresses, domains and files matched automatically', '/products/threat-intelligence'],
    ],
  },
  {
    tab: 'Respond faster',
    text: 'Move from alert to containment with the evidence gathered and the right checks in place.',
    links: [
      ['Playbooks with approvals', 'Isolate, disable and block with a second person on risky steps', '/products/soar'],
      ['Investigation graph', 'The whole incident as one picture, by attack stage', '/products/graph-investigations'],
      ['Cases with reasons', 'One incident per machine or person, with SLA timers', '/products/siem'],
    ],
  },
  {
    tab: 'Meet regulations',
    text: 'Keep logs, reports and evidence the way CERT‑In, RBI, SEBI and the DPDP Act expect.',
    links: [
      ['Signed log archives', 'Long term logs in your storage, verified day by day', '/products/siem'],
      ['Regulatory reporting', 'A regulatory tab on every case', '/products/siem'],
      ['AI compliance evidence', 'ISO 42001, EU AI Act and NIST AI RMF audit packs', '/products/ai-guard'],
    ],
  },
  {
    tab: 'Secure AI use',
    text: 'Say yes to AI at work without losing control of customer data or agents.',
    links: [
      ['Shadow AI discovery', 'Every AI app, agent, MCP server and local model', '/products/ai-guard'],
      ['Prompt and data protection', 'Personal data, passwords, keys and source code masked inline', '/products/ai-guard'],
      ['Central AI gateway', 'Approvals, limits and an emergency stop', '/products/ai-guard'],
    ],
  },
  {
    tab: 'Run a managed service',
    text: 'Serve many clients from one platform, with each client’s data kept apart.',
    links: [
      ['Delegated access', 'Work in a client only with access the client approves', 'https://learn.obelus.in/'],
      ['Client licences', 'Give each client the products they need', 'https://learn.obelus.in/'],
      ['Talk to our partner team', 'Plan your service with us', '/contact'],
    ],
  },
];

// Palo Alto style "here for you": cards by audience.
export const audiences = [
  {
    tab: 'Executives',
    cards: [
      ['briefing', 'Book a briefing', 'A short session on risk, regulation and where OBELUS fits.', '/request-demo'],
      ['building', 'About OBELUS', 'Who we are and the principles behind every product.', '/about'],
      ['shield', 'AI Guard for leaders', 'How to say yes to AI at work and still pass an audit.', '/products/ai-guard'],
    ],
  },
  {
    tab: 'Security teams',
    cards: [
      ['book', 'Documentation', 'Guides for every product and every security role.', 'https://learn.obelus.in/'],
      ['grid', 'All products', 'SIEM, UEBA, threat intelligence, SOAR, graph and AI Guard.', '/products'],
      ['play', 'See it working', 'A walkthrough on realistic sample data.', '/request-demo'],
    ],
  },
  {
    tab: 'Partners',
    cards: [
      ['handshake', 'Run OBELUS for clients', 'Multi tenant by design, with delegated access.', '/contact'],
      ['book', 'Partner guides', 'How to add clients, licences and access.', 'https://learn.obelus.in/'],
    ],
  },
  {
    tab: 'Customers',
    cards: [
      ['book', 'Help centre', 'Step by step guides and answers.', 'https://learn.obelus.in/'],
      ['chat', 'Contact us', 'Reach the OBELUS team in India, the USA or Canada.', '/contact'],
    ],
  },
];

// ---- Palo Alto content order (owner, 2026-11-18) ----
const L = 'https://learn.obelus.in/';

// Value band: three real figures from the product docs.
export const valueBand = {
  title: 'One platform, built to be checked',
  figures: [
    ['8', 'detection engines in OBELUS SIEM, from real time rules to sequences'],
    ['1,000+', 'AI Guard detections for personal data, secrets, injection and more, with new ones added all the time'],
    ['500+', 'ready made hunting queries, and the library keeps growing'],
  ],
  link: { label: 'See our platform approach', href: '/products' },
};

// Platform showcase: documentation links shown beside each product tab.
export const platformResources = {
  siem: [['SIEM overview', `${L}siem/overview/`], ['Detection rules', `${L}siem/concepts/detection-rules/`], ['Alerts and cases', `${L}siem/concepts/alerts-and-cases/`]],
  ueba: [['UEBA overview', `${L}ueba/overview/`], ['Anomalies and risk', `${L}ueba/concepts/anomalies-and-risk/`]],
  'threat-intelligence': [['Threat intelligence how to', `${L}siem/how-to/threat-intel/`], ['SIEM overview', `${L}siem/overview/`]],
  soar: [['SOAR overview', `${L}soar/overview/`]],
  'graph-investigations': [['Alerts and cases', `${L}siem/concepts/alerts-and-cases/`], ['Hunting languages', `${L}siem/concepts/hunting-languages/`]],
  'ai-guard': [['AI Guard overview', `${L}ai-guard/overview/`], ['Detectors', `${L}ai-guard/concepts/detectors/`], ['Agents and gateway', `${L}ai-guard/concepts/ai-agents-and-gateway/`]],
};

// Perspectives: reading from the public documentation.
export const perspectives = [
  { kind: 'Guide', title: 'How OBELUS fits together', text: 'Products, licences and the shared platform, in one page.', href: `${L}platform/overview/` },
  { kind: 'Concept', title: 'Keeping logs for regulators', text: 'Hot and cold retention, signed archives and integrity checks.', href: `${L}platform/concepts/log-retention/` },
  { kind: 'Concept', title: 'How detection rules work', text: 'Eight engines, MITRE ATT&CK mapping and what each one is for.', href: `${L}siem/concepts/detection-rules/` },
  { kind: 'Concept', title: 'Securing AI agents', text: 'The agent gateway, approved tools, approvals and the emergency stop.', href: `${L}ai-guard/concepts/ai-agents-and-gateway/` },
  { kind: 'Guide', title: 'Organizations and licences', text: 'Direct customers, service providers and their clients.', href: `${L}platform/concepts/organizations-and-licences/` },
  { kind: 'Guide', title: 'Guides for every role', text: 'What a SOC analyst, CISO or DPO does in OBELUS.', href: `${L}roles/` },
];
