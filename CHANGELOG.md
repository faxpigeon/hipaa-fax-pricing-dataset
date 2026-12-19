# Changelog

## 1.1.0 (2026-12-19)

- Added MetroFax (3 verified non-BAA per-page plans with Terms of Service PHI prohibition reference) to `data/hipaa-fax-pricing.json` (now 8 vendors, 40 plans).
- Added `data/baa-eligibility-index.json` and `data/baa-eligibility-index.csv` tracking 11 US online fax providers, including FAXAGE (minute-billed BAA provider), HumbleFax and Dropbox Fax (HelloFax).
- Added deterministic zero-dependency Total Cost of Ownership (TCO) calculator (`scripts/tco.mjs`) and generated practice scenario tables (`docs/scenarios.md`).
- Added Frictionless Data `datapackage.json` and an interactive client-side explorer (`docs/index.html`) with Schema.org `Dataset` JSON-LD for GitHub Pages.

## 1.0.0 (2026-12-19)

- Initial public release covering 7 US online fax vendors (37 plans) in JSON, CSV and JSONL with JSON Schema validation and CC-BY-4.0 license.
