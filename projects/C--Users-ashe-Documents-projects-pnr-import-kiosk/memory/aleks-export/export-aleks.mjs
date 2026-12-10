// READ-ONLY: Aleks's export of prod PNR stage "Accounting Approved - Pending Input into JB/QB".
// Columns = Ashe's template (2026-12-10): template.xlsx in this folder. Usage: node export-aleks.mjs "<output .xlsx>"
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const REPO = 'C:/Users/ashe/Documents/projects/pnr-import-kiosk';
const OUT = process.argv[2];
if (!OUT) throw new Error('Give an output path');
const env = Object.fromEntries(fs.readFileSync(`${REPO}/.env.prod-readonly`, 'utf8').split(/\r?\n/)
  .filter(l => /^[A-Z_]+=/.test(l)).map(l => { const i = l.indexOf('='); return [l.slice(0, i), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')]; }));
const TOKEN = env.HUBSPOT_ACCESS_TOKEN;
const PORTAL = '21617654';
const LABEL = 'Accounting Approved - Pending Input into JB/QB';

// Template columns, in order: [internal name, header]
const COLS = [
  ['hs_object_id', 'Record ID'],
  ['subject', 'Ticket name'],
  ['type_of_request', 'Type Of Request (PNR)'],
  ['approved_part_number', 'Approved Part Number'],
  ['approved_sales_description', 'Approved Sales Description'],
  ['approved_sales_price', 'Approved Sales Price'],
  ['avw_part_number', 'AVW Part Number (PNR)'],
  ['cpnmakebuy', 'CPN-Make/Buy'],
  ['expense_account', 'Expense Account'],
  ['income_account', 'Income Account'],
  ['item_discount_category', 'Item Discount Category'],
  ['mfn_number', 'MFN Number'],
  ['original_cost', 'Original Cost'],
  ['original_sell_price', 'Original Sell Price'],
  ['part_number_category', 'Part Number Category'],
  ['part_number_description', 'Part Number Description'],
  ['reason_for_change', 'Reason For Change'],
  ['reason_for_cost_change', 'Reason For Cost Change'],
  ['reason_for_sale_price_change', 'Reason For Sale Price Change'],
  ['updated_buyside_account', 'Updated Buy-Side Account'],
  ['updated_cost', 'Updated Cost'],
  ['updated_sell_price', 'Updated Sell Price'],
  ['updated_sellside_account', 'Updated Sell-Side Account'],
  ['vendor_suppplier', 'Vendor/Suppplier'],
];
const WIDTH = { hs_object_id: 12.6, subject: 23, type_of_request: 24, updated_buyside_account: 46.9, updated_cost: 13.7, updated_sell_price: 18.4, updated_sellside_account: 88.9, vendor_suppplier: 17.1 };

async function hs(path, body) {
  for (let i = 0; i < 5; i++) {
    const r = await fetch(`https://api.hubapi.com${path}`, {
      method: body ? 'POST' : 'GET',
      headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (r.status === 429) { await new Promise(s => setTimeout(s, 1500)); continue; }
    if (!r.ok) throw new Error(`${path} ${r.status} ${(await r.text()).slice(0, 300)}`);
    return r.json();
  }
  throw new Error('rate limited');
}
const norm = s => s.toLowerCase().replace(/[\u2013\u2014]/g, '-').replace(/\s*-\s*/g, '-').replace(/\s+/g, ' ').trim();

const acct = await hs('/account-info/v3/details');
if (String(acct.portalId) !== PORTAL) throw new Error('Not the prod portal — stopping');

const pipes = (await hs('/crm/v3/pipelines/tickets')).results;
const hits = pipes.flatMap(p => p.stages.filter(s => norm(s.label) === norm(LABEL)).map(s => ({ p, s })));
if (hits.length !== 1) throw new Error(`Stage matches: ${hits.length}`);
const { p: pipe, s: stage } = hits[0];

const byName = Object.fromEntries((await hs('/crm/v3/properties/tickets')).results.map(p => [p.name, p]));
const missing = COLS.map(c => c[0]).filter(n => !byName[n]);
if (missing.length) throw new Error(`Template fields missing in HubSpot: ${missing.join(', ')}`);

const ids = [];
let after;
do {
  const r = await hs('/crm/v3/objects/tickets/search', {
    filterGroups: [{ filters: [{ propertyName: 'hs_pipeline_stage', operator: 'EQ', value: stage.id }] }],
    properties: ['hs_object_id'], sorts: [{ propertyName: 'createdate', direction: 'ASCENDING' }], limit: 100, after,
  });
  ids.push(...r.results.map(t => t.id));
  after = r.paging?.next?.after;
} while (after);

const tickets = [];
for (let i = 0; i < ids.length; i += 100) {
  const r = await hs('/crm/v3/objects/tickets/batch/read', { properties: [...COLS.map(c => c[0]), 'createdate'], inputs: ids.slice(i, i + 100).map(id => ({ id })) });
  tickets.push(...r.results);
}
tickets.sort((a, b) => (a.properties.createdate || '').localeCompare(b.properties.createdate || ''));

const show = (n, v) => {
  if (v === null || v === undefined || v === '') return '';
  const def = byName[n];
  if (def?.options?.length) return String(v).split(';').map(x => def.options.find(o => o.value === x)?.label ?? x).join('; ');
  return String(v);
};

const H = { fontWeight: 'bold', backgroundColor: '#1F4E79', color: '#FFFFFF', wrap: true };
const data = [
  [{ value: 'Open in HubSpot', ...H }, ...COLS.map(([, h]) => ({ value: h, ...H }))],
  ['', ...COLS.map(([n]) => ({ value: n, fontStyle: 'italic', color: '#808080' }))],
  ...tickets.map(t => [
    { value: `https://app.hubspot.com/contacts/${PORTAL}/record/0-5/${t.id}`, type: String },
    ...COLS.map(([n]) => ({ value: show(n, t.properties[n]), type: String })),
  ]),
];
const types = {};
for (const t of tickets) { const k = show('type_of_request', t.properties.type_of_request) || '(blank)'; types[k] = (types[k] || 0) + 1; }
const summary = [
  [{ value: 'Item', ...H }, { value: 'Value', ...H }],
  ['Pulled', new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' }) + ' (Chicago)'],
  ['HubSpot portal', `Production (${PORTAL})`],
  ['Pipeline → Stage', `${pipe.label} → ${stage.label}`],
  ['Tickets', String(tickets.length)],
  ...Object.entries(types).map(([k, v]) => [`  Type: ${k}`, String(v)]),
  ['Columns', String(COLS.length + 1)],
  ['Note', 'Read-only export. Nothing in HubSpot was changed. Row 2 of Tickets = HubSpot internal field names.'],
];

const req = createRequire(`${REPO}/package.json`);
const { default: writeXlsxFile } = await import(pathToFileURL(req.resolve('write-excel-file/node')).href);
const buf = await writeXlsxFile([
  { sheet: 'Summary', data: summary, columns: [{ width: 30 }, { width: 80 }] },
  { sheet: 'Tickets', data, columns: [{ width: 22 }, ...COLS.map(([n]) => ({ width: WIDTH[n] ?? 24 }))], stickyRowsCount: 2, stickyColumnsCount: 3 },
]).toBuffer();
fs.writeFileSync(OUT, buf);
console.log(JSON.stringify({ stage: `${pipe.label} → ${stage.label}`, tickets: tickets.length, types, columns: COLS.length + 1, out: OUT }));
