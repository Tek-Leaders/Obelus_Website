export default {
  slug: 'threat-intelligence',
  name: 'Threat Intelligence',
  icon: 'tip',
  card: 'Know when you are talking to a known bad address, domain or file.',
  hero: {
    title: ['Know when you touch', 'something dangerous'],
    lead:
      'Security researchers and industry groups publish lists of addresses, websites and files used in attacks. OBELUS checks your activity against them automatically, and lets your analysts look up any of them in one click.',
    screen: 'intel-indicators',
    screenTitle: 'OBELUS · Threat Intelligence',
  },
  glance: [
    ['4 types', 'of indicators matched: IP addresses, domains, links and file fingerprints'],
    ['1 click', 'to look up any address or file from an alert or case'],
    ['Your feeds', 'alongside feeds shared by OBELUS, each with its own trust score'],
    ['Built in', 'to OBELUS SIEM, feeding risk scores and AI Guard'],
  ],
  people: {
    photo: '/assets/img/photos/intel-datacenter.webp',
    photoAlt: 'A row of server racks in a data centre',
    title: 'Who uses it day to day',
    items: [
      ['Threat intel analysts', 'Manage feeds and indicators, set trust and expiry.'],
      ['SOC analysts', 'See at a glance whether an address in an alert is known to be bad.'],
      ['Regulated firms', 'Load the advisories their sector CERT sends as a CSV file.'],
    ],
  },
  problem: {
    title: 'Known threats should not get through unnoticed',
    items: [
      { tag: 'Speed', title: 'Known attacker addresses slip by', text: 'Attackers reuse servers and domains. If nobody is checking, a connection to one looks like any other.' },
      { tag: 'Wasted time', title: 'Copying values between websites', text: 'Analysts paste addresses into several lookup sites, one at a time, for every alert.' },
      { tag: 'Scattered lists', title: 'Advisories arrive in many formats', text: 'Sector CERTs, partners and vendors send indicators by email, CSV and feed, and they go stale.' },
    ],
  },
  how: {
    title: 'How threat intelligence works in OBELUS',
    steps: [
      { title: 'Load feeds', text: 'Feeds shared by OBELUS arrive ready to use. Add your own from a URL, an API or a CSV, on a schedule.' },
      { title: 'Keep them tidy', text: 'Each indicator has a type, trust score, validity window and labels. Mark your own allow and block lists.' },
      { title: 'Match automatically', text: 'Indicator Match rules compare your events with the indicators and raise an alert when they meet.' },
      { title: 'Look up in one click', text: 'Click any address, domain or file in an alert to see your own data and your lookup providers side by side.' },
    ],
  },
  features: {
    title: 'What your team gets',
    items: [
      {
        art: 'threat', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 0,
        title: 'Indicators in one place',
        short: 'Unified indicator management',
        who: 'Threat intel analyst',
        text: 'Bring every threat indicator into one trusted source of truth. Indicators from all your feeds are consolidated with full provenance, confidence and lifecycle, so your defences act on intelligence you can rely on.',
        points: ['Consolidated indicators with source and confidence', 'Allow and block lists in one place', 'Automatic expiry of stale indicators', 'Built-in WHOIS enrichment'],
        screen: 'intel-indicators',
        screenTitle: 'Threat Intelligence · Indicators',
      },
      {
        art: 'siem', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 1,
        title: 'Feeds on your schedule',
        short: 'Intelligence from every source',
        who: 'Threat intel analyst',
        text: 'Combine community, commercial and sector intelligence on your terms. Every feed carries its own trust score, sharing label and schedule, so you control exactly what drives your detections.',
        points: ['URL, API and CSV feed ingestion', 'Trust scoring per feed', 'TLP-based sharing controls', 'Feed health at a glance'],
        screen: 'intel-feeds',
        screenTitle: 'Threat Intelligence · Manage Feeds',
      },
      {
        art: 'check', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 2,
        title: 'One click lookups',
        short: 'Instant investigation context',
        who: 'SOC analyst',
        text: 'Answer the question that matters in seconds: have we seen this before? One click on any address, domain, link or file hash shows your own sightings next to what your feeds and providers know.',
        points: ['Internal sightings and external verdicts, side by side', 'Bring-your-own provider integrations', 'Privacy-safe: internal addresses never leave', 'Behaviour risk in the same view'],
        screen: 'intel-lookup',
        screenTitle: 'Threat Intelligence · Lookup',
      },
    ],
  },
  scenarios: {
    title: 'What it looks like in practice',
    items: [
      {
        title: 'A web server calls a known attacker address',
        situation: 'One of your servers connects out to an address listed in a shared feed as attacker infrastructure.',
        action: 'An Indicator Match rule raises an alert, and the alert’s risk score goes up because of the match.',
        result: 'The analyst sees the match and the feed it came from, and can block the address.',
      },
      {
        title: 'Your sector CERT sends an advisory',
        situation: 'A list of suspicious domains arrives as a spreadsheet.',
        action: 'The analyst uploads it as a CSV, sets a trust score and an expiry date.',
        result: 'Your logs are checked against the new list from then on.',
      },
    ],
  },
  candid: {
    title: 'Straight answers',
    does: ['Comes with OBELUS SIEM; no separate product to buy.', 'Also feeds AI Guard’s check for dangerous web addresses.'],
    doesnt: ['Include paid lookup services. You connect the providers you already have accounts with, using your own keys.'],
  },
  faq: [
    { q: 'What is an "indicator"?', a: 'A piece of evidence linked to an attack: an IP address, a website, a link or the fingerprint (hash) of a file.' },
    { q: 'Is it a separate product?', a: 'No. Threat intelligence is part of OBELUS SIEM.' },
    { q: 'Do our internal addresses leave the company during lookups?', a: 'No. Internal addresses are never sent to outside lookup providers.' },
    { q: 'Can we add the advisories we receive from our regulator or CERT?', a: 'Yes. Upload them as a CSV or connect them as a feed, with your own trust score and expiry.' },
  ],
};
