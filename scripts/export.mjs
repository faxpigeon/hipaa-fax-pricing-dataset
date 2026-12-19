#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = JSON.parse(readFileSync(join(ROOT, 'data/hipaa-fax-pricing.json'), 'utf8'));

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

writeFileSync(join(ROOT, 'data/hipaa-fax-pricing.csv'), csv, 'utf8');
writeFileSync(join(ROOT, 'data/hipaa-fax-pricing.jsonl'), jsonl, 'utf8');
console.log(`Exported ${flatRows.length} plan rows across ${src.vendors.length} vendors to CSV and JSONL.`);
