import { describe, expect, it } from "vitest";
import {
  buildCreateBuyoAction,
  buyoIsNotTradeOffer,
} from "./createBuyoAction";

describe("createBuyoAction", () => {
  it("builds single-asset buy offer and refuses batches", () => {
    const ok = buildCreateBuyoAction({
      buyer: "alice",
      assetIds: ["1099511627776"],
      price: "10.00000000 WAX",
    });
    expect(ok.ok).toBe(true);
    if (ok.ok) {
      expect(ok.action.account).toBe("atomicmarket");
      expect(ok.action.name).toBe("createbuyo");
      expect(ok.executed).toBe(false);
    }

    expect(
      buildCreateBuyoAction({
        buyer: "alice",
        assetIds: ["1", "2"],
        price: "1.00000000 WAX",
      }).ok
    ).toBe(false);

    expect(buyoIsNotTradeOffer()).toBe(true);
  });
});
