/*
 * Product screens, drawn in HTML from the real OBELUS UI: same menu names,
 * tabs, column headings, statuses and buttons (see learn.obelus.in). The
 * data is made up and uses demo.example names only.
 *
 * To swap a drawn screen for a real screenshot later, give the feature (or
 * hero) an `image: '/assets/img/screens/<file>.webp'` in data/productPages;
 * ProductDetail shows the image instead of the drawn screen.
 */

const SEV = { Critical: 'sc-crit', High: 'sc-high', Medium: 'sc-med', Low: 'sc-low', Info: 'sc-grey' };

function Pill({ kind, children }) {
  return <span className={`sc-pill ${kind}`}>{children}</span>;
}
function Sev({ level }) {
  return <Pill kind={SEV[level] || 'sc-grey'}>{level}</Pill>;
}

function Shell({ items, active, children }) {
  return (
    <div className="sc">
      <div className="sc-nav">
        <div className="sc-logo">
          <i />
          OBELUS
        </div>
        {items.map((it) => (
          <span key={it} className={it === active ? 'on' : undefined}>
            {it}
          </span>
        ))}
      </div>
      <div className="sc-main">{children}</div>
    </div>
  );
}

const SIEM_NAV = ['Dashboards', 'Alerts', 'Cases', 'Historical', 'Advanced hunting', 'ThreatIntel', 'Reachability', 'Rules', 'Reports'];
const UEBA_NAV = ['Overview', 'Entities', 'Anomalies', 'Models', 'Reports'];
const AIG_NAV = ['Get started', 'Live map', 'Discovery', 'Inventory', 'Risk', 'Activity', 'Approvals', 'Emergency stop', 'Compliance', 'Red team'];

function Head({ title, sub, right }) {
  return (
    <div className="sc-head">
      <div>
        <b>{title}</b>
        {sub && (
          <>
            <br />
            <small>{sub}</small>
          </>
        )}
      </div>
      {right}
    </div>
  );
}

function Bars({ values, hot = [] }) {
  const max = Math.max(...values);
  return (
    <div className="sc-bars">
      {values.map((v, i) => (
        <i key={i} className={hot.includes(i) ? 'hot' : undefined} style={{ height: `${(v / max) * 100}%` }} />
      ))}
    </div>
  );
}

function HBars({ rows, color }) {
  const max = Math.max(...rows.map((r) => r[1]));
  return rows.map(([label, v]) => (
    <div className="sc-hbar" key={label}>
      <span>{label}</span>
      <em style={{ width: `${(v / max) * 100}%`, background: color }} />
      <b>{v}</b>
    </div>
  ));
}

/* ------------------------------------------------------------------ SIEM */

function SiemAlerts() {
  const rows = [
    ['Brute force on domain controller', 'High', 86, 'DC-01', 'Credential Access'],
    ['Office app started a script', 'Critical', 92, 'FIN-LT-014', 'Execution'],
    ['Sign-in from new country', 'Medium', 61, 'j.doe', 'Initial Access'],
    ['Known bad IP contacted', 'High', 78, 'WEB-02', 'Command and Control'],
    ['New admin added to group', 'Medium', 55, 'srv-ad-02', 'Persistence'],
  ];
  return (
    <Shell items={SIEM_NAV} active="Alerts">
      <Head title="Alerts" sub="Last 24 hours" right={<Pill kind="sc-ok">Live</Pill>} />
      <div className="sc-card" style={{ marginBottom: 8 }}>
        <small>Alerts over time</small>
        <Bars values={[4, 6, 5, 9, 7, 5, 6, 12, 18, 9, 7, 6, 8, 5, 4, 7, 14, 6, 5, 4]} hot={[8, 16]} />
      </div>
      <table className="sc-table">
        <thead>
          <tr>
            <th style={{ width: '40%' }}>Rule</th>
            <th>Severity</th>
            <th>Risk score</th>
            <th>Host / user</th>
            <th>MITRE tactic</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r[0]} className={i === 1 ? 'sel' : undefined}>
              <td>{r[0]}</td>
              <td>
                <Sev level={r[1]} />
              </td>
              <td>{r[2]}</td>
              <td className="sc-mono">{r[3]}</td>
              <td>{r[4]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Shell>
  );
}

function SiemCase() {
  return (
    <Shell items={SIEM_NAV} active="Cases">
      <Head
        title="Case 1042 · FIN-LT-014"
        sub="5 alerts · 3 MITRE tactics · opened 09:42"
        right={
          <span style={{ display: 'flex', gap: 4 }}>
            <Sev level="Critical" />
            <Pill kind="sc-low">In Progress</Pill>
          </span>
        }
      />
      <div style={{ display: 'flex', gap: 12, marginBottom: 8, color: '#8792a6' }}>
        {['Overview', 'Evidence', 'Rules', 'IRP', 'Playbooks', 'Regulatory', 'History'].map((t, i) => (
          <span key={t} style={i === 0 ? { color: '#fff', borderBottom: '2px solid var(--lav)', paddingBottom: 4 } : undefined}>
            {t}
          </span>
        ))}
      </div>
      <div className="sc-grid2">
        <div className="sc-card">
          <small>SLA</small>
          <b style={{ color: '#f2d46b' }}>Due soon</b>
          <br />
          <span style={{ color: '#8792a6' }}>Response due in 38 min</span>
        </div>
        <div className="sc-card">
          <small>Assigned to</small>
          <b>L2 analyst</b>
          <br />
          <span style={{ color: '#8792a6' }}>Linked: 1 related incident</span>
        </div>
      </div>
      <div className="sc-card">
        <small>Timeline</small>
        {[
          ['09:31', 'Phishing link opened', 'Initial Access'],
          ['09:33', 'Office app started a script', 'Execution'],
          ['09:40', 'Known bad IP contacted', 'Command and Control'],
        ].map(([t, a, m]) => (
          <div className="sc-row" key={t}>
            <span>
              <span className="sc-mono" style={{ color: '#8792a6' }}>
                {t}
              </span>{' '}
              {a}
            </span>
            <Pill kind="sc-grey">{m}</Pill>
          </div>
        ))}
      </div>
    </Shell>
  );
}

function SiemHunt() {
  return (
    <Shell items={SIEM_NAV} active="Advanced hunting">
      <Head title="Advanced hunting" sub="KQL · your organization's data only" right={<span className="sc-btn go">Run</span>} />
      <div className="sc-card sc-mono" style={{ marginBottom: 8, lineHeight: '20px' }}>
        <span style={{ color: '#8dbaff' }}>Events</span>
        <br />| where ActivityName == <span style={{ color: '#f6c47a' }}>"Logon failed"</span>
        <br />| summarize Failures = count() by ActorUserName
        <br />| top 5 by Failures
      </div>
      <div className="sc-grid2">
        <div className="sc-card">
          <small>Result</small>
          <HBars rows={[['svc-backup', 412], ['j.doe', 188], ['a.khan', 96], ['test-admin', 61], ['m.ross', 40]]} />
        </div>
        <div className="sc-card">
          <small>Getting started</small>
          {['Failed sign ins by user', 'Rare processes on servers', 'New admin accounts', 'Large uploads'].map((q) => (
            <div className="sc-row" key={q}>
              <span>{q}</span>
              <span style={{ color: 'var(--lav)' }}>Open</span>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

function SiemRules() {
  const engines = [
    ['Custom Query', 'Real time'],
    ['Event Correlation', 'Sequences'],
    ['Threshold', 'Counts'],
    ['New Terms', 'First seen'],
    ['ES|QL', 'Scheduled'],
    ['Machine Learning', 'Anomalies'],
    ['Indicator Match', 'Threat intel'],
    ['AI Guard', 'Real time'],
  ];
  return (
    <Shell items={SIEM_NAV} active="Rules">
      <Head title="Rules" sub="Enabled rules per tactic" right={<span className="sc-btn go">New rule</span>} />
      <div className="sc-kpis">
        {engines.map(([e, s]) => (
          <div className="sc-kpi" key={e}>
            <small>{s}</small>
            <b style={{ fontSize: 12 }}>{e}</b>
          </div>
        ))}
      </div>
      <table className="sc-table">
        <thead>
          <tr>
            <th style={{ width: '46%' }}>Rule</th>
            <th>Runs every</th>
            <th>Looks back</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['Download then execute (sequence)', '5 min', '10 min', 'Running'],
            ['Many failed sign ins, then success', '5 min', '15 min', 'Running'],
            ['Connection to known bad address', '10 min', '20 min', 'Running'],
          ].map((r) => (
            <tr key={r[0]}>
              <td>{r[0]}</td>
              <td>{r[1]}</td>
              <td>{r[2]}</td>
              <td>
                <Pill kind="sc-ok">{r[3]}</Pill>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Shell>
  );
}

function SiemRetention() {
  return (
    <Shell items={SIEM_NAV} active="Reports">
      <Head title="Log retention" sub="Hot in OBELUS · cold in your own storage" right={<span className="sc-btn">Verify archive integrity</span>} />
      <table className="sc-table">
        <thead>
          <tr>
            <th>Day</th>
            <th>Status</th>
            <th>Events</th>
            <th>Size</th>
            <th>Location</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['2026-08-14', 'Moved', '41.2 M', '18.4 GB', 'Your S3 bucket'],
            ['2026-08-13', 'Moved', '39.8 M', '17.9 GB', 'Your S3 bucket'],
            ['2026-08-12', 'Moved', '40.5 M', '18.1 GB', 'Your S3 bucket'],
            ['2026-08-11', 'Moved', '38.0 M', '17.0 GB', 'Your S3 bucket'],
          ].map((r) => (
            <tr key={r[0]}>
              <td className="sc-mono">{r[0]}</td>
              <td>
                <Pill kind="sc-ok">{r[1]}</Pill>
              </td>
              <td>{r[2]}</td>
              <td>{r[3]}</td>
              <td>{r[4]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="sc-note">Each archived day has a signed manifest, chained to the day before.</div>
    </Shell>
  );
}

/* ------------------------------------------------------------------ UEBA */

function UebaEntities() {
  const rows = [
    ['j.doe', 'User', 87, 'Watchlist', 'sc-crit'],
    ['FIN-LT-014', 'Host', 72, '', 'sc-high'],
    ['svc-backup', 'User', 58, '', 'sc-med'],
    ['10.20.4.17', 'IP address', 41, '', 'sc-low'],
  ];
  return (
    <Shell items={UEBA_NAV} active="Entities">
      <Head title="Entities" sub="Riskiest users, hosts and IP addresses" />
      <table className="sc-table">
        <thead>
          <tr>
            <th style={{ width: '30%' }}>Entity</th>
            <th>Type</th>
            <th style={{ width: '32%' }}>Risk</th>
            <th>Watchlist</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r[0]} className={i === 0 ? 'sel' : undefined}>
              <td className="sc-mono">{r[0]}</td>
              <td>{r[1]}</td>
              <td>
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className={`sc-pill ${r[4]}`}>{r[2]}</span>
                  <em style={{ display: 'block', height: 4, flex: 1, borderRadius: 4, background: 'rgba(255,255,255,.08)' }}>
                    <em style={{ display: 'block', height: 4, width: `${r[2]}%`, borderRadius: 4, background: '#ef7b5b' }} />
                  </em>
                </span>
              </td>
              <td>{r[3] && <Pill kind="sc-med">{r[3]}</Pill>}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="sc-card" style={{ marginTop: 8 }}>
        <small>j.doe · risk over the last 7 days</small>
        <Bars values={[8, 9, 7, 10, 12, 41, 87]} hot={[5, 6]} />
      </div>
    </Shell>
  );
}

function UebaAnomaly() {
  return (
    <Shell items={UEBA_NAV} active="Anomalies">
      <Head title="Anomaly · j.doe" sub="Data exfiltration · Count and metric" right={<Pill kind="sc-crit">Score 91</Pill>} />
      <div className="sc-card" style={{ marginBottom: 8 }}>
        <small>Why was this flagged? (UEBA)</small>
        <div className="sc-grid2" style={{ margin: 0 }}>
          <div>
            <span style={{ color: '#8792a6' }}>Observed Value</span>
            <br />
            <b style={{ fontSize: 14, lineHeight: '20px', color: '#ff8a8a' }}>4.2 GB uploaded</b>
          </div>
          <div>
            <span style={{ color: '#8792a6' }}>Normal for this user</span>
            <br />
            <b style={{ fontSize: 14, lineHeight: '20px' }}>about 60 MB a day</b>
          </div>
        </div>
      </div>
      <div className="sc-card">
        <small>What else happened</small>
        {[
          ['Sign-in at 03:12, unusual hour', 'Time'],
          ['First sign in from this country', 'Rare'],
          ['Large upload to personal cloud storage', 'Count'],
        ].map(([a, k]) => (
          <div className="sc-row" key={a}>
            <span>{a}</span>
            <Pill kind="sc-grey">{k}</Pill>
          </div>
        ))}
        <div className="sc-btns">
          <span className="sc-btn">Was it real?</span>
          <span className="sc-btn go">Open case</span>
        </div>
      </div>
    </Shell>
  );
}

/* ---------------------------------------------------------- Threat intel */

function IntelIndicators() {
  return (
    <Shell items={SIEM_NAV} active="ThreatIntel">
      <Head title="Indicators" sub="Settings › Feeds › Indicator" right={<span className="sc-btn go">Create Indicator</span>} />
      <table className="sc-table">
        <thead>
          <tr>
            <th style={{ width: '34%' }}>Indicator</th>
            <th>Type</th>
            <th>Feed Name</th>
            <th>Trust</th>
            <th>Last Seen</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['203.0.113.45', 'IP', 'Shared by OBELUS', '90', 'Today'],
            ['login-verify.example', 'Domain', 'Sector CERT (CSV)', '80', 'Today'],
            ['e3b0c442…b855', 'File hash', 'Shared by OBELUS', '95', 'Yesterday'],
            ['hxxp://cdn-update.example/a.js', 'URL', 'Own feed', '70', '2 days ago'],
          ].map((r) => (
            <tr key={r[0]}>
              <td className="sc-mono">{r[0]}</td>
              <td>{r[1]}</td>
              <td>{r[2]}</td>
              <td>{r[3]}</td>
              <td>{r[4]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="sc-note">Indicator Match rule: 1 match in the last hour · WEB-02 contacted 203.0.113.45</div>
    </Shell>
  );
}

function IntelLookup() {
  return (
    <Shell items={SIEM_NAV} active="Alerts">
      <Head title="Lookup · 203.0.113.45" sub="Clicked from an alert" />
      <div className="sc-grid2">
        <div className="sc-card">
          <small>Your data</small>
          <div className="sc-row">
            <span>Seen in events</span>
            <b>14 times</b>
          </div>
          <div className="sc-row">
            <span>Hosts that talked to it</span>
            <b>WEB-02</b>
          </div>
          <div className="sc-row">
            <span>UEBA risk</span>
            <Pill kind="sc-high">72</Pill>
          </div>
        </div>
        <div className="sc-card">
          <small>Your intel and lookup providers</small>
          <div className="sc-row">
            <span>OBELUS shared feed</span>
            <Pill kind="sc-crit">Malicious</Pill>
          </div>
          <div className="sc-row">
            <span>Provider 1 (your key)</span>
            <Pill kind="sc-crit">Malicious</Pill>
          </div>
          <div className="sc-row">
            <span>Provider 2 (your key)</span>
            <Pill kind="sc-high">Suspicious</Pill>
          </div>
        </div>
      </div>
      <div className="sc-note">Internal addresses are never sent to outside lookup providers.</div>
    </Shell>
  );
}

function IntelFeeds() {
  return (
    <Shell items={SIEM_NAV} active="ThreatIntel">
      <Head title="Manage Feeds" sub="Settings › Feeds" right={<span className="sc-btn go">Configure Feed</span>} />
      <table className="sc-table">
        <thead>
          <tr>
            <th style={{ width: '32%' }}>Feed Name</th>
            <th>Feed Type</th>
            <th>Feed Scheduler</th>
            <th>TLP</th>
            <th>Last run</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['Shared by OBELUS', 'Read-only', 'Hourly', 'GREEN', 'OK'],
            ['Sector CERT advisories', 'CSV upload', 'Manual', 'AMBER', 'OK'],
            ['Partner blocklist', 'URL', 'Every 6 h', 'GREEN', 'OK'],
          ].map((r) => (
            <tr key={r[0]}>
              <td>{r[0]}</td>
              <td>{r[1]}</td>
              <td>{r[2]}</td>
              <td>
                <Pill kind={r[3] === 'AMBER' ? 'sc-med' : 'sc-ok'}>{r[3]}</Pill>
              </td>
              <td>
                <Pill kind="sc-ok">{r[4]}</Pill>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Shell>
  );
}

/* ------------------------------------------------------------------ SOAR */

function SoarApproval() {
  return (
    <div className="sc-solo">
      <Head title="Run playbook · Contain compromised host" sub="From Case 1042 · target FIN-LT-014" right={<Pill kind="sc-med">Waiting for approval</Pill>} />
      <div className="sc-card" style={{ marginBottom: 8 }}>
        <small>Dry run result (nothing was changed)</small>
        {[
          ['Isolate FIN-LT-014 in endpoint protection', 'Will run'],
          ['Add note and evidence to Case 1042', 'Will run'],
          ['Notify the case owner', 'Will run'],
        ].map(([a, s]) => (
          <div className="sc-row" key={a}>
            <span className="sc-dot" />
            <span>{a}</span>
            <Pill kind="sc-grey">{s}</Pill>
          </div>
        ))}
      </div>
      <div className="sc-card">
        <small>Approval</small>
        <div className="sc-row">
          <span>Requested by: L1 analyst · reason: ransomware style file changes</span>
        </div>
        <div className="sc-row">
          <span>Approver must be a different person (maker and checker)</span>
        </div>
        <div className="sc-btns">
          <span className="sc-btn stop">Reject</span>
          <span className="sc-btn go">Approve and run</span>
        </div>
      </div>
    </div>
  );
}

function SoarRuns() {
  return (
    <div className="sc-solo">
      <Head title="Playbook runs" sub="Settings › SOAR" />
      <table className="sc-table">
        <thead>
          <tr>
            <th style={{ width: '36%' }}>Playbook</th>
            <th>Who and when</th>
            <th>Dry run</th>
            <th>Result</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['Contain compromised host', 'L2 · 09:51', 'No', 'Done', 'sc-ok'],
            ['Disable compromised account', 'Rule · 08:12', 'No', 'Done', 'sc-ok'],
            ['Block malicious IP', 'L1 · 07:40', 'Yes', 'Preview', 'sc-grey'],
            ['CERT‑In incident: collect evidence', 'Manager · Mon', 'No', 'Done', 'sc-ok'],
          ].map((r) => (
            <tr key={r[0]}>
              <td>{r[0]}</td>
              <td>{r[1]}</td>
              <td>{r[2]}</td>
              <td>
                <Pill kind={r[4]}>{r[3]}</Pill>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ----------------------------------------------------------------- Graph */

function GraphCase() {
  const cols = ['Who and where', 'Initial access', 'Execution', 'Command and control', 'Impact'];
  const nodes = [
    [0, 30, 'j.doe', '#5b9dff'],
    [0, 62, 'FIN-LT-014', '#5b9dff'],
    [1, 22, 'Phishing email', '#ef5b5b'],
    [1, 52, 'login-verify.example', '#f2a93b'],
    [2, 38, 'invoice.docm', '#f2a93b'],
    [2, 68, 'powershell.exe', '#ef5b5b'],
    [3, 48, '203.0.113.45', '#ef5b5b'],
    [4, 34, 'Finance share', '#f2a93b'],
    [4, 66, 'Forwarding rule', '#f2a93b'],
  ];
  const pos = (n) => [10 + n[0] * 20, n[1]];
  const edges = [
    [2, 0], [0, 3], [3, 4], [1, 4], [4, 5], [5, 6], [6, 7], [0, 8],
  ];
  return (
    <div className="sc-solo">
      <Head
        title="Investigation graph · Case 1042"
        sub="Storyline: whole incident · trusted software hidden"
        right={
          <span style={{ display: 'flex', gap: 4 }}>
            <span className="sc-btn">Replay</span>
            <span className="sc-btn">Save snapshot</span>
          </span>
        }
      />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', color: '#7c879b', fontSize: 12, marginBottom: 4 }}>
        {cols.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>
      <svg viewBox="0 0 100 86" style={{ width: '100%', height: 'auto', display: 'block' }}>
        {cols.map((c, i) => (
          <rect key={c} x={i * 20 + 0.5} y="0" width="19" height="86" rx="1.5" fill="rgba(255,255,255,0.025)" />
        ))}
        {edges.map(([a, b]) => {
          const [x1, y1] = pos(nodes[a]);
          const [x2, y2] = pos(nodes[b]);
          return <line key={`${a}-${b}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.28)" strokeWidth="0.35" />;
        })}
        {nodes.map((n) => {
          const [x, y] = pos(n);
          return (
            <g key={n[2]}>
              <circle cx={x} cy={y} r="2.6" fill={n[3]} />
              <text x={x} y={y + 6} fontSize="2.5" fill="#cfd6e2" textAnchor="middle">
                {n[2]}
              </text>
            </g>
          );
        })}
        <text x="10" y="13" fontSize="2.4" fill="#4fe39a" textAnchor="middle">
          START
        </text>
        <text x="90" y="80" fontSize="2.4" fill="#ff8a8a" textAnchor="middle">
          END
        </text>
      </svg>
    </div>
  );
}

function GraphExpand() {
  return (
    <div className="sc-solo">
      <Head title="Expand by hunting · FIN-LT-014" sub="OBELUS proposed this hunt" right={<span className="sc-btn go">Run</span>} />
      <div className="sc-card sc-mono" style={{ marginBottom: 8, lineHeight: '20px' }}>
        Events | where SrcEndpointIp == "10.20.4.17"
        <br />| where DstEndpointIp == "203.0.113.45"
      </div>
      <div className="sc-card">
        <small>New items found · tick to keep</small>
        {[
          ['HR-LT-007 also contacted 203.0.113.45', true],
          ['powershell.exe on HR-LT-007', true],
          ['Update service (trusted, hidden)', false],
        ].map(([t, on]) => (
          <div className="sc-row" key={t}>
            <span>{t}</span>
            <Pill kind={on ? 'sc-ok' : 'sc-grey'}>{on ? 'Keep on the graph' : 'Skip'}</Pill>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- AI Guard */

function AigActivity() {
  return (
    <Shell items={AIG_NAV} active="Activity">
      <Head title="Prompts and answers" sub="Activity · last hour" right={<Pill kind="sc-ok">Enforce</Pill>} />
      <div className="sc-card" style={{ marginBottom: 8 }}>
        <small>Prompt from priya@demo.example · Coding assistant · Purpose: Engineering</small>
        <div style={{ color: '#dfe5ef', lineHeight: '20px' }}>
          Fix this login code, it uses password <span className="sc-mask">PASSWORD-1</span> and API key{' '}
          <span className="sc-mask">API_KEY-1</span> for the customer database.
        </div>
        <div className="sc-btns">
          <Pill kind="sc-med">Masked · secrets</Pill>
          <Pill kind="sc-grey">Answer restored for the user</Pill>
        </div>
      </div>
      <table className="sc-table">
        <thead>
          <tr>
            <th style={{ width: '34%' }}>Who</th>
            <th>App or agent</th>
            <th>Detector</th>
            <th>Decision</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['dev1@demo.example', 'Coding agent', 'Secrets', 'Block', 'sc-crit'],
            ['Support Bot', 'Model gateway', 'Prompt injection', 'Block', 'sc-crit'],
            ['asha@demo.example', 'AI chat app', 'Personal data', 'Detect', 'sc-med'],
            ['ravi@demo.example', 'AI chat app', '.', 'Allow', 'sc-ok'],
          ].map((r) => (
            <tr key={r[0]}>
              <td className="sc-mono">{r[0]}</td>
              <td>{r[1]}</td>
              <td>{r[2]}</td>
              <td>
                <Pill kind={r[4]}>{r[3]}</Pill>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Shell>
  );
}

function AigDiscovery() {
  return (
    <Shell items={AIG_NAV} active="Discovery">
      <Head title="Discovery" sub="AI apps, agents, MCP servers and local models found" />
      <div className="sc-kpis">
        {[
          ['AI apps', '38'],
          ['Unsanctioned', '11'],
          ['MCP servers', '7'],
          ['Local models', '3'],
        ].map(([k, v]) => (
          <div className="sc-kpi" key={k}>
            <small>{k}</small>
            <b>{v}</b>
          </div>
        ))}
      </div>
      <table className="sc-table">
        <thead>
          <tr>
            <th style={{ width: '34%' }}>Name</th>
            <th>Kind</th>
            <th>Users</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['Approved AI assistant', 'AI app', '412', 'sanctioned', 'sc-ok'],
            ['Free PDF chat site', 'AI app', '23', 'unsanctioned', 'sc-high'],
            ['crm-mcp', 'MCP server', '2 agents', 'to review', 'sc-med'],
            ['Local model on DEV-LT-03', 'Local model', '1', 'to review', 'sc-med'],
            ['Browser extension "AI writer"', 'Extension', '9', 'blocked', 'sc-crit'],
          ].map((r) => (
            <tr key={r[0]}>
              <td>{r[0]}</td>
              <td>{r[1]}</td>
              <td>{r[2]}</td>
              <td>
                <Pill kind={r[4]}>{r[3]}</Pill>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Shell>
  );
}

function AigApprovals() {
  return (
    <Shell items={AIG_NAV} active="Approvals">
      <Head title="Approvals" sub="Agent actions waiting for a person" />
      <div className="sc-card" style={{ marginBottom: 8 }}>
        <small>Finance Bot · acting for ops@demo.example</small>
        <div style={{ color: '#dfe5ef' }}>
          Wants to use <span className="sc-mono">approve_payment</span> · amount over the agent's limit
        </div>
        <div className="sc-row">
          <span>Approved task: pay vendor invoices under the set limit</span>
          <Pill kind="sc-high">Outside task</Pill>
        </div>
        <div className="sc-btns">
          <span className="sc-btn stop">Reject</span>
          <span className="sc-btn go">Approve once</span>
        </div>
      </div>
      <div className="sc-card" style={{ borderColor: 'rgba(239,91,91,.35)' }}>
        <small>Emergency stop</small>
        <div className="sc-row">
          <span>Stop Finance Bot and cancel its open sessions</span>
          <span className="sc-btn stop">Stop agent</span>
        </div>
        <div style={{ color: '#8792a6' }}>Asks why, and for the agent's name typed in, before it runs.</div>
      </div>
    </Shell>
  );
}

function AigCompliance() {
  const rows = [
    ['ISO/IEC 42001', 78],
    ['EU AI Act', 64],
    ['NIST AI RMF', 71],
    ['India DPDP Act', 82],
    ['OWASP Top 10 for LLM', 88],
  ];
  return (
    <Shell items={AIG_NAV} active="Compliance">
      <Head title="Compliance" sub="Requirement → control → evidence" right={<span className="sc-btn go">Export audit pack</span>} />
      <div className="sc-kpis">
        {[
          ['Requirements met', '142', '#4fe39a'],
          ['Partly met', '31', '#f2d46b'],
          ['Gaps', '9', '#ff8a8a'],
          ['Manual (documents)', '12', '#aab3c3'],
        ].map(([k, v, c]) => (
          <div className="sc-kpi" key={k}>
            <small>{k}</small>
            <b style={{ color: c }}>{v}</b>
          </div>
        ))}
      </div>
      <div className="sc-card">
        <small>Readiness by framework</small>
        <HBars rows={rows} color="var(--lav)" />
      </div>
      <div className="sc-note">Audit pack: evidence files, SHA-256 manifest and a ledger check an auditor can run offline.</div>
    </Shell>
  );
}

function AigMap() {
  const nodes = [
    [18, 22, 'priya@demo.example', '#8792a6'],
    [18, 62, 'dev1@demo.example', '#8792a6'],
    [44, 18, 'Support Bot', '#5b9dff'],
    [44, 46, 'Finance Bot', '#5b9dff'],
    [44, 74, 'Code Agent', '#5b9dff'],
    [70, 14, 'crm-mcp', '#f2a93b'],
    [70, 40, 'approve_payment', '#f2a93b'],
    [70, 70, 'github-mcp', '#f2a93b'],
    [90, 28, 'Customer data', '#ef5b5b'],
    [90, 58, 'Financial data', '#ef5b5b'],
    [90, 84, 'Secrets', '#ef5b5b'],
  ];
  const edges = [
    [0, 2, 0], [0, 3, 0], [1, 4, 0], [2, 5, 0], [3, 6, 1], [4, 7, 0], [5, 8, 0], [6, 9, 1], [7, 10, 2],
  ];
  const col = ['rgba(255,255,255,.3)', '#ef5b5b', '#f2a93b'];
  return (
    <Shell items={AIG_NAV} active="Live map">
      <Head
        title="Live map"
        sub="People → agents → tools → data · red = blocked, orange = would block"
        right={<Pill kind="sc-ok">Live</Pill>}
      />
      <svg viewBox="0 0 100 92" style={{ width: '100%', height: 'auto', display: 'block' }}>
        {edges.map(([a, b, k]) => (
          <line
            key={`${a}-${b}`}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
            stroke={col[k]}
            strokeWidth="0.45"
            strokeDasharray={k === 2 ? '1.4 1' : undefined}
          />
        ))}
        {nodes.map(([x, y, l, c]) => (
          <g key={l}>
            <circle cx={x} cy={y} r="3" fill={c} />
            <text x={x} y={y + 6.2} fontSize="2.6" fill="#cfd6e2" textAnchor="middle">
              {l}
            </text>
          </g>
        ))}
      </svg>
    </Shell>
  );
}

function AigBlockPage() {
  return (
    <div className="sc-solo" style={{ textAlign: 'center', padding: '32px 24px' }}>
      <div
        style={{
          width: 32,
          height: 32,
          margin: '0 auto 12px',
          borderRadius: 8,
          background: 'rgba(242,169,59,.15)',
          color: '#f6c47a',
          display: 'grid',
          placeItems: 'center',
          fontWeight: 600,
          fontSize: 16,
        }}
      >
        !
      </div>
      <b style={{ fontSize: 14, lineHeight: '20px', color: '#fff' }}>This AI app is not approved for work data</b>
      <p style={{ color: '#aab3c3', margin: '8px auto 16px', maxWidth: 320 }}>
        Your company provides an approved AI assistant for this. If you still need this site, tell us why and continue
        with care.
      </p>
      <div className="sc-btns" style={{ justifyContent: 'center' }}>
        <span className="sc-btn go">Open the approved assistant</span>
        <span className="sc-btn">Continue with a reason</span>
      </div>
    </div>
  );
}

export const SCREENS = {
  'siem-alerts': SiemAlerts,
  'siem-case': SiemCase,
  'siem-hunt': SiemHunt,
  'siem-rules': SiemRules,
  'siem-retention': SiemRetention,
  'ueba-entities': UebaEntities,
  'ueba-anomaly': UebaAnomaly,
  'intel-indicators': IntelIndicators,
  'intel-lookup': IntelLookup,
  'intel-feeds': IntelFeeds,
  'soar-approval': SoarApproval,
  'soar-runs': SoarRuns,
  'graph-case': GraphCase,
  'graph-expand': GraphExpand,
  'aig-activity': AigActivity,
  'aig-discovery': AigDiscovery,
  'aig-approvals': AigApprovals,
  'aig-compliance': AigCompliance,
  'aig-map': AigMap,
  'aig-block': AigBlockPage,
};
