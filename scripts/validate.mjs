#!/usr/bin/env node
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(join(ROOT, 'data/hipaa-fax-pricing.json'), 'utf8'));
const csv = readFileSync(join(ROOT, 'data/hipaa-fax-pricing.csv'), 'utf8');
const jsonl = readFileSync(join(ROOT, 'data/hipaa-fax-pricing.jsonl'), 'utf8');

assert.match(data.datasetVersion, /^\d+\.\d+\.\d+$/);
assert.match(data.verifiedOn, /^\d{4}-\d{2}-\d{2}$/);
assert.equal(data.currency, 'USD');
assert.ok(Array.isArray(data.vendors) && data.vendors.length >= 7);

const seenVendorIds = new Set();
let totalPlans = 0;
let baaPlans = 0;

for (const v of data.vendors) {
  assert.match(v.id, /^[a-z0-9-]+$/);
  assert.ok(!seenVendorIds.has(v.id), `duplicate vendor id: ${v.id}`);
  seenVendorIds.add(v.id);
  for (const urlField of ['website', 'pricingUrl', 'hipaaUrl']) {
    assert.ok(String(v[urlField]).startsWith('https://'), `${v.id}.${urlField} must be https`);
  }
  assert.match(v.verifiedOn, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(v.baaPolicy.length > 10);
  assert.ok(Array.isArray(v.plans) && v.plans.length >= 1);

  const seenNames = new Set();
  for (const p of v.plans) {
    assert.ok(!seenNames.has(p.name), `duplicate plan name ${v.id}/${p.name}`);
    seenNames.add(p.name);
    assert.equal(typeof p.baaIncluded, 'boolean');
    assert.ok(typeof p.monthlyUsd === 'number' && p.monthlyUsd >= 0);
    assert.ok(p.annualMonthlyUsd === null || (typeof p.annualMonthlyUsd === 'number' && p.annualMonthlyUsd <= p.monthlyUsd));
    assert.ok(Number.isInteger(p.includedPagesPerMonth) && p.includedPagesPerMonth > 0);
    assert.ok(p.includedSeats === null || (Number.isInteger(p.includedSeats) && p.includedSeats > 0));
    assert.ok(p.extraSeatMonthlyUsd === null || p.extraSeatMonthlyUsd === undefined || (typeof p.extraSeatMonthlyUsd === 'number' && p.extraSeatMonthlyUsd >= 0));
    assert.ok(p.extraSeatAnnualUsd === null || p.extraSeatAnnualUsd === undefined || (typeof p.extraSeatAnnualUsd === 'number' && p.extraSeatAnnualUsd >= 0));
    assert.ok(p.maxSelfServeSeats === null || p.maxSelfServeSeats === undefined || (Number.isInteger(p.maxSelfServeSeats) && p.maxSelfServeSeats > 0));
    assert.ok(p.overagePerPageUsd === null || (typeof p.overagePerPageUsd === 'number' && p.overagePerPageUsd >= 0));
    const allowedKeys = new Set([
      'name', 'baaIncluded', 'monthlyUsd', 'annualMonthlyUsd', 'includedPagesPerMonth',
      'includedSeats', 'extraSeatMonthlyUsd', 'extraSeatAnnualUsd', 'maxSelfServeSeats', 'overagePerPageUsd',
    ]);
    for (const k of Object.keys(p)) assert.ok(allowedKeys.has(k), `unexpected plan field: ${v.id}.${k}`);
    totalPlans += 1;
    if (p.baaIncluded) baaPlans += 1;
  }
}

const jsonlLines = jsonl.trim().split('\n');
assert.equal(jsonlLines.length, totalPlans, 'JSONL row count must match JSON plan count');
for (const line of jsonlLines) {
  const row = JSON.parse(line);
  assert.ok(row.vendor_id && row.plan_name && typeof row.baa_included === 'boolean');
}

const csvLines = csv.trim().split('\n');
assert.equal(csvLines.length, totalPlans + 1, 'CSV line count must match header + JSON plan count');

console.log(`PASS: ${data.vendors.length} vendors, ${totalPlans} plans (${baaPlans} BAA-covered), CSV and JSONL in sync.`);
