/**
 * Educational atomicmarket::cancelbuyo shape.
 * Does not broadcast. Does not read buyoffer rows.
 * Pair with createBuyoAction for the buy-offer lifecycle.
 */

export type Auth = { actor: string; permission: string };

export type ChainAction = {
  account: string;
  name: string;
  authorization: Auth[];
  data: Record<string, unknown>;
};

const NAME = /^(?!.*\.\.)(?!\.)(?!.*\.$)[a-z1-5.]{1,12}$/;
const DEC = /^\d+$/;

export function buildCancelBuyoAction(input: {
  /** Buyer who opened the buy offer */
  buyer: string;
  buyofferId: string;
  permission?: string;
}):
  | { ok: false; reason: string }
  | { ok: true; action: ChainAction; executed: false; notes: string[] } {
  if (!NAME.test(input.buyer)) {
    return { ok: false, reason: "buyer must be an Antelope name" };
  }
  if (!DEC.test(input.buyofferId)) {
    return { ok: false, reason: "buyoffer_id must be a decimal string" };
  }

  return {
    ok: true,
    executed: false,
    notes: [
      "Only the buy-offer buyer should authorize cancelbuyo.",
      "Host must confirm the buyoffer row still exists before packing.",
      "This is not cancelsale or canceloffer.",
    ],
    action: {
      account: "atomicmarket",
      name: "cancelbuyo",
      authorization: [
        { actor: input.buyer, permission: input.permission ?? "active" },
      ],
      data: {
        buyoffer_id: input.buyofferId,
      },
    },
  };
}

/** cancelbuyo is not canceloffer (AtomicAssets) or cancelsale. */
export function cancelBuyoIsNotCancelOffer(): true {
  return true;
}
