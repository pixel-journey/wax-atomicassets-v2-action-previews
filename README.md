# AtomicAssets v2 action previews (shape and auth)

> **Catalog:** `wax-ecosystem-blueprint-catalog` (private index; not this public course)  
> **Sources:** [atomicassets-contract v2.0.0](https://github.com/atomicassets/atomicassets-contract/releases/tag/v2.0.0)

**Goal:** Lock the **shape and permission rules** of AtomicAssets v2 actions against the published headers and source — without compiling or broadcasting a transaction.

On WAX the account is `atomicassets`. Another Antelope chain can deploy the same contract under a different account. These tests do not query that account. `orng.wax` is a WAX randomness contract and is not called here.

Read from `include/atomicassets.hpp` and `src/atomicassets.cpp` in the v2.0.0 tree. `backasset` still fails in that release; this repository does not call it.

Course notes: [EDUCATION.md](./EDUCATION.md). Unsigned transfer/burn: [TRANSFER-SHAPE.md](./TRANSFER-SHAPE.md). Mutable data + RAM payer: [docs/SET-DATA-RAM.md](./docs/SET-DATA-RAM.md). Unsigned `createoffer` (including market listing helper): [OFFER-SHAPE.md](./OFFER-SHAPE.md). Accept / decline / cancel: [OFFER-LIFECYCLE.md](./OFFER-LIFECYCLE.md).

## What the tests lock

| Function | Rule under test |
| --- | --- |
| `propose` / `accept` / `reject` | One pending author swap. Owner can accept at `now`. Active permission waits `604800`s, then expires `604800`s after that. Reject keeps the author. |
| `setRamPayer` / `setLastPayer` | New payer must already hold the id. Last payer is the greatest asset id, not a smaller id in the named collection. |
| `buildSetAssetDataAction` / `buildSetRamPayerAction` | Unsigned bodies; asset ids decimal strings. |
| `previewCreateOffer` | `createoffer` may list several ids; may not offer to yourself. Shape only — no ownership check. |
| `buildCreateOffer` / `buildMarketListingOffer` | Unsigned body; market path → `atomicmarket`, one sender asset. |
| `buildCancelOffer` / `buildAcceptOffer` / `buildDeclineOffer` | Sender cancels; recipient accepts or declines; `offer_id` stays a string. |
| `previewCreateOfferHeld` | Same action after the shape checks. Ownership and the transferable flag use the contract sentences, including the asset id. |
| `previewCancelOffer` / `previewAcceptOffer` / `previewDeclineOffer` | Sender cancels; recipient accepts or declines. Missing id uses the contract string. Auth only. |
| `previewCreateTemplate` | Both flags false is refused; every other pair is allowed. |
| `previewTransfer` / `previewBurn` | Non-transferable / non-burnable templates fail with contract strings. Templateless assets skip the flag. The flag check does not move tokens. |
| `buildTransferAction` / `buildBurnAction` | Unsigned bodies; asset ids are decimal strings; `Number` ids refused; memo ≤ 256 UTF-8 bytes. |
| `previewAnnounceDeposit` / `previewReceiveDeposit` / `previewWithdraw` / `previewBurnCredit` | Balances table only. Announce, memo `deposit`, withdraw. A burn of an asset that already has `backed_tokens` credits that table. This is not `backasset`. |
| `previewPayOfferRam` | Rewrites the offer payer; does not measure bytes. |
| `previewCreateBuyo` | AtomicMarket: `createbuyo` is exactly one asset (market C++ not opened here). |

## Related labs

- `wax-ram-cleanup-garbage-collection-assistant` estimates bytes; it does not move `ram_payer`.
- `wax-atomic-markets-and-trading-interface` — `announcesale` / `purchasesale`; offer completes the listing path.
- [wax-drops-and-pack-opening-experience](https://github.com/pixel-journey/wax-drops-and-pack-opening-experience) is the pack unbox and `claimunboxed` course. A deposit memo is not an unbox memo.
- [wax-nft-backed-token-unlock-visualizer](https://github.com/pixel-journey/wax-nft-backed-token-unlock-visualizer) is the holder-split math that replaces native backing.
- [wax-atomic-template-and-schema-explorer](https://github.com/pixel-journey/wax-atomic-template-and-schema-explorer) holds delete, lock, reduce-max, and mint refusals including empty `tokens_to_back`.
- [px-memo-action-router](https://github.com/pixel-journey/px-memo-action-router) — UTF-8 memo byte cap shared with token transfers.

```bash
npm test
```

MIT — Pixel Journey
