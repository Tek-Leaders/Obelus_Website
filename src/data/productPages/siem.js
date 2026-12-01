export default {
  slug: 'siem',
  name: 'SIEM',
  icon: 'siem',
  card: 'Every log in one place, watched around the clock.',
  hero: {
    title: ['Every security event', 'in one place'],
    lead:
      'OBELUS SIEM collects the logs from your laptops, servers, cloud accounts and firewalls, puts them in one common format, and watches them day and night. When something looks like an attack, your team gets one clear case to work on instead of a thousand raw alerts.',
    screen: 'siem-alerts',
    screenTitle: 'OBELUS SIEM · Alerts',
  },
  glance: [
    ['8', 'detection engines, from real time rules to sequences and threat intel matching'],
    ['3,000+', 'detection rules, with new ones added all the time'],
    ['500+', 'ready made hunting queries, and the library keeps growing'],
    ['Your storage', 'for long term logs, with a signed record for every archived day'],
  ],
  people: {
    photo: '/assets/img/photos/siem-analyst.webp',
    photoAlt: 'A security analyst reviewing events on two monitors',
    title: 'Who uses it day to day',
    items: [
      ['SOC analysts', 'Work through alerts and cases, with the evidence already gathered.'],
      ['Threat hunters', 'Ask questions of all your logs in KQL or ES|QL and save the useful ones.'],
      ['SOC managers and CISOs', 'Track response times, SLA breaches and coverage on dashboards and reports.'],
      ['Compliance teams', 'Keep logs for as long as regulators ask and prove they were not changed.'],
    ],
  },
  problem: {
    title: 'Most teams are not short of logs. They are short of answers.',
    intro:
      'Every product in your network writes its own logs, in its own format, to its own console. Attacks move across all of them.',
    items: [
      {
        tag: 'Scattered data',
        title: 'Logs live in a dozen places',
        text: 'Windows, Microsoft 365, your firewall and your cloud all describe the same sign in differently. Nobody can see the whole picture.',
      },
      {
        tag: 'Alert overload',
        title: 'Too many alerts, too little context',
        text: 'Analysts spend the day on single alerts that turn out to be noise, while the real incident is split across five of them.',
      },
      {
        tag: 'Regulator pressure',
        title: 'Retention and reporting deadlines',
        text: 'Regulators expect months of logs, evidence of what happened and incident reports on time. Storage gets expensive fast.',
      },
    ],
  },
  how: {
    title: 'From raw logs to a closed case',
    steps: [
      {
        title: 'Collect',
        text: 'Logs arrive from the OBELUS endpoint agent, cloud integrations such as Microsoft 365 and Entra ID, and collectors for firewalls and servers.',
      },
      {
        title: 'Translate',
        text: 'Every event is translated into one common format, so a user name or IP address is called the same thing everywhere. The original log is kept with it.',
      },
      {
        title: 'Detect',
        text: 'Detection rules mapped to MITRE ATT&CK run in real time and on a schedule. UEBA, threat intelligence and AI Guard add their own findings.',
      },
      {
        title: 'Group into cases',
        text: 'Related alerts on the same machine or person become one incident, with a risk score, an SLA timer and the evidence attached.',
      },
      {
        title: 'Investigate and report',
        text: 'Hunt across all your data, follow the attack on the investigation graph, run a response playbook and produce the report.',
      },
    ],
  },
  features: {
    title: 'What your team gets',
    items: [
      {
        art: 'act', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 0,
        title: 'Alerts with a reason',
        short: 'Context-aware risk scoring',
        who: 'SOC analyst',
        text: 'Cut through alert noise with risk scoring that explains itself. Every alert is weighed against asset criticality, threat intelligence, user risk and the rule\'s own track record, so your analysts work the threats that matter first and can defend every decision.',
        points: ['Explainable risk score on every alert', 'MITRE ATT&CK tactic and full entity context', 'One-click escalation to case, hunt or playbook', 'Behaviour anomalies explained in plain terms'],
        screen: 'siem-alerts',
        screenTitle: 'SIEM · Alerts',
      },
      {
        art: 'prove', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 1,
        title: 'Cases, not piles of alerts',
        short: 'Incident-centric operations',
        who: 'SOC analyst · Incident responder',
        text: 'Turn thousands of alerts into a handful of incidents. OBELUS correlates activity by machine and person, links related incidents into one attack story and escalates multi-stage attacks automatically, so your SOC responds to campaigns, not noise.',
        points: ['Automatic incident correlation and storylines', 'Severity escalation for multi-tactic attacks', 'SLA-driven workflow with full case history', 'Built-in CERT-In, RBI, SEBI and DPDP reporting'],
        screen: 'siem-case',
        screenTitle: 'SIEM · Cases',
      },
      {
        art: 'threat', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 2,
        title: 'Eight ways to detect',
        short: 'Eight detection engines',
        who: 'Detection engineer',
        text: 'Detect what single-rule tools miss. Eight purpose-built detection engines cover everything from real-time matching to multi-step attack sequences, backed by a 3,000+ rule library mapped to MITRE ATT&CK and growing every week.',
        points: ['Real-time, sequence, threshold and new-terms detection', 'ES|QL, machine learning, indicator match and AI Guard engines', '3,000+ rules mapped to MITRE ATT&CK', 'Coverage gaps by tactic, at a glance'],
        screen: 'siem-rules',
        screenTitle: 'SIEM · Rules',
      },
      {
        art: 'siem', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 3,
        title: 'Hunting in plain queries',
        short: 'Proactive threat hunting',
        who: 'Threat hunter',
        text: 'Find attackers before they find your data. Analysts hunt across every log with KQL or ES|QL, starting from a library of 500+ expert hunts, and turn every result into instant visual insight.',
        points: ['500+ ready-made hunts, constantly expanding', 'KQL and ES|QL across all your telemetry', 'Instant charts for every result', 'Strict tenant isolation for every query'],
        screen: 'siem-hunt',
        screenTitle: 'SIEM · Advanced hunting',
      },
      {
        art: 'assets', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 4,
        title: 'Long term logs you control',
        short: 'Sovereign, tamper-evident retention',
        who: 'Compliance officer · CISO',
        text: 'Meet retention mandates without runaway storage costs. Hot data stays searchable in OBELUS while older logs move to storage you own, in the country you choose, with cryptographic proof that nothing was altered.',
        points: ['Hot and cold tiers with data sovereignty', 'Tamper-evident, chained daily manifests', 'One-click archive integrity verification', 'CERT-In, RBI and SEBI retention checks'],
        screen: 'siem-retention',
        screenTitle: 'SIEM · Log retention',
      },
    ],
  },
  scenarios: {
    title: 'What it looks like on a normal working day',
    items: [
      {
        title: 'Someone is guessing passwords on a domain controller',
        situation: 'Hundreds of failed sign ins hit your most important server in a few minutes.',
        action: 'A threshold rule fires. Because the server is marked critical, the risk score goes up, and a case opens with an SLA timer.',
        result: 'The analyst on shift sees one high priority case, not hundreds of log lines.',
      },
      {
        title: 'A document opens, then runs a script',
        situation: 'An employee opens an invoice attachment, and a few seconds later a script starts on their laptop.',
        action: 'A sequence rule links the two events. Every alert on that laptop is gathered into one incident with a timeline by attack stage.',
        result: 'The team sees the whole chain at once and can contain the laptop from the case.',
      },
      {
        title: 'An auditor asks for six months of logs',
        situation: 'A regulator needs firewall and sign in logs going back 180 days, and proof they are complete.',
        action: 'Recent days come from OBELUS; older days come from your own archive, each with its signed manifest.',
        result: 'The evidence comes from one place, with an integrity check the auditor can run.',
      },
    ],
  },
  candid: {
    title: 'Straight answers',
    does: [
      'Ships parsers for Windows, Linux, macOS, Microsoft 365, Entra ID, major firewalls, cloud platforms and endpoint products, with more added regularly.',
      'Lets you run SIEM on its own, or together with UEBA, AI Guard and SOAR on the same sign in.',
    ],
    doesnt: [
      'Read every log format in the world on day one. If a source you need is not on the list yet, tell us and we will plan it with you.',
      'Replace your analysts. It gives them better cases and more time.',
    ],
  },
  standards: {
    title: 'Built with regulators in mind',
    intro: 'Retention rules, case reporting and evidence exports follow what these frameworks ask for.',
    items: ['MITRE ATT&CK', 'CERT‑In directions (incl. 180-day logs)', 'RBI cyber security framework', 'SEBI CSCRF', 'India DPDP Act'],
  },
  faq: [
    {
      q: 'What is a SIEM, in one sentence?',
      a: 'It is the system that gathers security logs from everything you own, watches them for signs of an attack, and helps your team investigate and respond.',
    },
    {
      q: 'Do we need to replace the security tools we already have?',
      a: 'No. OBELUS SIEM reads the logs your existing tools already produce, such as your firewall, endpoint protection and Microsoft 365, and brings them together.',
    },
    {
      q: 'Where is our data stored?',
      a: 'Recent logs are kept in OBELUS for fast search. Long term logs go to storage you own and choose the location of, so you stay in control of cost and data residency.',
    },
    {
      q: 'Can a managed security provider run it for us?',
      a: 'Yes. OBELUS is built for service providers too. A partner can work in your environment only through access that you approve, and your data stays separate from every other client.',
    },
    {
      q: 'How long does it take to get started?',
      a: 'It depends on how many sources you connect. The endpoint agent and cloud integrations can send data on the first day; firewalls and custom sources are added during onboarding.',
    },
  ],
};
