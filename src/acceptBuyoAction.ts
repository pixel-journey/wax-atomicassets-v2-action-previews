/**
 * Educational atomicmarket::acceptbuyo shape.
 * Seller accepts a buyer's buy offer. Does not broadcast.
 * Does not read buyoffer rows or asset ownership — host must.
 *
 * Lifecycle: createbuyo (buyer) → acceptbuyo (seller) | cancelbuyo (buyer).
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

export function buildAcceptBuyoAction(input: {
  /** Asset owner accepting the buy offer */
  seller: string;
  buyofferId: string;
  /** Optional taker marketplace name */
  takerMarketplace?: string;
  permission?: string;
}):
  | { ok: false; reason: string }
  | { ok: true; action: ChainAction; executed: false; notes: string[] } {
  if (!NAME.test(input.seller)) {
    return { ok: false, reason: "seller must be an Antelope name" };
  }
  if (!DEC.test(input.buyofferId)) {
    return { ok: false, reason: "buyoffer_id must be a decimal string" };
  }
  const taker = input.takerMarketplace ?? "";
  if (taker !== "" && !NAME.test(taker)) {
    return { ok: false, reason: "taker_marketplace must be empty or an Antelope name" };
  }

  return {
    ok: true,
    executed: false,
    notes: [
      "Seller must own the asset referenced by the buy offer.",
      "Buyer must still have sufficient AtomicMarket balance for the offer price.",
      "Host should re-read the buyoffer row immediately before packing.",
    ],
    action: {
      account: "atomicmarket",
      name: "acceptbuyo",
      authorization: [
        { actor: input.seller, permission: input.permission ?? "active" },
      ],
      data: {
        buyoffer_id: input.buyofferId,
        taker_marketplace: taker,
      },
    },
  };
}

/** acceptbuyo is seller-side; createbuyo is buyer-side. */
export function acceptIsSellerSide(): true {
  return true;
}
