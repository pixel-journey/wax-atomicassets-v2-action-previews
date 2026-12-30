/**
 * Educational atomicassets transfer / burnasset wire shapes.
 * Does not broadcast. Pair with previewTransfer / previewBurn first.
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

/** Count UTF-8 bytes for memo (chain field). */
export function utf8ByteLength(s: string): number {
  if (typeof TextEncoder !== "undefined") {
    return new TextEncoder().encode(s).length;
  }
  let n = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    if (c <= 0x7f) n += 1;
    else if (c <= 0x7ff) n += 2;
    else if (c >= 0xd800 && c <= 0xdbff) {
      n += 4;
      i++;
    } else n += 3;
  }
  return n;
}

export function buildTransferAssetsAction(input: {
  from: string;
  to: string;
  assetIds: readonly string[];
  memo?: string;
  permission?: string;
}):
  | { ok: false; reason: string }
  | { ok: true; actions: ChainAction[]; executed: false } {
  if (!NAME.test(input.from) || !NAME.test(input.to)) {
    return { ok: false, reason: "from and to must be Antelope names" };
  }
  if (input.from === input.to) {
    return { ok: false, reason: "refuses self-transfer" };
  }
  if (input.assetIds.length === 0) {
    return { ok: false, reason: "asset_ids needs at least one id" };
  }
  const seen = new Set<string>();
  for (const id of input.assetIds) {
    if (!DEC.test(id)) {
      return { ok: false, reason: `asset_id ${id} must be a decimal string` };
    }
    if (seen.has(id)) {
      return { ok: false, reason: "duplicate asset_id in the same transfer" };
    }
    seen.add(id);
  }
  const memo = input.memo ?? "";
  if (utf8ByteLength(memo) > 256) {
    return { ok: false, reason: "memo must be ≤ 256 UTF-8 bytes" };
  }

  return {
    ok: true,
    executed: false,
    actions: [
      {
        account: "atomicassets",
        name: "transfer",
        authorization: [
          { actor: input.from, permission: input.permission ?? "active" },
        ],
        data: {
          from: input.from,
          to: input.to,
          asset_ids: [...input.assetIds],
          memo,
        },
      },
    ],
  };
}

export function buildBurnAssetAction(input: {
  assetOwner: string;
  assetId: string;
  permission?: string;
}):
  | { ok: false; reason: string }
  | { ok: true; actions: ChainAction[]; executed: false } {
  if (!NAME.test(input.assetOwner)) {
    return { ok: false, reason: "asset_owner must be an Antelope name" };
  }
  if (!DEC.test(input.assetId)) {
    return { ok: false, reason: "asset_id must be a decimal string" };
  }

  return {
    ok: true,
    executed: false,
    actions: [
      {
        account: "atomicassets",
        name: "burnasset",
        authorization: [
          {
            actor: input.assetOwner,
            permission: input.permission ?? "active",
          },
        ],
        data: {
          asset_owner: input.assetOwner,
          asset_id: input.assetId,
        },
      },
    ],
  };
}

/** Preview rules decide held/transferable/burnable; builders only shape the body. */
export function buildersDoNotReplaceHeldChecks(): true {
  return true;
}
