import { describe, expect, it } from "vitest";
import {
  buildBurnAssetAction,
  buildTransferAssetsAction,
  buildersDoNotReplaceHeldChecks,
  utf8ByteLength,
} from "./assetMoveActions";

describe("assetMoveActions", () => {
  it("builds transfer and burn; refuses self and oversize memo", () => {
    const t = buildTransferAssetsAction({
      from: "alice",
      to: "bob",
      assetIds: ["1099511627776"],
      memo: "gift",
    });
    expect(t.ok).toBe(true);
    if (t.ok) {
      expect(t.actions[0].name).toBe("transfer");
      expect(t.executed).toBe(false);
    }

    expect(
      buildTransferAssetsAction({
        from: "alice",
        to: "alice",
        assetIds: ["1"],
      }).ok
    ).toBe(false);

    const over = "é".repeat(130);
    expect(utf8ByteLength(over)).toBe(260);
    expect(
      buildTransferAssetsAction({
        from: "alice",
        to: "bob",
        assetIds: ["1"],
        memo: over,
      }).ok
    ).toBe(false);

    const b = buildBurnAssetAction({
      assetOwner: "alice",
      assetId: "1099511627776",
    });
    expect(b.ok).toBe(true);
    if (b.ok) expect(b.actions[0].name).toBe("burnasset");

    expect(buildersDoNotReplaceHeldChecks()).toBe(true);
  });
});
