# createbuyo (AtomicMarket buy offer)

> **Trust:** `educational-reference`. `src/createBuyoAction.ts` does not broadcast.

| Action | Contract | Meaning |
| --- | --- | --- |
| `createoffer` | `atomicassets` | Trade offer (asset ↔ asset) |
| `createbuyo` | `atomicmarket` | **Buy offer** for listed/unlisted assets (price in tokens) |

**Hard gate:** `createbuyo` accepts **exactly one** asset id (mirrors `previewCreateBuyo`).

```ts
const built = buildCreateBuyoAction({
  buyer: "alice",
  assetIds: ["1099511627776"],
  price: "10.00000000 WAX",
});
```

Funding / deposit rules for filling buy offers are host-side (market balance). Pair with market deposit + purchase docs in the trading interface lab when settling sales instead of buy offers.

## What this page will not claim

- Live floor price or asset ownership.
- Multi-asset buy offers (refused).
- A broadcast from this repository.
