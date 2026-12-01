// Built from the owner's AI Guard copy (2026-11-18), checked line by line
// against the docs and code. Changes from that copy, on purpose:
//   - no "pre-use model vulnerability scanning" (not built)
//   - "tamper evident", not "tamper-proof"; no "flight recorder" product name
//   - "live access graph", not "knowledge graph" (knowledge graph not deployed)
//   - browser isolation described for browser AI apps only
//   - no personal contact details on a public page; CTA goes to /request-demo
export default {
  slug: 'ai-guard',
  name: 'AI Guard',
  icon: 'aiguard',
  card: 'See and control how your people and AI agents use AI, with proof.',
  storyHideGlance: true, // no facts column in the story intro (owner 2026-11-19)
  // photo beside the six gaps (owner 2026-11-19, chosen over the tile
  // artwork): Pexels 8386437, see public/assets/img/photos/CREDITS.txt
  storyHidePeople: true, // no 'Who uses OBELUS AI Guard' carousel (owner 2026-11-19)
  storyHideTwoUp: true, // no screen + 'who uses it' photo block (owner 2026-11-19)
  storyIntroPhoto: '/assets/img/photos/aiguard-ai-everywhere.webp',
  storyIntroArtAlt: 'A robotic hand reaching into a glowing blue network of connected points',
  hero: {
    // Owner copy 2026-11-19, compressed to fit 4 lines at the owner's request.
    title: ['Govern enterprise AI.', 'Protect every interaction.'],
    lead:
      'OBELUS AI Guard discovers every AI app, agent, model, and interaction, bringing your entire AI ecosystem under continuous oversight. It enforces policies, standards, and regulations, protects against AI threats, data exposure, and misuse across the AI lifecycle, and keeps compliance continuous through automated safeguards, beyond reliance on human responsibility alone.',
    screen: 'aig-activity',
    screenTitle: 'OBELUS AI Guard · Prompts and answers',
    pillars: [
      { label: 'Check', text: 'Discover and inspect' },
      { label: 'Act', text: 'Enforce and contain' },
      { label: 'Prove', text: 'Audit and comply' },
    ],
  },
  glance: [
    ['1,000+', 'detections for personal data, secrets, code, prompt injection, hidden text and more, and growing'],
    ['Any sensitive data', 'personal data, passwords, API keys and source code masked before a prompt leaves your company'],
    ['People, apps, agents', 'AI chat apps, coding assistants, AI agents, MCP tools and models'],
    ['Allow · Detect · Block', 'every decision recorded, with the reason'],
  ],
  people: {
    photo: '/assets/img/photos/aiguard-laptop.webp',
    photoAlt: 'A person working with an AI chat assistant on a laptop',
    title: 'Who uses it day to day',
    items: [
      ['AI security owners', 'Decide which AI apps and agents are allowed, and with what limits.'],
      ['SOC analysts', 'Investigate blocked prompts, risky agents and AI alerts with the rest of their alerts.'],
      ['Data protection officers', 'See where personal data goes and prove it was protected.'],
      ['Compliance officers', 'Map AI use to ISO 42001, the EU AI Act, NIST AI RMF and India’s DPDP Act, and export an audit pack.'],
    ],
  },
  problem: {
    eyebrow: 'The challenge',
    // Owner copy 2026-11-19.
    title: 'AI Is Everywhere. Is Your Enterprise in Control?',
    intro:
      'Discover every AI asset. Understand every connection. Detect emerging threats. Enforce centralized guardrails. Maintain control over your evolving AI ecosystem.',
    // The six gaps (owner copy 2026-11-19), shortened to 1-2 line points
    // shown as plain points.
    list: 'check',
    items: [
      { title: 'Discovery gap', text: 'Shadow AI, unregistered agents and hidden integrations go unseen.' },
      { title: 'Intelligence gap', text: 'No view of what each AI asset connects to or can access.' },
      { title: 'Action control gap', text: 'Agents with broad permissions and tool access can act without control.' },
      { title: 'Threat visibility gap', text: 'The blast radius of a compromised AI asset is unknown.' },
      { title: 'Governance gap', text: 'Policies exist on paper but are not enforced where AI acts.' },
      { title: 'Accountability gap', text: 'No policy-linked evidence to prove what AI did, and why.' },
    ],
  },
  how: {
    title: 'Check it. Act on it. Prove it.',
    intro:
      // one business sentence per step (owner 2026-11-19)
      'One continuous cycle that keeps every AI asset visible, governed and accountable.',
    steps: [
      {
        mark: 'C', // letter in the circle instead of a number (owner 2026-11-19)
        title: 'Check: discover and inspect',
        text: 'Gain complete visibility of every AI asset and interaction across your enterprise.',
        points: ['Shadow AI found from logs, the endpoint agent and AI account connectors', 'Who can reach which data, on a live access graph', 'Detectors on prompts, answers and tool calls, with conversation context'],
      },
      {
        mark: 'A', // letter in the circle instead of a number (owner 2026-11-19)
        title: 'Act: enforce and contain',
        text: 'Enforce your AI policies in real time and contain risk before it reaches the business.',
        points: ['Mask personal data, financial IDs and secrets inline', 'Block and coach pages for unapproved AI apps', 'Human approval for high risk agent actions, and an emergency stop'],
      },
      {
        mark: 'P', // letter in the circle instead of a number (owner 2026-11-19)
        title: 'Prove: audit and comply',
        text: 'Prove responsible AI use with audit-ready evidence mapped to the regulations you follow.',
        points: ['Hash linked record of decisions and agent actions', 'Requirement to control to evidence, per framework', 'Audit pack an auditor can verify offline'],
      },
    ],
  },
  features: {
    title: 'One control point across every AI path',
    items: [
      // Business-outcome wording, owner 2026-11-19: what we do, not how.
      {
        art: 'data', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 0,
        title: 'Prompt and data protection',
        short: 'Inline DLP for every prompt',
        who: 'Data protection officer',
        text: 'Stop sensitive data from leaving through AI. AI Guard enforces data loss prevention on every prompt and response in real time, so teams keep using AI productively while personal data, credentials, intellectual property and regulated information stay inside your organization.',
        points: ['Personal, financial and regulated data protection', 'Credential, API key and source code leak prevention', 'Prompt injection and jailbreak defence', 'Two-way protection for prompts and AI responses'],
        screen: 'aig-activity',
        screenTitle: 'AI Guard · Prompts and answers',
      },
      {
        art: 'check', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 1,
        title: 'Shadow AI discovery',
        short: 'A complete AI inventory',
        who: 'AI security owner',
        text: 'Gain a complete inventory of the AI in use across your enterprise, sanctioned or not. Every AI application, browser extension, MCP server and local model is identified, classified by business purpose and brought under a clear governance decision.',
        points: ['Continuous shadow AI discovery', 'Unified AI asset inventory', 'Business-purpose classification of AI use', 'Monitoring coverage reporting'],
        screen: 'aig-discovery',
        screenTitle: 'AI Guard · Discovery',
      },
      {
        art: 'gateway', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 2,
        title: 'Central AI gateway', // renamed from 'Agent and MCP gateway' (owner 2026-11-19)
        short: 'Least privilege for autonomous AI',
        who: 'AI security owner · Platform team',
        text: 'Let autonomous agents work safely at enterprise scale. AI Guard enforces least-privilege access for agents and MCP tools, keeps every action within its approved task and budget, and keeps people in control of high-impact decisions.',
        points: ['End-to-end identity from user to agent to tool', 'Least-privilege tool access and tamper protection', 'Task-scope enforcement and spend limits', 'Human-in-the-loop approvals and an instant kill switch'],
        screen: 'aig-approvals',
        screenTitle: 'AI Guard · Approvals',
      },
      {
        art: 'graph', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 3,
        title: 'Live access graph',
        short: 'Your true AI exposure',
        who: 'SOC analyst · AI security owner',
        text: 'Understand your true AI exposure. A live map of people, agents, tools and data reveals who can reach what, the blast radius of any agent or credential, and risky combinations of permissions before they are exploited.',
        points: ['Real-time AI access graph with replay', 'Blast-radius analysis per agent or credential', 'Attack paths to sensitive data', 'Excessive-permission and toxic-combination detection'],
        screen: 'aig-map',
        screenTitle: 'AI Guard · Live map',
      },
      {
        art: 'prove', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 4,
        title: 'Compliance and proof',
        short: 'Audit-ready AI governance',
        who: 'Compliance officer',
        text: 'Turn AI governance into audit-ready evidence. Every regulatory requirement is mapped to the controls that address it and the evidence that proves it, so you can demonstrate compliance to auditors and regulators on demand.',
        points: ['ISO/IEC 42001, EU AI Act, NIST AI RMF', 'OWASP Top 10 for LLM and agentic applications', 'India DPDP Act, RBI and SEBI guidance', 'Independently verifiable audit packs'],
        screen: 'aig-compliance',
        screenTitle: 'AI Guard · Compliance',
      },
    ],
  },
  scenarios: {
    title: 'What it looks like in practice',
    items: [
      {
        title: 'Customer IDs pasted into a chatbot',
        situation: 'A developer pastes source code with a database password and an API key into an AI chat app to ask for a fix.',
        action: 'The password and key are replaced with placeholders before the prompt leaves, and restored in the answer.',
        result: 'The employee gets their draft. The customer’s data never reaches the model.',
      },
      {
        title: 'A coding assistant tries to send an API key',
        situation: 'A developer’s coding agent includes a production API key in a request to an external model.',
        action: 'The secrets detector blocks the request through the coding agent hook.',
        result: 'The key stays inside, and the developer sees why.',
      },
      {
        title: 'An agent reads a page with hidden instructions',
        situation: 'A support agent reads a web page that secretly tells it to email CRM data to an unknown address.',
        action: 'Injection and destination checks fire, the tool call is refused, and the agent can be stopped from the emergency stop.',
        result: 'No data leaves, and the team has the full chain of what the agent tried.',
      },
      {
        title: 'Quarter end audit',
        situation: 'The compliance officer needs to show how AI use was governed for ISO 42001 and DPDP.',
        action: 'They export the audit pack: evidence, manifest and ledger check.',
        result: 'The auditor can verify it independently.',
      },
    ],
  },
  matrix: {
    title: 'From threat to evidence',
    intro: 'For each AI risk: how AI Guard sees it, how it stops it, and what you can show afterwards.',
    columns: ['Risk', 'Detect (visibility)', 'Enforce (control)', 'Prove (evidence)'],
    rows: [
      ['Shadow AI', 'Discovery of AI apps, extensions, local models and MCP servers', 'Block and coach pages; isolated browsing for risky AI sites', 'Inventory with status and owner'],
      ['Data and secret leaks', 'Detectors for personal data, passwords, keys, secrets and code', 'Inline masking before the prompt leaves', 'A record for every masked or blocked prompt'],
      ['Prompt injection', 'Detectors on prompts, answers, documents and tool results', 'Block by policy, tested with red teaming', 'Decision with the reason it was made'],
      ['Agent hijack', 'Checks against the agent’s approved task', 'Approval for high risk actions; emergency stop', 'Identity chain for each tool call'],
      ['Compliance gaps', 'Policies mapped to framework requirements', 'Enforced through signed policy bundles', 'Exportable audit pack'],
      ['Runaway spend', 'Token and API cost tracking per team, app and agent', 'Budgets checked before each model call', 'Budget and limit events in the record'],
    ],
  },
  standards: {
    title: 'Mapped to the AI frameworks regulators use',
    // owner 2026-11-19: say the list is growing, not final
    intro: 'Requirements are traced to controls and evidence, and the library keeps growing as new AI regulations and standards arrive. Rule packs are checks, not legal advice.',
    more: 'More frameworks being added',
    items: ['ISO/IEC 42001', 'EU AI Act', 'NIST AI RMF', 'NIST AI 600-1', 'OWASP Top 10 for LLM Applications', 'OWASP Top 10 for Agentic Applications', 'India DPDP Act', 'MITRE ATLAS'],
  },
  faq: [
    { q: 'Do we have to block AI to use this?', a: 'No. Most teams use AI Guard to say yes to AI safely: approved apps work normally, sensitive data is masked, and only risky use is blocked.' },
    { q: 'Do you store our prompts?', a: 'By default AI Guard records the decision without the prompt text. You can choose to keep prompt text if you need it for investigations.' },
    { q: 'Which AI models and tools does it work with?', a: 'It works as a proxy or API in front of the major model providers, with hooks for popular coding assistants, the OBELUS endpoint agent for AI apps people use, and a gateway for AI agents, MCP and agent to agent calls.' },
    { q: 'What happens if an AI agent does something dangerous?', a: 'High risk actions can be held for a person to approve, and any agent can be stopped at once with the emergency stop.' },
    { q: 'Does it need OBELUS SIEM?', a: 'No. AI Guard can be licensed on its own. With SIEM, its alerts join your other alerts and cases.' },
    { q: 'Can it run in our own data centre?', a: 'Yes. Scan nodes can run on-premises, including in environments with no internet access, with policies signed by the control plane.' },
  ],
  cta: {
    title: 'Ready to secure your enterprise AI?',
    text: 'Talk to the OBELUS team about bringing visibility, runtime control and audit ready proof to how your organization uses AI.',
  },
};
