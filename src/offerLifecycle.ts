/**
 * Unsigned AtomicAssets offer lifecycle actions.
 * Auth rules match previewCancelOffer / previewAcceptOffer / previewDeclineOffer.
 * Does not re-check ownership tables on accept — the chain will.
 * Does not broadcast.
 */

import {
  previewAcceptOffer,
  previewCancelOffer,
  previewDeclineOffer,
  type OfferRow,
} from "./offers";

export type Auth = { actor: string; permission: string };

export type ChainAction = {
  account: string;
  name: string;
  authorization: Auth[];
  data: Record<string, unknown>;
};

export type LifecycleResult =
  | { ok: false; reason: string }
  | { ok: true; action: ChainAction; executed: false };

export function buildCancelOffer(input: {
  offers: readonly OfferRow[];
  offerId: string;
  sender: string;
  permission?: string;
}): LifecycleResult {
  const preview = previewCancelOffer(input.offers, input.offerId, input.sender);
  if (!preview.ok) return preview;
  return {
    ok: true,
    executed: false,
    action: {
      account: "atomicassets",
      name: "canceloffer",
      authorization: [{ actor: input.sender, permission: input.permission ?? "active" }],
      data: {
        offer_id: input.offerId,
      },
    },
  };
}

export function buildAcceptOffer(input: {
  offers: readonly OfferRow[];
  offerId: string;
  recipient: string;
  permission?: string;
}): LifecycleResult {
  const preview = previewAcceptOffer(input.offers, input.offerId, input.recipient);
  if (!preview.ok) return preview;
  return {
    ok: true,
    executed: false,
    action: {
      account: "atomicassets",
      name: "acceptoffer",
      authorization: [{ actor: input.recipient, permission: input.permission ?? "active" }],
      data: {
        offer_id: input.offerId,
      },
    },
  };
}

export function buildDeclineOffer(input: {
  offers: readonly OfferRow[];
  offerId: string;
  recipient: string;
  permission?: string;
}): LifecycleResult {
  const preview = previewDeclineOffer(input.offers, input.offerId, input.recipient);
  if (!preview.ok) return preview;
  return {
    ok: true,
    executed: false,
    action: {
      account: "atomicassets",
      name: "declineoffer",
      authorization: [{ actor: input.recipient, permission: input.permission ?? "active" }],
      data: {
        offer_id: input.offerId,
      },
    },
  };
}

/** offer_id stays a decimal string — never Number. */
export function offerIdStaysString(): true {
  return true;
}
