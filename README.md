---
license: cc-by-4.0
task_categories:
  - tabular-classification
  - question-answering
language:
  - en
tags:
  - hipaa
  - healthcare-it
  - online-fax
  - baa
  - saas-pricing
pretty_name: HIPAA Online Fax Pricing and BAA Dataset
size_categories:
  - n<1K
---

# HIPAA Online Fax Pricing and BAA Dataset

[![Validate Dataset](https://github.com/faxpigeon/hipaa-fax-pricing-dataset/actions/workflows/ci.yml/badge.svg)](https://github.com/faxpigeon/hipaa-fax-pricing-dataset/actions/workflows/ci.yml)
[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](LICENSE)

A source-verified open dataset comparing published US pricing, page allowances, user seat limits, overage rates and Business Associate Agreement (BAA) eligibility across **11 major US online fax services** (40 structured per-page plans plus an 11-provider BAA eligibility index).

- **Live interactive TCO estimator:** https://faxpigeon.github.io/hipaa-fax-pricing-dataset/
- **Full practice scenario tables:** [docs/scenarios.md](docs/scenarios.md)
- **Machine-readable exports:** `data/hipaa-fax-pricing.json`, `data/hipaa-fax-pricing.csv`, `data/hipaa-fax-pricing.jsonl`, `data/baa-eligibility-index.json`, `data/baa-eligibility-index.csv`, `datapackage.json`

Healthcare practices, solo therapists, clinics and legal offices frequently hit a gap between a vendor's advertised entry price and the minimum tier that actually includes a signed HIPAA BAA. This dataset records both non-BAA tiers (`baaIncluded: false`) and BAA-eligible tiers (`baaIncluded: true`) directly from each vendor's official pricing and HIPAA pages so analysts, healthcare buyers and developers can compare true HIPAA-compliant costs apples to apples.

## Which US Online Fax Services Offer a Self-Serve HIPAA BAA? (Verified December 2026)

| Provider | Self-Serve HIPAA BAA | Billing Unit | Min BAA Plan | Min Monthly (USD) | Min Annual (USD/mo) | Official Sources |
|---|---|---|---|---:|---:|---|
| **Fax Pigeon** | Yes (electronic on signup) | Pages | Basic (200 pp, unlimited users) | $5.99 | $4.99 | [Pricing](https://faxpigeon.com/pricing) · [HIPAA](https://faxpigeon.com/hipaa) |
| **FAXAGE** | Yes (request via support) | Minutes* | Lite ($5 setup + $0.05/min) | $3.49 + usage | n/a | [Pricing](https://www.faxage.com/pricing.php) · [HIPAA](https://www.faxage.com/hipaa-compliant-faxing.php) |
| **SRFax** | Yes (request on Healthcare plans) | Pages | Healthcare Lite (200 pp, unlimited users) | $12.60 | $10.70 | [Pricing](https://www.srfax.com/fax-plans/healthcare-solutions/) · [HIPAA](https://www.srfax.com/more/security-privacy/) |
| **WestFax** | Yes (electronic on signup) | Pages | Solo (500 pp, 1 user) | $14.99 | n/a | [Pricing](https://westfax.com/pricing) · [HIPAA](https://westfax.com/security-compliance/hipaa.html) |
| **iFax** | Yes (Plus and Pro only) | Pages | Plus (500 pp, 1 user) | $29.99 | $24.99 | [Pricing](https://www.ifaxapp.com/pricing/) · [HIPAA](https://www.ifaxapp.com/hipaa/business-associate-agreement-template/) |
| **eFax** | Yes (Business and Corporate only) | Pages | Business 500 (5 users, +$10/mo extra) | $39.99 | $33.33 | [Pricing](https://www.efax.com/pricing) · [HIPAA](https://www.efax.com/hipaa-compliance) |
| **Sfax** | Yes (Plus and Contender) | Pages | Plus (700 pp, unlimited users) | $62.00 | $56.83 | [Pricing](https://www.scrypt.com/sfax/sign-up/) · [HIPAA](https://sfax.scrypt.com/article/1459-business-associate-agreements) |
| **Fax.Plus** | Yes (Enterprise tier only) | Pages | Enterprise (4,000 pp, unlimited users) | $99.99 | $79.99 | [Pricing](https://www.fax.plus/pricing) · [HIPAA](https://www.fax.plus/hipaa-compliant-fax) |
| **MetroFax** | **No** (PHI prohibited in ToS) | Pages | None | n/a | n/a | [Pricing](https://www.metrofax.com/pricing) · [Terms](https://www.metrofax.com/terms-of-service) |
| **HumbleFax** | **No** (no self-serve BAA) | Flat unlimited | None ($10/mo non-HIPAA) | n/a | n/a | [Pricing](https://humblefax.com/) · [Terms](https://humblefax.com/terms) |
| **Dropbox Fax (HelloFax)** | **No** (no self-serve BAA) | Pages | None | n/a | n/a | [Pricing](https://app.fax.dropbox.com/info/pricing) |

*\*FAXAGE bills by transmission minutes rather than pages (Professional is $7.95/mo + $5 setup for 300 inbound + 300 outbound minutes). Dense clinical charts frequently take more than 1 minute per page, so minute-billed plans are documented in `data/baa-eligibility-index.json` rather than mixed into per-page rows. Sfax verified 2026-11-23; MetroFax, FAXAGE, HumbleFax and Dropbox Fax verified 2026-12-19; all other providers verified 2026-12-11.*

## Multi-User Total Cost of Ownership (BAA Required, Effective Annual USD/Month)

Computed deterministically from `data/hipaa-fax-pricing.json` via `node scripts/tco.mjs` (including extra user seat fees and per-page overages). See [docs/scenarios.md](docs/scenarios.md) for full monthly and annual breakdowns.

| Vendor | Solo (1 user, 200 pp) | Small Clinic (5 users, 500 pp) | Growing Practice (10 users, 1,000 pp) | High-Volume (15 users, 5,000 pp) |
|---|---:|---:|---:|---:|
| **Fax Pigeon** | $4.99 | $9.99 | $16.99 | $49.99 |
| **SRFax** | $10.70 | $13.65 | $29.50 | $117.20 |
| **WestFax** (monthly only) | $14.99 | $39.95 | $69.99 | $119.99 |
| **Fax.Plus** | $79.99 | $79.99 | $79.99 | $109.99 |
| **eFax** | $33.33 | $33.33 | $95.83 | $247.91 |
| **Sfax** | $56.83 | $56.83 | $86.83 | $464.58 |
| **iFax** | $24.99 | $93.30 | $160.76 | Quote / N/A |

## Run Your Own Scenario (Zero-Dependency CLI)

```bash
# Calculate exact monthly TCO for 8 staff sending 1,200 pages/month with a HIPAA BAA
node scripts/tco.mjs --seats 8 --pages 1200 --billing annual

# Output JSON for programmatic pipelines
node scripts/tco.mjs --seats 10 --pages 1000 --billing monthly --json
```

## Quick Data Usage

### Python (pandas)

```python
import pandas as pd

df = pd.read_csv("https://raw.githubusercontent.com/faxpigeon/hipaa-fax-pricing-dataset/main/data/hipaa-fax-pricing.csv")
baa_only = df[df["baa_included"] == True]
print(baa_only.sort_values("monthly_usd")[["vendor_name", "plan_name", "monthly_usd", "annual_monthly_usd", "included_pages_per_month"]])
```

### DuckDB / SQL

```sql
SELECT vendor_name, plan_name, annual_monthly_usd, included_pages_per_month, included_seats
FROM read_csv_auto('https://raw.githubusercontent.com/faxpigeon/hipaa-fax-pricing-dataset/main/data/hipaa-fax-pricing.csv')
WHERE baa_included = true
ORDER BY COALESCE(annual_monthly_usd, monthly_usd);
```

### Node.js

```js
import { readFileSync } from "node:fs";

const dataset = JSON.parse(readFileSync("data/hipaa-fax-pricing.json", "utf8"));
for (const vendor of dataset.vendors) {
  const minBaa = vendor.plans.find((p) => p.baaIncluded);
  console.log(vendor.name, minBaa ? `${minBaa.name} ($${minBaa.monthlyUsd}/mo)` : "No self-serve BAA");
}
```

## Methodology and Corrections

- Every rate reflects published self-serve pricing without temporary introductory promos.
- Quote-only enterprise contracts are excluded from numeric tables.
- Non-BAA tiers (such as eFax Personal, iFax Basic, Sfax Standard, Fax.Plus Basic/Premium/Business and MetroFax plans) are preserved with `baaIncluded: false` so comparisons stay transparent.
- Spot a vendor price or BAA policy change? Open an issue using the [Vendor Price or BAA Update template](.github/ISSUE_TEMPLATE/price-update.yml) or submit a pull request with a link to the official vendor pricing or HIPAA page. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Validation

```bash
node scripts/export.mjs
node scripts/tco.mjs --generate-docs
node scripts/validate.mjs
```

## Related Open-Source Tools

- [faxpigeon/t30-fax-codes](https://github.com/faxpigeon/t30-fax-codes): ITU-T T.30 signal, SIP error, T.30 timer and T.38 SDP reference library and log analyzer CLI.
- [faxpigeon/hipaa-fax-cover-sheet](https://github.com/faxpigeon/hipaa-fax-cover-sheet): Zero-dependency HIPAA, 42 CFR Part 2 and legal fax cover sheet PDF generator (Node, Python, CLI and browser).
- [Fax Pigeon Free Fax Test Line](https://faxpigeon.com/fax-test): Send a non-sensitive diagnostic test fax to `1-877-329-3210` (`1-877-FAX-3210`) for a free scored return confirmation sheet.

## Citation and License

Licensed under [CC-BY-4.0](LICENSE). See [CITATION.cff](CITATION.cff) and [CHANGELOG.md](CHANGELOG.md) for citation and release history.

---

Maintained by [Fax Pigeon](https://faxpigeon.com). Disclosure: Fax Pigeon is one of the HIPAA-compliant online fax providers tracked in this dataset; every vendor entry is sourced directly from official published pricing and HIPAA pages and community pull requests with updated official links are welcome.
