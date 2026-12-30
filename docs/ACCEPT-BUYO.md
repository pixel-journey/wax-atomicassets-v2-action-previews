# acceptbuyo (seller)

> **Trust:** `educational-reference`. `src/acceptBuyoAction.ts` does not broadcast.

| Step | Actor | Action |
| --- | --- | --- |
| Open | Buyer | [createbuyo](CREATE-BUYO.md) |
| Cancel | Buyer | [cancelbuyo](CANCEL-BUYO.md) |
| **Accept** | **Seller** | **`acceptbuyo`** |

```ts
const built = buildAcceptBuyoAction({
  seller: "bob",
  buyofferId: "99",
  takerMarketplace: "",
});
```

Seller must own the asset; buyer must still fund the market balance covering the offer price. This is not `acceptoffer` (AtomicAssets trade offers) and not `purchasesale` (fixed listings).

## What this page will not claim

- Live ownership or balance without host reads.
- Automatic escrow of assets before accept.
- A broadcast from this repository.
