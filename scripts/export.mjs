#!/usr/bin/env node
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = JSON.parse(readFileSync(join(ROOT, 'data/hipaa-fax-pricing.json'), 'utf8'));
const baaIndex = JSON.parse(readFileSync(join(ROOT, 'data/baa-eligibility-index.json'), 'utf8'));

const COLUMNS = [
  'vendor_id',
  'vendor_name',
  'plan_name',
  'baa_included',
  'monthly_usd',
  'annual_monthly_usd',
  'included_pages_per_month',
  'included_seats',
  'extra_seat_monthly_usd',
  'extra_seat_annual_usd',
  'max_self_serve_seats',
  'overage_per_page_usd',
  'verified_on',
  'pricing_url',
  'hipaa_url',
];

const BAA_COLUMNS = [
  'provider_id',
  'provider_name',
  'baa_available_self_serve',
  'baa_method',
  'billing_unit',
  'min_baa_plan',
  'min_baa_monthly_usd',
  'min_baa_annual_monthly_usd',
  'verified_on',
  'pricing_url',
  'hipaa_url',
  'notes',
];

function csvCell(val) {
  if (val === null || val === undefined) return '';
  const s = String(val);
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

const flatRows = [];
for (const v of src.vendors) {
  for (const p of v.plans) {
    flatRows.push({
      vendor_id: v.id,
      vendor_name: v.name,
      plan_name: p.name,
      baa_included: p.baaIncluded,
      monthly_usd: p.monthlyUsd,
      annual_monthly_usd: p.annualMonthlyUsd,
      included_pages_per_month: p.includedPagesPerMonth,
      included_seats: p.includedSeats,
      extra_seat_monthly_usd: p.extraSeatMonthlyUsd ?? null,
      extra_seat_annual_usd: p.extraSeatAnnualUsd ?? null,
      max_self_serve_seats: p.maxSelfServeSeats ?? null,
      overage_per_page_usd: p.overagePerPageUsd,
      verified_on: v.verifiedOn,
      pricing_url: v.pricingUrl,
      hipaa_url: v.hipaaUrl,
    });
  }
}

const csv = [
  COLUMNS.join(','),
  ...flatRows.map((row) => COLUMNS.map((c) => csvCell(row[c])).join(',')),
].join('\n') + '\n';

const jsonl = flatRows.map((row) => JSON.stringify(row)).join('\n') + '\n';

const baaRows = baaIndex.providers.map((p) => ({
  provider_id: p.id,
  provider_name: p.name,
  baa_available_self_serve: p.baaAvailableSelfServe,
  baa_method: p.baaMethod,
  billing_unit: p.billingUnit,
  min_baa_plan: p.minBaaPlan,
  min_baa_monthly_usd: p.minBaaMonthlyUsd,
  min_baa_annual_monthly_usd: p.minBaaAnnualMonthlyUsd,
  verified_on: p.verifiedOn,
  pricing_url: p.pricingUrl,
  hipaa_url: p.hipaaUrl,
  notes: p.notes,
}));

const baaCsv = [
  BAA_COLUMNS.join(','),
  ...baaRows.map((row) => BAA_COLUMNS.map((c) => csvCell(row[c])).join(',')),
].join('\n') + '\n';

writeFileSync(join(ROOT, 'data/hipaa-fax-pricing.csv'), csv, 'utf8');
writeFileSync(join(ROOT, 'data/hipaa-fax-pricing.jsonl'), jsonl, 'utf8');
writeFileSync(join(ROOT, 'data/baa-eligibility-index.csv'), baaCsv, 'utf8');

// Sync static JSON copies into docs/data for the GitHub Pages explorer
mkdirSync(join(ROOT, 'docs/data'), { recursive: true });
writeFileSync(join(ROOT, 'docs/data/hipaa-fax-pricing.json'), readFileSync(join(ROOT, 'data/hipaa-fax-pricing.json')));
writeFileSync(join(ROOT, 'docs/data/baa-eligibility-index.json'), readFileSync(join(ROOT, 'data/baa-eligibility-index.json')));

console.log(
  `Exported ${flatRows.length} plan rows across ${src.vendors.length} vendors and ${baaRows.length} BAA eligibility rows.`,
);
