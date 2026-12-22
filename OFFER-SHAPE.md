# createoffer shape

> **Trust:** `educational-reference`. `src/offerShape.ts` does not broadcast.

| Rule | Result |
| --- | --- |
| Self-offer | Refused |
| Empty both sides | Refused |
| Memo | ≤ 256 characters |
| Asset ids | Decimal strings; unique per side |
| Market listing helper | Seller → `atomicmarket`, one sender asset, empty recipient assets |
| `announceNeedsOffer` | **true** — `announcesale` alone is not active |

Held ownership / transferable checks: `previewCreateOfferHeld` in `offers.ts`. Seller announce + cancel: [wax-atomic-markets-and-trading-interface](https://github.com/pixel-journey/wax-atomic-markets-and-trading-interface) `docs/LISTING.md`.

## What this page will not claim

- Live offer id after broadcast.
- That every market recipient account is always `atomicmarket` on every chain.
- A broadcast.
