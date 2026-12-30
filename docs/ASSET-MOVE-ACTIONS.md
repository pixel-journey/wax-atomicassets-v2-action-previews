# Transfer and burn (unsigned)

> **Trust:** `educational-reference`. `src/assetMoveActions.ts` does not broadcast.

| Step | Helper |
| --- | --- |
| 1. Legality | `previewTransfer` / `previewBurn` in `assetMove.ts` (held, transferable, burnable) |
| 2. Wire shape | `buildTransferAssetsAction` / `buildBurnAssetAction` |
| 3. Host | Fresh TAPOS + `session.transact` |

Memo limit is **256 UTF-8 bytes** (same trap as token memos). Asset ids stay **decimal strings**.

```ts
const built = buildTransferAssetsAction({
  from: "alice",
  to: "bob",
  assetIds: ["1099511627776"],
  memo: "",
});
```

Pairs with [TRANSFER-SHAPE.md](../TRANSFER-SHAPE.md) and offer lifecycle docs.

## What this page will not claim

- Live ownership after a concurrent transfer.
- That JS `memo.length` equals chain bytes.
- A broadcast from this repository.
