import siem from './siem';
import ueba from './ueba';
import threatIntel from './threatIntel';
import soar from './soar';
import graph from './graph';
import aiGuard from './aiGuard';
import caseManagement from './caseManagement';

// Order used by the products overview, the nav and the "works with" cards.
export const productOrder = ['siem', 'ueba', 'threat-intelligence', 'soar', 'graph-investigations', 'ai-guard'];

export const productPages = Object.fromEntries(
  [siem, ueba, threatIntel, soar, graph, aiGuard, caseManagement].map((p) => [p.slug, p])
);
