# Architecture

Verdict Desk is a static public app in front of two GenLayer Intelligent
Contracts. The app is intentionally simple so builders and stewards can
audit the whole flow without a build pipeline.

## Layers

1. Presentation layer: `index.html` and `assets/styles.css` explain the
   contracts, show live addresses, and present finalized receipts.
2. Live read layer: `assets/live.js` uses genlayer-js to call `get_count` and `get_latest` on both Studio Next contracts from the browser.
3. Preparation layer: `assets/app.js` validates statement and evidence URL
   inputs, then builds the exact Studio method payload.
4. Contract layer: Claim Receipt Registry and Milestone Verdict Registry run
   on GenLayer Studio Next, chain 61997.
5. Consensus layer: validators fetch evidence, judge it with an LLM, and
   agree on one verdict field.
6. Audit layer: receipts are read back from contract state and linked to
   explorer evidence.

## Why payload preparation instead of direct wallet writes

Wallet popups and network switching are safer when the wallet owner reviews
and clicks manually. Verdict Desk prepares exact inputs and links to Studio,
but it never asks for keys and never hides the transaction behind a vague
button.

## Data shown

The receipt list records finalized live receipts from the first deployment
tests. Each receipt includes contract name, verdict, statement, evidence
note, source URL, and finalized transaction hash.

## Future work

- Read fresh receipts directly from Studio RPC when a stable public read
  path is documented for this network.
- Add receipt detail pages by contract and record id.
- Add a reviewer queue for grant programs that want shared milestone checks.
