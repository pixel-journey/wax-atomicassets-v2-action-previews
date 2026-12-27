# setassetdata and setrampayer

> **Trust:** `educational-reference`. `src/setDataAndRam.ts` does not broadcast.

| Action | Signer (typical) | Notes |
| --- | --- | --- |
| `setassetdata` | Collection **author** or **authorized** | Mutable attributes only |
| `setrampayer` | Current **asset owner** | New payer must already hold the asset (see `ramPayer.ts`) |
| `transfer` / `burnasset` | Owner | [TRANSFER-SHAPE.md](../TRANSFER-SHAPE.md) |

Asset ids stay **decimal strings**. `Number` is refused so ids above `Number.MAX_SAFE_INTEGER` are not rounded.

`setassetdata` is **not** a transfer and does not change burnable/transferable flags (those live on the template).

## Host submit

```ts
import { buildSetAssetDataAction, buildSetRamPayerAction } from "../src/setDataAndRam";
import { setRamPayer } from "../src/ramPayer";

// 1. Pure ownership rule for RAM move
const gate = setRamPayer(heldRows, assetId, newPayer);
if (!gate.ok) throw new Error(gate.reason);

// 2. Unsigned bodies
const ram = buildSetRamPayerAction({ assetOwner, assetId, newPayer });
const data = buildSetAssetDataAction({
  authorizedEditor: author,
  assetOwner,
  assetId,
  newMutableData: serialized,
});
// session.transact({ actions: […] })
```

## What this page will not claim

- Live RAM byte refund amounts.
- That mutable data matched the schema without serialize helpers.
- A broadcast from this repository.
