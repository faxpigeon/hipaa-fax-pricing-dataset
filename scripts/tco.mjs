#!/usr/bin/env node
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

export function loadDataset() {
  return JSON.parse(readFileSync(join(ROOT, 'data/hipaa-fax-pricing.json'), 'utf8'));
}

export function evaluatePlanCost(plan, { pages, seats, billing = 'annual' }) {
  // Check seat eligibility and seat add-on cost
  let seatAddonMonthly = 0;
  if (plan.includedSeats !== null) {
    if (seats > plan.includedSeats) {
      if (plan.maxSelfServeSeats !== null && plan.maxSelfServeSeats !== undefined && seats > plan.maxSelfServeSeats) {
        return null;
      }
      const extraSeats = seats - plan.includedSeats;
      if (billing === 'annual' && plan.extraSeatAnnualUsd !== null && plan.extraSeatAnnualUsd !== undefined) {
        seatAddonMonthly = (extraSeats * plan.extraSeatAnnualUsd) / 12;
      } else if (plan.extraSeatMonthlyUsd !== null && plan.extraSeatMonthlyUsd !== undefined) {
        seatAddonMonthly = extraSeats * plan.extraSeatMonthlyUsd;
      } else {
        // Fixed-bundle tier without per-seat self-serve add-ons
        return null;
      }
    }
  }

  // Check page eligibility and overage cost
  const extraPages = Math.max(0, pages - plan.includedPagesPerMonth);
  let overageMonthly = 0;
  if (extraPages > 0) {
    if (plan.overagePerPageUsd === null || plan.overagePerPageUsd === undefined) {
      return null;
    }
    overageMonthly = extraPages * plan.overagePerPageUsd;
  }

  const usesAnnual = billing === 'annual' && plan.annualMonthlyUsd !== null;
  const baseMonthly = usesAnnual ? plan.annualMonthlyUsd : plan.monthlyUsd;
  const totalMonthlyUsd = Math.round((baseMonthly + seatAddonMonthly + overageMonthly) * 100) / 100;

  return {
    planName: plan.name,
    billingApplied: usesAnnual ? 'annual' : 'monthly',
    baseMonthlyUsd: Math.round(baseMonthly * 100) / 100,
    seatAddonMonthlyUsd: Math.round(seatAddonMonthly * 100) / 100,
    overageMonthlyUsd: Math.round(overageMonthly * 100) / 100,
    totalMonthlyUsd,
    annualTotalUsd: Math.round(totalMonthlyUsd * 12 * 100) / 100,
  };
}

export function rankVendors(dataset, { pages, seats, billing = 'annual', baaOnly = true }) {
  const results = [];
  for (const vendor of dataset.vendors) {
    const eligiblePlans = vendor.plans.filter((p) => (!baaOnly || p.baaIncluded));
    if (eligiblePlans.length === 0) continue;

    let best = null;
    for (const plan of eligiblePlans) {
      const evalRes = evaluatePlanCost(plan, { pages, seats, billing });
      if (!evalRes) continue;
      if (!best || evalRes.totalMonthlyUsd < best.totalMonthlyUsd) {
        best = evalRes;
      }
    }

    results.push({
      vendorId: vendor.id,
      vendorName: vendor.name,
      pricingUrl: vendor.pricingUrl,
      best,
    });
  }

  results.sort((a, b) => {
    if (a.best && b.best) return a.best.totalMonthlyUsd - b.best.totalMonthlyUsd;
    if (a.best) return -1;
    if (b.best) return 1;
    return a.vendorName.localeCompare(b.vendorName);
  });
  return results;
}

export const STANDARD_SCENARIOS = [
  { id: 'solo-therapist', title: 'Solo Practitioner / Therapist', seats: 1, pages: 200 },
  { id: 'small-clinic', title: 'Small Clinic or Group Practice', seats: 5, pages: 500 },
  { id: 'growing-practice', title: 'Growing Medical Practice', seats: 10, pages: 1000 },
  { id: 'high-volume', title: 'High-Volume Clinic or Billing Office', seats: 15, pages: 5000 },
];

function fmtUsd(n) {
  return `$${n.toFixed(2)}`;
}

export function renderScenariosMarkdown(dataset) {
  const lines = [
    '# HIPAA Online Fax Total Cost of Ownership (TCO) Scenarios',
    '',
    'Generated deterministically from `data/hipaa-fax-pricing.json` using `node scripts/tco.mjs --generate-docs`.',
    'Every row selects each vendor\'s lowest-cost self-serve plan that includes a signed HIPAA Business Associate Agreement (`baaIncluded: true`) and meets the scenario\'s seat and monthly page requirements, including seat add-ons and per-page overages.',
    '',
    'Note: Minute-billed providers such as FAXAGE ($3.49/mo + $0.05/min + $5 setup or $7.95/mo for 600 split minutes) are tracked in `data/baa-eligibility-index.json` because page-to-minute conversion depends on modem speed and document density. Vendors without a self-serve HIPAA BAA (MetroFax, HumbleFax, Dropbox Fax) are excluded from BAA-required rankings.',
    '',
  ];

  for (const sc of STANDARD_SCENARIOS) {
    const annual = rankVendors(dataset, { pages: sc.pages, seats: sc.seats, billing: 'annual', baaOnly: true });
    const monthly = new Map(
      rankVendors(dataset, { pages: sc.pages, seats: sc.seats, billing: 'monthly', baaOnly: true }).map((r) => [
        r.vendorId,
        r.best,
      ]),
    );

    lines.push(`## ${sc.title} (${sc.seats} ${sc.seats === 1 ? 'user' : 'users'}, ${sc.pages.toLocaleString('en-US')} pages/month)`);
    lines.push('');
    lines.push('| Vendor | Best Self-Serve BAA Plan | Annual Effective/mo | Month-to-Month | Seat Add-on (Annual/mo) | Overage/mo |');
    lines.push('|---|---|---:|---:|---:|---:|');

    for (const row of annual) {
      const mBest = monthly.get(row.vendorId);
      if (!row.best) {
        lines.push(`| ${row.vendorName} | No published self-serve tier for ${sc.seats} users / ${sc.pages.toLocaleString('en-US')} pages | Quote / N/A | Quote / N/A | n/a | n/a |`);
      } else {
        const annLabel =
          row.best.billingApplied === 'monthly'
            ? `${fmtUsd(row.best.totalMonthlyUsd)} (monthly only)`
            : fmtUsd(row.best.totalMonthlyUsd);
        const moLabel = mBest ? fmtUsd(mBest.totalMonthlyUsd) : 'n/a';
        lines.push(
          `| **${row.vendorName}** | ${row.best.planName} | ${annLabel} | ${moLabel} | ${fmtUsd(row.best.seatAddonMonthlyUsd)} | ${fmtUsd(row.best.overageMonthlyUsd)} |`,
        );
      }
    }
    lines.push('');
  }

  return lines.join('\n');
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const { values } = parseArgs({
    options: {
      pages: { type: 'string', default: '500' },
      seats: { type: 'string', default: '5' },
      billing: { type: 'string', default: 'annual' },
      'include-non-baa': { type: 'boolean', default: false },
      'generate-docs': { type: 'boolean', default: false },
      json: { type: 'boolean', default: false },
    },
    strict: true,
  });

  const dataset = loadDataset();
  if (values['generate-docs']) {
    mkdirSync(join(ROOT, 'docs'), { recursive: true });
    const md = renderScenariosMarkdown(dataset);
    writeFileSync(join(ROOT, 'docs/scenarios.md'), md, 'utf8');
    console.log('Generated docs/scenarios.md');
    process.exit(0);
  }

  const pages = Number(values.pages);
  const seats = Number(values.seats);
  const billing = values.billing === 'monthly' ? 'monthly' : 'annual';
  if (!Number.isInteger(pages) || pages < 1 || !Number.isInteger(seats) || seats < 1) {
    console.error('Error: --pages and --seats must be positive integers.');
    process.exit(2);
  }

  const ranked = rankVendors(dataset, {
    pages,
    seats,
    billing,
    baaOnly: !values['include-non-baa'],
  });

  if (values.json) {
    console.log(JSON.stringify({ pages, seats, billing, baaOnly: !values['include-non-baa'], ranked }, null, 2));
  } else {
    console.log(`Scenario: ${seats} seat(s), ${pages} pages/month, ${billing} billing (BAA required: ${!values['include-non-baa']})\n`);
    for (const r of ranked) {
      if (!r.best) {
        console.log(`- ${r.vendorName}: No matching self-serve plan in dataset`);
      } else {
        console.log(
          `- ${r.vendorName}: ${fmtUsd(r.best.totalMonthlyUsd)}/mo (${r.best.planName}, base ${fmtUsd(r.best.baseMonthlyUsd)}, seats +${fmtUsd(r.best.seatAddonMonthlyUsd)}, overage +${fmtUsd(r.best.overageMonthlyUsd)})`,
        );
      }
    }
  }
}
