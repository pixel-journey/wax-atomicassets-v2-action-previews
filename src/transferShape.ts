/**
 * Unsigned AtomicAssets transfer and burnasset action bodies.
 * Asset ids stay decimal strings. Number is refused so ids above
 * Number.MAX_SAFE_INTEGER are not rounded. Not broadcast.
 */

const NAME = /^(?!.*\.\.)(?!\.)(?!.*\.$)[a-z1-5.]{1,12}$/;
const UINT = /^[1-9][0-9]{0,19}$/;

export type Auth = { actor: string; permission: string };

export type ChainAction = {
  account: string;
  name: string;
  authorization: Auth[];
  data: Record<string, unknown>;
};

export function refusesNumberAssetId(id: unknown): boolean {
  return typeof id === "number";
}

export function buildTransferAction(input: {
  from: string;
  to: string;
  assetIds: readonly string[];
  memo?: string;
  permission?: string;
}): { ok: false; reason: string } | { ok: true; action: ChainAction } {
  if (!NAME.test(input.from) || !NAME.test(input.to)) {
    return { ok: false, reason: "from and to must be Antelope names" };
  }
  if (input.from === input.to) {
    return { ok: false, reason: "Can't transfer assets to yourself" };
  }
  if (input.assetIds.length === 0) {
    return { ok: false, reason: "asset_ids needs to contain at least one id" };
  }
  if (input.assetIds.some((id) => typeof id !== "string" || !UINT.test(id))) {
    return { ok: false, reason: "every asset id must be a decimal string, not a Number" };
  }
  const seen = new Set<string>();
  for (const id of input.assetIds) {
    if (seen.has(id)) return { ok: false, reason: "Can't transfer the same asset multiple times" };
    seen.add(id);
  }
  const memo = input.memo ?? "";
  if (memo.length > 256) {
    return { ok: false, reason: "A transfer memo can only be 256 characters max" };
  }
  // Multi-byte UTF-8 can still exceed the chain field; see px-memo-action-router.
  if (new TextEncoder().encode(memo).length > 256) {
    return { ok: false, reason: "memo exceeds 256 UTF-8 bytes" };
  }
  return {
    ok: true,
    action: {
      account: "atomicassets",
      name: "transfer",
      authorization: [{ actor: input.from, permission: input.permission ?? "active" }],
      data: {
        from: input.from,
        to: input.to,
        asset_ids: [...input.assetIds],
        memo,
      },
    },
  };
}

export function buildBurnAction(input: {
  owner: string;
  assetId: string;
  permission?: string;
}): { ok: false; reason: string } | { ok: true; action: ChainAction } {
  if (!NAME.test(input.owner)) return { ok: false, reason: "owner must be an Antelope name" };
  if (typeof input.assetId !== "string" || !UINT.test(input.assetId)) {
    return { ok: false, reason: "asset id must be a decimal string, not a Number" };
  }
  return {
    ok: true,
    action: {
      account: "atomicassets",
      name: "burnasset",
      authorization: [{ actor: input.owner, permission: input.permission ?? "active" }],
      data: {
        asset_owner: input.owner,
        asset_id: input.assetId,
      },
    },
  };
}

/**
 * transfer moves assets in one step. createoffer is a two-step trade.
 * Do not use createoffer when you only mean to send NFTs to a known account.
 */
export function prefersTransferOverOffer(knownRecipient: boolean, expectsCounterAssets: boolean): "transfer" | "createoffer" {
  if (expectsCounterAssets) return "createoffer";
  if (knownRecipient) return "transfer";
  return "createoffer";
}
