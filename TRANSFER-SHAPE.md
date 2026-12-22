# Transfer and burn action shapes

> **Trust:** `educational-reference`. `src/transferShape.ts` does not broadcast.

`previewTransfer` / `previewBurn` already lock template flags and ownership against a local held list. This page adds the **unsigned action body** you would pass to a wallet: account `atomicassets`, names `transfer` and `burnasset`, asset ids as **decimal strings**.

## Why strings

Asset ids on mainnet are often larger than `Number.MAX_SAFE_INTEGER`. `Number(1099511627777)` can lose low bits. The action data must carry the id as text.

| Input | Result |
| --- | --- |
| `assetIds: ["1099511627777"]` | Builds `transfer` |
| `typeof id === "number"` | `refusesNumberAssetId` true |
| `from === to` | Refused |
| Empty `asset_ids` | Refused |
| Duplicate ids | Refused |
| Memo over 256 chars or 256 UTF-8 bytes | Refused |

## transfer vs createoffer

| Intent | Action |
| --- | --- |
| Send NFTs to a known account, no counter assets | **`transfer`** |
| Trade or require the other side to put assets in | **`createoffer`** |

`prefersTransferOverOffer(knownRecipient, expectsCounterAssets)` encodes that choice. Flag and ownership checks stay in `assetMove.ts`.

## What this page will not claim

- Live ownership from Atomic API.
- That every chain names the contract `atomicassets`.
- A broadcast.
