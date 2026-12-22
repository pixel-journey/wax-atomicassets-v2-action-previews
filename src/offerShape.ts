/**
 * Unsigned atomicassets::createoffer body.
 * Shape and held checks stay in offers.ts.
 * Market listing path: sender assets → recipient atomicmarket (or similar).
 * Does not broadcast.
 */

import { previewCreateOffer } from "./offers";

export type Auth = { actor: string; permission: string };

export type ChainAction = {
  account: string;
  name: string;
  authorization: Auth[];
  data: Record<string, unknown>;
};

/** Common market recipient on WAX AtomicMarket listings. */
export const ATOMICMARKET = "atomicmarket";

export function buildCreateOffer(input: {
  sender: string;
  recipient: string;
  senderAssetIds: readonly string[];
  recipientAssetIds?: readonly string[];
  memo?: string;
  permission?: string;
}): { ok: false; reason: string } | { ok: true; action: ChainAction } {
  const recipientAssetIds = input.recipientAssetIds ?? [];
  const memo = input.memo ?? "";
  const shape = previewCreateOffer({
    sender: input.sender,
    recipient: input.recipient,
    senderAssetIds: input.senderAssetIds,
    recipientAssetIds,
    memo,
  });
  if (!shape.ok) return shape;

  return {
    ok: true,
    action: {
      account: "atomicassets",
      name: "createoffer",
      authorization: [{ actor: input.sender, permission: input.permission ?? "active" }],
      data: {
        sender: input.sender,
        recipient: input.recipient,
        sender_asset_ids: input.senderAssetIds,
        recipient_asset_ids: recipientAssetIds,
        memo,
      },
    },
  };
}

/** Listing after announcesale: one asset, recipient market, empty counterparty ids. */
export function buildMarketListingOffer(input: {
  seller: string;
  assetId: string;
  permission?: string;
}): { ok: false; reason: string } | { ok: true; action: ChainAction } {
  return buildCreateOffer({
    sender: input.seller,
    recipient: ATOMICMARKET,
    senderAssetIds: [input.assetId],
    recipientAssetIds: [],
    memo: "",
    permission: input.permission,
  });
}

/** announcesale without createoffer is not an active sale. */
export function announceNeedsOffer(): true {
  return true;
}
