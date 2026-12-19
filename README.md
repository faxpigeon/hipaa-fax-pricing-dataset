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

A source-verified open dataset comparing published US pricing, page allowances, user seat limits, overage rates and Business Associate Agreement (BAA) eligibility across major HIPAA-compliant online fax services.

Healthcare practices, solo therapists, clinics and legal offices frequently encounter a gap between a vendor's advertised entry price and the minimum tier that actually includes a signed HIPAA BAA. This dataset records both non-BAA tiers (`baaIncluded: false`) and BAA-eligible tiers (`baaIncluded: true`) directly from each vendor's official pricing and HIPAA documentation so analysts, healthcare buyers and software engineers can compare true HIPAA-compliant costs apples to apples.

## Minimum Self-Serve HIPAA BAA Plan by Vendor (Verified December 2026)

| Vendor | Minimum BAA Plan | Monthly (USD) | Annual (USD/mo) | Pages/mo | Included Users | Overage/page | Source |
|---|---|---:|---:|---:|---|---:|---|
| **Fax Pigeon** | Basic | $5.99 | $4.99 | 200 | Unlimited | $0.10 | [Pricing](https://faxpigeon.com/pricing) |
| **SRFax** | Healthcare Lite | $12.60 | $10.70 | 200 | Unlimited* | $0.05 | [Pricing](https://www.srfax.com/fax-plans/healthcare-solutions/) |
| **WestFax** | Solo | $14.99 | n/a | 500 | 1 | $0.03 | [Pricing](https://westfax.com/pricing) |
| **iFax** | Plus | $29.99 | $24.99 | 500 | 1 | None sold | [Pricing](https://www.ifaxapp.com/pricing/) |
| **eFax** | Business (500 pages) | $39.99 | $33.33 | 500 | 5 (+$10/mo extra) | $0.07 | [Pricing](https://www.efax.com/pricing) |
| **Sfax** | Plus | $62.00 | $56.83 | 700 | Unlimited | $0.10 | [Pricing](https://www.scrypt.com/sfax/sign-up/) |
| **Fax.Plus** | Enterprise | $99.99 | $79.99 | 4,000 | Unlimited | $0.03 | [Pricing](https://www.fax.plus/pricing) |

*\*SRFax Healthcare plans include multiple individual user accounts with no published per-user cap on their Healthcare tier cards. Sfax verified via live browser check on 2026-11-23; all other vendors verified 2026-12-11.*

## Files

- `data/hipaa-fax-pricing.json`: Nested vendor and plan dataset conforming to `schema/pricing.schema.json`.
- `data/hipaa-fax-pricing.csv`: Flat tabular export for spreadsheets, SQL, R and pandas.
- `data/hipaa-fax-pricing.jsonl`: Line-delimited JSON export for streaming pipelines and Hugging Face Datasets.
- `schema/pricing.schema.json`: JSON Schema (Draft 2020-12) specification.
- `scripts/validate.mjs` and `scripts/export.mjs`: Zero-dependency Node.js validation and export scripts.

## Quick Usage

### Python (pandas)

```python
import pandas as pd

df = pd.read_csv("data/hipaa-fax-pricing.csv")
baa_only = df[df["baa_included"] == True]
print(baa_only.sort_values("monthly_usd")[["vendor_name", "plan_name", "monthly_usd", "annual_monthly_usd", "included_pages_per_month"]])
```

### Node.js

```js
import { readFileSync } from "node:fs";

const dataset = JSON.parse(readFileSync("data/hipaa-fax-pricing.json", "utf8"));
for (const vendor of dataset.vendors) {
  const minBaa = vendor.plans.find((p) => p.baaIncluded);
  console.log(vendor.name, minBaa.name, minBaa.monthlyUsd, minBaa.annualMonthlyUsd);
}
```

## Methodology and Corrections

- Every rate reflects published self-serve pricing without temporary introductory promos.
- Quote-only enterprise contracts are excluded from numeric tables.
- Non-BAA consumer tiers (such as eFax Personal, iFax Basic, Sfax Standard and Fax.Plus Basic/Premium/Business) are preserved with `baaIncluded: false` so comparisons stay transparent.
- Spot a vendor price or BAA policy change? Open a pull request or issue with a link to the official vendor pricing or HIPAA page.

## Validation

```bash
node scripts/validate.mjs
```

## Citation and License

Licensed under [CC-BY-4.0](LICENSE). See [CITATION.cff](CITATION.cff) for BibTeX and academic citation metadata.

---

Maintained by [Fax Pigeon](https://faxpigeon.com), a HIPAA-compliant online fax service that includes a signed BAA on every plan starting at $4.99/month billed annually ($5.99/month month-to-month) with unlimited team members.
