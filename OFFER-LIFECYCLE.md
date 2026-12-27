# Offer lifecycle (accept / decline / cancel)

> **Trust:** `educational-reference`. `src/offerLifecycle.ts` does not broadcast.

| Action | Who | Notes |
| --- | --- | --- |
| **`createoffer`** | Sender | Shape + optional held checks — [OFFER-SHAPE.md](OFFER-SHAPE.md) |
| **`canceloffer`** | **Sender** only | Missing id → contract string *No offer with this id exists* |
| **`acceptoffer`** | **Recipient** only | Chain re-checks ownership/transferable; this lab does not |
| **`declineoffer`** | **Recipient** only | Same auth as accept |

`offer_id` is always a **decimal string**. Values above `Number.MAX_SAFE_INTEGER` (e.g. `9007199254740993`) must never pass through `Number`.

## Host submit

```ts
import {
  buildCancelOffer,
  buildAcceptOffer,
  buildDeclineOffer,
} from "./src/offerLifecycle";

// Host supplies open offers from Atomic API or get_table_rows — not invented here.
const offers = [{ id: "42", sender: "alice", recipient: "bob" }];

const cancel = buildCancelOffer({ offers, offerId: "42", sender: "alice" });
if (!cancel.ok) throw new Error(cancel.reason);
await session.transact({ actions: [cancel.action] });

const accept = buildAcceptOffer({ offers, offerId: "42", recipient: "bob" });
if (!accept.ok) throw new Error(accept.reason);
await session.transact({ actions: [accept.action] });
```

Prefer **`transfer`** when the recipient is known and no counter-assets are expected — [TRANSFER-SHAPE.md](TRANSFER-SHAPE.md). Prefer **`createoffer`** when the counterparty must put assets up too, or when listing toward `atomicmarket`.

Market listing path (announce + offer): [wax-atomic-markets-and-trading-interface](https://github.com/pixel-journey/wax-atomic-markets-and-trading-interface) `docs/LIST-SALE.md`.

## What this page will not claim

- Live offer rows after broadcast.
- That accept always succeeds if auth passes (ownership may have changed).
- A broadcast from this repository.
