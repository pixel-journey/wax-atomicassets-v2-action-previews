# cancelbuyo

> **Trust:** `educational-reference`. `src/cancelBuyoAction.ts` does not broadcast.

| Action | Contract | Cancels |
| --- | --- | --- |
| `cancelbuyo` | `atomicmarket` | A **buy offer** (`buyoffer_id`) |
| `cancelsale` | `atomicmarket` | A fixed-price **sale** |
| `canceloffer` | `atomicassets` | An asset↔asset **trade offer** |

```ts
const built = buildCancelBuyoAction({
  buyer: "alice",
  buyofferId: "99",
});
```

Create path: [CREATE-BUYO.md](CREATE-BUYO.md). Host must re-read the buyoffer table after irreversible inclusion.

## What this page will not claim

- Refund timing for market balances after cancel.
- That cancelbuyo removes a sale listing.
- A broadcast from this repository.
