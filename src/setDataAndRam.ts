/**
 * Unsigned atomicassets::setassetdata and setrampayer bodies.
 * Does not serialize attribute values. Does not measure RAM refund.
 * Does not broadcast.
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

function fail(reason: string): { ok: false; reason: string } {
  return { ok: false, reason };
}

/**
 * Mutable data update. authorized_editor is author or authorized account;
 * asset_owner is the current holder. This lab does not prove membership.
 */
export function buildSetAssetDataAction(input: {
  authorizedEditor: string;
  assetOwner: string;
  assetId: string;
  /** Already serialized off-chain */
  newMutableData?: readonly unknown[];
  permission?: string;
}): { ok: false; reason: string } | { ok: true; action: ChainAction; executed: false } {
  if (!NAME.test(input.authorizedEditor) || !NAME.test(input.assetOwner)) {
    return fail("editor and asset_owner must be Antelope names");
  }
  if (typeof input.assetId !== "string" || !UINT.test(input.assetId)) {
    return fail("asset id must be a decimal string, not a Number");
  }
  return {
    ok: true,
    executed: false,
    action: {
      account: "atomicassets",
      name: "setassetdata",
      authorization: [
        { actor: input.authorizedEditor, permission: input.permission ?? "active" },
      ],
      data: {
        authorized_editor: input.authorizedEditor,
        asset_owner: input.assetOwner,
        asset_id: input.assetId,
        new_mutable_data: input.newMutableData ?? [],
      },
    },
  };
}

/**
 * Move RAM payer. Host must already satisfy setRamPayer ownership rules
 * in ramPayer.ts before packing.
 */
export function buildSetRamPayerAction(input: {
  assetOwner: string;
  assetId: string;
  newPayer: string;
  permission?: string;
}): { ok: false; reason: string } | { ok: true; action: ChainAction; executed: false } {
  if (!NAME.test(input.assetOwner) || !NAME.test(input.newPayer)) {
    return fail("asset_owner and new_payer must be Antelope names");
  }
  if (typeof input.assetId !== "string" || !UINT.test(input.assetId)) {
    return fail("asset id must be a decimal string, not a Number");
  }
  if (input.assetOwner === input.newPayer) {
    // Valid when owner becomes payer; still ok on chain if not already payer
  }
  return {
    ok: true,
    executed: false,
    action: {
      account: "atomicassets",
      name: "setrampayer",
      authorization: [
        { actor: input.assetOwner, permission: input.permission ?? "active" },
      ],
      data: {
        asset_owner: input.assetOwner,
        asset_id: input.assetId,
        new_ram_payer: input.newPayer,
      },
    },
  };
}

/** setassetdata does not change ownership or transfer flags. */
export function setDataIsNotTransfer(): true {
  return true;
}
