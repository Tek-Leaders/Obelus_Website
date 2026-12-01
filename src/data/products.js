// Content for the products overview (/products). Each product's own page
// lives in data/productPages; the cards below link to those pages.

export const productsIntro = {
  eyebrow: 'Products',
  title: ['Six security products', 'on one platform'],
  body:
    'OBELUS brings security monitoring, behaviour analytics, threat intelligence, automated response, investigation and AI security together on one sign in. Each product works on its own, so you can start with what you need today and add the rest later.',
};

export const productGroups = [
  {
    title: 'Detect and investigate',
    text: 'See what is happening across your company and understand it quickly.',
    slugs: ['siem', 'ueba', 'threat-intelligence', 'graph-investigations'],
  },
  {
    title: 'Respond',
    text: 'Act on what you find, with the right checks in place.',
    slugs: ['soar'],
  },
  {
    title: 'Secure AI',
    text: 'Use AI at work without losing control of your data.',
    slugs: ['ai-guard'],
  },
];

// How the products feed each other, left to right.
export const platformFlow = [
  { title: 'Your data', text: 'Laptops, servers, cloud, firewalls, AI apps and agents' },
  { title: 'Detect', text: 'SIEM rules, UEBA behaviour, threat intelligence, AI Guard detectors' },
  { title: 'Investigate', text: 'One case per incident, with the investigation graph' },
  { title: 'Respond', text: 'SOAR playbooks and AI Guard actions, with approvals' },
  { title: 'Prove', text: 'Reports, retention and audit evidence for regulators' },
];

export const industries = [
  {
    title: 'Banking and financial services',
    photo: '/assets/img/photos/industry-banking.webp',
    alt: 'A finance team reviewing reports at a table',
    text: 'Log retention, case reporting and evidence shaped around RBI, SEBI and CERT‑In expectations, and AI Guard for teams adopting AI with customer data.',
  },
  {
    title: 'Healthcare',
    photo: '/assets/img/photos/industry-healthcare.webp',
    alt: 'A doctor working on a laptop',
    text: 'Watch who opens patient systems and when, catch accounts behaving out of character, and keep patient data out of public AI tools.',
  },
  {
    title: 'Manufacturing',
    photo: '/assets/img/photos/industry-manufacturing.webp',
    alt: 'Engineers in a factory looking at a tablet',
    text: 'One view across office IT and plant networks, and a clear picture of who can reach your most important systems.',
  },
  {
    title: 'Managed security providers',
    photo: '/assets/img/photos/industry-it-services.webp',
    alt: 'An IT technician working at a terminal in a server room',
    text: 'Run many clients from one platform. Each client’s data stays separate, and you work in their environment only with access they approve.',
  },
];
