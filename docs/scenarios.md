# HIPAA Online Fax Total Cost of Ownership (TCO) Scenarios

Generated deterministically from `data/hipaa-fax-pricing.json` using `node scripts/tco.mjs --generate-docs`.
Every row selects each vendor's lowest-cost self-serve plan that includes a signed HIPAA Business Associate Agreement (`baaIncluded: true`) and meets the scenario's seat and monthly page requirements, including seat add-ons and per-page overages.

Note: Minute-billed providers such as FAXAGE ($3.49/mo + $0.05/min + $5 setup or $7.95/mo for 600 split minutes) are tracked in `data/baa-eligibility-index.json` because page-to-minute conversion depends on modem speed and document density. Vendors without a self-serve HIPAA BAA (MetroFax, HumbleFax, Dropbox Fax) are excluded from BAA-required rankings.

## Solo Practitioner / Therapist (1 user, 200 pages/month)

| Vendor | Best Self-Serve BAA Plan | Annual Effective/mo | Month-to-Month | Seat Add-on (Annual/mo) | Overage/mo |
|---|---|---:|---:|---:|---:|
| **Fax Pigeon** | Basic | $4.99 | $5.99 | $0.00 | $0.00 |
| **SRFax** | Healthcare Lite | $10.70 | $12.60 | $0.00 | $0.00 |
| **WestFax** | Solo | $14.99 (monthly only) | $14.99 | $0.00 | $0.00 |
| **iFax** | Plus | $24.99 | $29.99 | $0.00 | $0.00 |
| **eFax** | Business (500 pages) | $33.33 | $39.99 | $0.00 | $0.00 |
| **Sfax** | Plus | $56.83 | $62.00 | $0.00 | $0.00 |
| **Fax.Plus** | Enterprise | $79.99 | $99.99 | $0.00 | $0.00 |

## Small Clinic or Group Practice (5 users, 500 pages/month)

| Vendor | Best Self-Serve BAA Plan | Annual Effective/mo | Month-to-Month | Seat Add-on (Annual/mo) | Overage/mo |
|---|---|---:|---:|---:|---:|
| **Fax Pigeon** | Standard | $9.99 | $11.99 | $0.00 | $0.00 |
| **SRFax** | Healthcare Basic | $13.65 | $16.05 | $0.00 | $0.00 |
| **eFax** | Business (500 pages) | $33.33 | $39.99 | $0.00 | $0.00 |
| **WestFax** | Team | $39.95 (monthly only) | $39.95 | $0.00 | $0.00 |
| **Sfax** | Plus | $56.83 | $62.00 | $0.00 | $0.00 |
| **Fax.Plus** | Enterprise | $79.99 | $99.99 | $0.00 | $0.00 |
| **iFax** | Pro (5 licenses) | $93.30 | $111.99 | $0.00 | $0.00 |

## Growing Medical Practice (10 users, 1,000 pages/month)

| Vendor | Best Self-Serve BAA Plan | Annual Effective/mo | Month-to-Month | Seat Add-on (Annual/mo) | Overage/mo |
|---|---|---:|---:|---:|---:|
| **Fax Pigeon** | Plus | $16.99 | $17.99 | $0.00 | $0.00 |
| **SRFax** | Healthcare Basic Plus | $29.50 | $32.95 | $0.00 | $10.00 |
| **WestFax** | Team 3,000 | $69.99 (monthly only) | $69.99 | $0.00 | $0.00 |
| **Fax.Plus** | Enterprise | $79.99 | $99.99 | $0.00 | $0.00 |
| **Sfax** | Plus | $86.83 | $92.00 | $0.00 | $30.00 |
| **eFax** | Business (1,000 pages) | $95.83 | $114.99 | $41.67 | $0.00 |
| **iFax** | Pro (10 licenses) | $160.76 | $192.99 | $0.00 | $0.00 |

## High-Volume Clinic or Billing Office (15 users, 5,000 pages/month)

| Vendor | Best Self-Serve BAA Plan | Annual Effective/mo | Month-to-Month | Seat Add-on (Annual/mo) | Overage/mo |
|---|---|---:|---:|---:|---:|
| **Fax Pigeon** | Premium | $49.99 | $59.99 | $0.00 | $0.00 |
| **Fax.Plus** | Enterprise | $109.99 | $129.99 | $0.00 | $30.00 |
| **SRFax** | Healthcare Professional | $117.20 | $137.90 | $0.00 | $0.00 |
| **WestFax** | Team 3,000 | $119.99 (monthly only) | $119.99 | $0.00 | $50.00 |
| **eFax** | Business (5,000 pages) | $247.91 | $297.49 | $83.33 | $0.00 |
| **Sfax** | Contender | $464.58 | $475.00 | $0.00 | $350.00 |
| iFax | No published self-serve tier for 15 users / 5,000 pages | Quote / N/A | Quote / N/A | n/a | n/a |
