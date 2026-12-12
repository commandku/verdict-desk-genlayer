# Submission Notes

## Title

Verdict Desk for GenLayer

## Author

Built by gracetyn.

## Category

Projects

## One line summary

A public web app that prepares claim checks and milestone reviews for two
live GenLayer Intelligent Contracts and lets anyone audit finalized verdict
receipts.

## Live app

https://commandku.github.io/verdict-desk-genlayer/

## What it does

Verdict Desk brings Claim Receipt Registry and Milestone Verdict Registry
into one builder facing app. Users choose a check type, write a claim or
milestone, add one public HTTPS evidence page, read live contract state, prepare the exact Studio
payload, open Studio Next, and approve the write call with their own wallet.
The app also lists finalized receipts with filters and search.

## Live contracts

- Claim Receipt Registry:
  `0x6c25Bf268392E7fC959534c32E0431F6C2C80992`
- Milestone Verdict Registry:
  `0x2411dC37eeD3fA6a8F9c6cC3D5d5f4B1c2E38A4f`
- Network: GenLayer Studio Next, chain 61997.

## Evidence of use

- Claim receipt 0 finalized as `NOT_ENOUGH_EVIDENCE` when fetched FAQ text
  was mostly metadata.
- Claim receipt 1 finalized as `SUPPORTED` from markdown docs evidence.
- Milestone attempt 1 finalized undetermined with no receipt.
- Milestone retry finalized as `DELIVERED`, with `get_count` read back as 1.

## Safety

- No private key or seed phrase requested.
- Wallet approval stays manual in Studio.
- Testnet only, contracts hold no funds.
- No token, payout, allocation, or reward promised.
