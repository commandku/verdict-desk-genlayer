# Verdict Desk for GenLayer

Built by gracetyn.

Verdict Desk is a public web app for two live GenLayer Intelligent
Contracts on Studio Next. It helps builders and reviewers prepare claim
checks and milestone reviews, understand the verdict pattern, and audit
finalized receipts already stored by the contracts.

Live app: https://commandku.github.io/verdict-desk-genlayer/

## What the app does

- Shows the two live contracts, addresses, explorer links, and GitHub repos.
- Calls get_count and get_latest live from Studio Next, then prepares exact Studio write method payloads for claim checks and milestone
  reviews.
- Validates statement length and HTTPS evidence URLs before copying.
- Lists finalized live receipts with verdict filters and search.
- Explains how validator consensus works in plain language.
- Links builders to Studio Next for the wallet approved write call.

The app never asks for a private key or seed phrase. The wallet owner
reviews the payload, pastes arguments into Studio, and approves the
transaction manually.

## Live contracts

Network: GenLayer Studio Next, chain 61997.

### Claim Receipt Registry

- Contract: `0x6c25Bf268392E7fC959534c32E0431F6C2C80992`
- Explorer:
  https://explorer-studio-next.genlayer.com/address/0x6c25Bf268392E7fC959534c32E0431F6C2C80992
- Repo: https://github.com/commandku/claim-receipt-registry
- Verdicts: `SUPPORTED`, `CONTRADICTED`, `NOT_ENOUGH_EVIDENCE`
- Live receipts: one `NOT_ENOUGH_EVIDENCE`, one `SUPPORTED`

### Milestone Verdict Registry

- Contract: `0x2411dC37eeD3fA6a8F9c6cC3D5d5f4B1c2E38A4f`
- Explorer:
  https://explorer-studio-next.genlayer.com/address/0x2411dC37eeD3fA6a8F9c6cC3D5d5f4B1c2E38A4f
- Repo: https://github.com/commandku/milestone-verdict-registry
- Verdicts: `DELIVERED`, `PARTIALLY_DELIVERED`, `NOT_DELIVERED`
- Live receipt: one `DELIVERED` after one undetermined attempt

## How to use

1. Open the live app.
2. Choose claim check or milestone review.
3. Write one clear statement.
4. Paste one public HTTPS evidence page whose fetched text contains the
   answer.
5. Prepare and copy the payload.
6. Open GenLayer Studio Next.
7. Select the contract write method and paste the arguments.
8. Review wallet address and network, then approve manually.
9. Wait for Finalized, then read back `get_count`, `get_record`, and
   `get_latest`.

## Run locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

No build step or package install is required. The app is plain HTML, CSS,
and JavaScript so stewards can audit it quickly.

## Project structure

```text
index.html
assets/styles.css
assets/app.js
docs/ARCHITECTURE.md
SUBMISSION_NOTES.md
CHANGELOG.md
```

## Safety notes

- No private key or seed phrase is requested.
- Evidence URLs must use HTTPS.
- Statement and URL lengths match the contract limits.
- The app prepares inputs only. Wallet approval stays with the user.
- Testnet only. Contracts hold no funds.
- No token, payout, allocation, or reward is promised.

## Limits

- Receipts shown in the app are the finalized live receipts recorded at
  release time. New receipts should be verified in Studio or the explorer.
- One evidence page per check, matching the contract design.
- Pages behind login, paywalls, or heavy JavaScript may fetch weak text.
- The contracts judge what the selected evidence page shows. They do not
  prove that the page itself is truthful.
