// Case management: the built-in ITSM of OBELUS (owner 2026-11-19: "case
// management means like inbuilt ITSM"). Every line below is checked against
// case-management-ocsf and UI-ocsf (statuses, priorities, SLA policy and
// scheduler, bulk actions, Jira connector, regulatory deadlines). Not claimed
// because not working yet: SLA breach emails, ServiceNow/Slack, case merge,
// task checklists, case PDF export, two-way Jira sync.
export default {
  slug: 'case-management',
  name: 'Case Management',
  icon: 'graph',
  card: 'Cases with owners, SLA timers and full history, built into OBELUS.',
  hero: {
    title: ['Every incident, owned', 'and closed on time'],
    lead:
      'OBELUS has case management built in. When alerts point to a real incident, a case opens with a number, a priority and an SLA. Your team assigns it, works it with the evidence and notes in one place, and closes it with a reason, without copying alerts into a separate ticket system.',
    screen: 'siem-case',
    screenTitle: 'OBELUS · Case',
  },
  glance: [
    ['4 statuses', 'Open, In progress, Resolved and Closed, with five priorities from Critical to Informational'],
    ['2 SLA timers', 'response and resolution, set per priority and per case type'],
    ['200 cases', 'assigned, moved or closed at once with bulk actions'],
    ['6h · 24h · 72h', 'CERT-In, RBI, SEBI and DPDP reporting windows tracked on the case'],
  ],
  people: {
    photo: '/assets/img/photos/graph-investigation.webp',
    photoAlt: 'A team looking closely at documents and a laptop while working a case',
    title: 'Who works the cases',
    items: [
      ['SOC analysts', 'Pick up a case with its alerts, evidence and notes already attached.'],
      ['SOC managers', 'See who owns what, what is due soon and what has breached its SLA.'],
      ['Incident responders', 'Run a playbook from the case, with a second person approving.'],
      ['Compliance teams', 'Track regulator reporting windows and export the report from the case.'],
    ],
  },
  problem: {
    title: 'Alerts are not work items',
    items: [
      { tag: 'Ownership', title: 'Alerts pile up with no owner', text: 'Without a case, nobody knows who is looking at what, or whether it was ever finished.' },
      { tag: 'Tools', title: 'Tickets live somewhere else', text: 'Copying alerts into a separate ticket tool loses the evidence and the history along the way.' },
      { tag: 'Time', title: 'Deadlines run on the clock', text: 'Response targets and regulator reporting windows are easy to miss when they are tracked by memory.' },
    ],
  },
  how: {
    title: 'How a case moves',
    steps: [
      { title: 'Open', text: 'A case opens from related alerts, or an analyst creates one. It gets a case number, a priority and the SLA that fits its type.' },
      { title: 'Assign', text: 'Set an owner and collaborators, add tags, and link related cases so the whole story stays together.' },
      { title: 'Work', text: 'Moving the case to In progress records the response time. Add evidence, notes and files; every change is written to the history.' },
      { title: 'Close', text: 'Resolve or close with a classification and a reason. The case’s alerts close with it, and reopening needs permission.' },
    ],
  },
  features: {
    title: 'What your team gets',
    items: [
      {
        art: 'act', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 0,
        title: 'SLA timers you can see',
        short: 'SLA-driven response',
        who: 'SOC manager',
        text: 'Never miss a response target again. Every case carries response and resolution SLAs by priority and type, with at-risk and breached cases surfaced instantly, so managers keep the whole SOC on time.',
        points: ['Response and resolution SLAs per priority', 'Due-soon, overdue and breached visibility', 'Measured response and resolution times', 'Case ageing for backlog control'],
        screen: 'siem-case',
        screenTitle: 'Case · SLA',
      },
      {
        art: 'prove', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 1,
        title: 'Everything about the incident in one case',
        short: 'A single source of truth for every incident',
        who: 'SOC analyst',
        text: 'Investigate, collaborate and close in one place. Alerts, logs, files and findings live inside the case with a complete, immutable change history, so nothing gets lost between people or shifts.',
        points: ['Ownership, collaborators and tagging', 'Linked cases for complete incident context', 'Evidence, files and response plans in the case', 'Full audit history on every case'],
        screen: 'siem-case',
        screenTitle: 'Case · Evidence',
      },
      {
        art: 'soar', // feature illustration icon (owner 2026-11-19: no product screens)
        tone: 2,
        title: 'Act from the case, with a second check',
        short: 'Response built into the case',
        who: 'Incident responder',
        text: 'Move from investigation to action without switching tools. With OBELUS SOAR, playbooks run straight from the case under maker-checker control, and every result flows back into the record.',
        points: ['One-click playbooks from any case', 'Two-person approval for high-impact actions', 'Results captured in the case record', 'Human sign-off required to close'],
        screen: 'soar-approval',
        screenTitle: 'Case · Playbook approval',
      },
    ],
  },
  scenarios: {
    title: 'What it looks like in practice',
    items: [
      {
        title: 'A case is about to miss its SLA',
        situation: 'A high priority case has had no response for most of its window.',
        action: 'The case list shows it as due soon, then breached, and the breach is recorded in its history.',
        result: 'The manager spots it in the list and reassigns it.',
      },
      {
        title: 'A reportable incident at a bank',
        situation: 'An incident falls under RBI reporting rules.',
        action: 'The case’s regulatory tab tracks the reporting window and reminds your own contacts at 50% and 90% of the time.',
        result: 'The report is prepared in time and exported from the case.',
      },
      {
        title: 'Engineering works in Jira',
        situation: 'The fix needs another team that lives in Jira.',
        action: 'The analyst pushes the open case to Jira as a ticket; the case keeps the Jira key and link.',
        result: 'Engineering works in Jira while the security record stays in OBELUS.',
      },
    ],
  },
  faq: [
    { q: 'Do I need a separate ticketing tool?', a: 'No. Owners, priorities, SLA timers and history are built into OBELUS cases. If your organization uses Jira, you can push a case there as a ticket.' },
    { q: 'Can a playbook close a case on its own?', a: 'No. Playbooks can act on a case, but only a person can close it.' },
    { q: 'What happens to the alerts when a case is closed?', a: 'They are closed with the case, and the closing classification and reason are kept.' },
  ],
};
