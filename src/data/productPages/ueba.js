export default {
  slug: 'ueba',
  name: 'UEBA',
  icon: 'ueba',
  card: 'Spot the person or machine that stops behaving like itself.',
  hero: {
    title: ['Spot the account', 'that is not itself'],
    lead:
      'Rules catch what you already know is bad. OBELUS UEBA learns what is normal for each person and each machine in your organization, and warns you when one of them starts doing something unusual, even when no rule says it is wrong.',
    screen: 'ueba-entities',
    screenTitle: 'OBELUS UEBA · Entities',
  },
  glance: [
    ['Per person', 'and per machine: each one is compared with its own history'],
    ['0 to 100', 'score for every anomaly, adding up into one risk number per entity'],
    // owner 2026-11-19: describe the ontology based situation graph, not a model count
    ['Situation graph', 'an ontology based model of each person’s role, peers and context, so no user is flagged unnecessarily'],
    ['Your SIEM', 'works with OBELUS SIEM, or platforms such as Splunk, QRadar and Sentinel'],
  ],
  people: {
    photo: '/assets/img/photos/ueba-team.webp',
    photoAlt: 'Colleagues working on laptops around a table',
    title: 'Who uses it day to day',
    items: [
      ['SOC analysts', 'See why a user was flagged, with the normal value next to what was seen.'],
      ['Insider risk teams', 'Put departing staff or privileged accounts on a watchlist so every oddity counts more.'],
      ['Threat hunters', 'Start from the riskiest users and hosts instead of from a blank query.'],
      ['Teams on another SIEM', 'Add behaviour analytics without moving away from the platform they have.'],
    ],
  },
  problem: {
    title: 'The hardest attacks look like normal work',
    intro: 'A stolen password signs in the same way the real person does. A disgruntled employee uses access they already have.',
    items: [
      {
        tag: 'Stolen accounts',
        title: 'Valid credentials, wrong person',
        text: 'Once an attacker has a real password, most rules see a normal sign in. The difference is in the time, the place and what happens next.',
      },
      {
        tag: 'Insider risk',
        title: 'People misusing access they have',
        text: 'Downloading far more than usual or touching systems outside their job does not break any single rule.',
      },
      {
        tag: 'Alert fatigue',
        title: 'Every small oddity is a separate alert',
        text: 'Without a running score per person, analysts chase ten small alerts instead of seeing one person whose risk keeps climbing.',
      },
    ],
  },
  how: {
    title: 'How UEBA learns what normal looks like',
    steps: [
      { title: 'Read your events', text: 'Events come from OBELUS SIEM, or from the data platform you already use, all translated into one common format.' },
      { title: 'Learn normal', text: 'Models learn, for each user and host, what is usual: when they sign in, from where, how much they send, which programs they run.' },
      { title: 'Score the unusual', text: 'Anything far from normal becomes an anomaly with a score from 0 to 100, and adds to that person’s or machine’s risk.' },
      { title: 'Alert when it adds up', text: 'When risk passes your alert level, a UEBA alert appears with the evidence. It can open a case or go to the tools you already use.' },
    ],
  },
  features: {
    title: 'What your team gets',
    items: [
      {
        art: 'ueba', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 0,
        title: 'One risk number per person',
        short: 'Unified entity risk',
        who: 'SOC analyst',
        text: 'See your riskiest people, devices and addresses in one view. OBELUS builds a living risk profile for every entity, so insider threats and compromised accounts rise to the top while stale noise fades away on its own.',
        points: ['Risk ranking across users, hosts and IP addresses', 'Entity timelines for instant context', 'Automatic risk decay to suppress noise', 'Balanced scoring that no single signal can dominate'],
        screen: 'ueba-entities',
        screenTitle: 'UEBA · Entities',
      },
      {
        art: 'check', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 1,
        title: 'Clear reasons, not black boxes',
        short: 'Explainable behaviour analytics',
        who: 'SOC analyst · Manager',
        text: 'Act on anomalies with confidence. Every finding shows exactly what changed compared with normal behaviour, so analysts and managers understand the risk instantly, and analyst feedback keeps accuracy improving over time.',
        points: ['Why-flagged explanation on every alert', 'Observed versus normal behaviour, side by side', 'Analyst feedback loop for continuous tuning', 'Fine-grained thresholds per detection'],
        screen: 'ueba-anomaly',
        screenTitle: 'UEBA · Anomalies',
      },
      {
        art: 'agent', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 2,
        title: 'Watchlists',
        short: 'Targeted insider risk monitoring',
        who: 'Insider risk team',
        text: 'Focus on the people who matter most to your risk. Place departing employees, contractors and privileged accounts on watchlists so their unusual behaviour reaches your analysts sooner.',
        points: ['Risk amplification per watchlist', 'Instant add and remove of entities', 'Watchlist context inside SIEM alerts'],
        screen: 'ueba-entities',
        screenTitle: 'UEBA · Watchlists',
      },
      {
        art: 'siem', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 3,
        title: 'Works with the SIEM you have',
        short: 'Works with any SIEM',
        who: 'Security architect',
        text: 'Add behaviour analytics without replacing your stack. OBELUS UEBA works with OBELUS SIEM or alongside Splunk, QRadar, Microsoft Sentinel, Elasticsearch and Kafka, enriching the platform you already trust.',
        points: ['Native integrations with leading SIEM platforms', 'Alerts out to Splunk, Sentinel, webhook or syslog (CEF)', 'Risk enrichment for related SIEM alerts', 'Custom detections from OBELUS Develop'],
        screen: 'ueba-anomaly',
        screenTitle: 'UEBA · Settings',
      },
    ],
  },
  scenarios: {
    title: 'What it looks like in practice',
    items: [
      {
        title: 'A 3 a.m. sign in from a new country',
        situation: 'A finance user signs in at an unusual hour, from a country they have never signed in from, and uploads far more than usual.',
        action: 'Three models flag the time, the location and the volume. Together they push the user’s risk over the alert level.',
        result: 'One UEBA alert, with all three reasons, opens a case for the team.',
      },
      {
        title: 'A program that has never run before',
        situation: 'A server starts a rare parent and child process pair that no rule is written for.',
        action: 'The suspicious process model scores it as rare for that server and records an anomaly.',
        result: 'The team looks at it while it is still one machine.',
      },
      {
        title: 'Adding behaviour analytics to another SIEM',
        situation: 'A company already runs another SIEM and does not want to move.',
        action: 'UEBA reads events from that platform and sends its alerts back into it.',
        result: 'Behaviour analytics without a migration project.',
      },
    ],
  },
  candid: {
    title: 'Straight answers',
    does: ['Learns from your own events, not from someone else’s idea of normal.', 'Explains every alert in plain terms.'],
    doesnt: [
      'Detect on day one. Models need some history before they know what normal looks like.',
      'Compare people with their peers everywhere. That needs team and role data, and works where you provide it.',
    ],
  },
  faq: [
    { q: 'What does UEBA stand for?', a: 'User and Entity Behaviour Analytics. "Entities" means machines and IP addresses as well as people.' },
    {
      q: 'How is it different from SIEM rules?',
      a: 'A rule describes something known to be bad. UEBA does not need that: it notices when a person or machine does something unusual for them.',
    },
    { q: 'How long before it is useful?', a: 'Models need a period of history to learn what is normal. The more history you can give it at the start, the sooner it is useful.' },
    { q: 'Do we need OBELUS SIEM to use it?', a: 'No. UEBA can be licensed on its own and read from the data platform you already run.' },
    { q: 'Will it flag everyone who works late once?', a: 'No. One unusual event is a small anomaly. Alerts come when several unusual things add up for the same person or machine.' },
  ],
};
