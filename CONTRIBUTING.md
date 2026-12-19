# Contributing

Community updates keep this dataset accurate as online fax vendors change list prices, page buckets, seat fees or HIPAA Business Associate Agreement (BAA) eligibility.

## Submitting a Price or BAA Update

1. Verify the updated figure directly on the vendor's official pricing or HIPAA/Terms page (avoid third-party blog summaries or introductory promo rates).
2. Update `data/hipaa-fax-pricing.json` and/or `data/baa-eligibility-index.json`, including the vendor's `verifiedOn` date (`YYYY-MM-DD`).
3. Regenerate exports and scenario tables:
   ```bash
   node scripts/export.mjs
   node scripts/tco.mjs --generate-docs
   node scripts/validate.mjs
   ```
4. Open a pull request referencing the official vendor URL(s).
