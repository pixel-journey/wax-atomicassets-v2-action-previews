/**
 * Educational atomicmarket::createbuyo shape.
 * Contrasts with atomicassets::createoffer (trade offer).
 * Does not broadcast. Does not read listings or balances.
 *
 * previewCreateBuyo already refuses multi-asset batches — this builder mirrors that.
 */

import { previewCreateBuyo } from "./offers";

export type Auth = { actor: string; permission: string };

export type ChainAction = {
  account: string;
  name: string;
  authorization: Auth[];
  data: Record<string, unknown>;
};

const NAME = /^(?!.*\.\.)(?!\.)(?!.*\.$)[a-z1-5.]{1,12}$/;
const DEC = /^\d+$/;
const QTY = /^[0-9]+\.[0-9]{8} [A-Z]{1,7}$/;

export function buildCreateBuyoAction(input: {
  buyer: string;
  assetIds: readonly string[];
  /** Buyer price they are willing to pay */
  price: string;
  settlementSymbol?: string;
  makerMarketplace?: string;
  permission?: string;
}):
  | { ok: false; reason: string }
  | { ok: true; action: ChainAction; executed: false } {
  if (!NAME.test(input.buyer)) {
    return { ok: false, reason: "buyer must be an Antelope name" };
  }
  const preview = previewCreateBuyo(input.assetIds);
  if (!preview.ok) return preview;
  if (!DEC.test(preview.assetId)) {
    return { ok: false, reason: "asset_id must be a decimal string" };
  }
  if (!QTY.test(input.price) || input.price.startsWith("0.00000000")) {
    return { ok: false, reason: "price must be a positive 8-decimal symbol string" };
  }
  const settlement = input.settlementSymbol ?? "8,WAX";
  const maker = input.makerMarketplace ?? "";
  if (maker !== "" && !NAME.test(maker)) {
    return { ok: false, reason: "maker_marketplace must be empty or an Antelope name" };
  }

  return {
    ok: true,
    executed: false,
    action: {
      account: "atomicmarket",
      name: "createbuyo",
      authorization: [
        { actor: input.buyer, permission: input.permission ?? "active" },
      ],
      data: {
        buyer: input.buyer,
        asset_ids: [preview.assetId],
        price: input.price,
        settlement_symbol: settlement,
        maker_marketplace: maker,
      },
    },
  };
}

/** createbuyo is not createoffer; one asset only. */
export function buyoIsNotTradeOffer(): true {
  return true;
}
