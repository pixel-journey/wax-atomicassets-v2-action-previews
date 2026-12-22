import { describe, expect, it } from "vitest";
import {
  buildBurnAction,
  buildTransferAction,
  prefersTransferOverOffer,
  refusesNumberAssetId,
} from "./transferShape";

describe("transfer and burn shapes", () => {
  it("builds unsigned actions and refuses Number ids", () => {
    expect(refusesNumberAssetId(1099511627777)).toBe(true);
    expect(refusesNumberAssetId("1099511627777")).toBe(false);

    const ok = buildTransferAction({
      from: "alice",
      to: "bob",
      assetIds: ["1099511627777"],
      memo: "gift",
    });
    expect(ok.ok).toBe(true);
    if (ok.ok) {
      expect(ok.action.name).toBe("transfer");
      expect(ok.action.data.asset_ids).toEqual(["1099511627777"]);
    }

    expect(buildTransferAction({ from: "alice", to: "alice", assetIds: ["1"] }).ok).toBe(false);
    expect(buildTransferAction({ from: "alice", to: "bob", assetIds: [] }).ok).toBe(false);
    expect(
      buildTransferAction({
        from: "alice",
        to: "bob",
        assetIds: ["1", "1"],
      }).ok
    ).toBe(false);

    const burn = buildBurnAction({ owner: "alice", assetId: "42" });
    expect(burn.ok).toBe(true);
    if (burn.ok) expect(burn.action.name).toBe("burnasset");

    expect(prefersTransferOverOffer(true, false)).toBe("transfer");
    expect(prefersTransferOverOffer(true, true)).toBe("createoffer");
  });
});
