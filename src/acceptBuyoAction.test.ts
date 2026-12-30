import { describe, expect, it } from "vitest";
import {
  acceptIsSellerSide,
  buildAcceptBuyoAction,
} from "./acceptBuyoAction";

describe("acceptBuyoAction", () => {
  it("builds acceptbuyo for the seller", () => {
    const ok = buildAcceptBuyoAction({
      seller: "bob",
      buyofferId: "99",
      takerMarketplace: "",
    });
    expect(ok.ok).toBe(true);
    if (ok.ok) {
      expect(ok.action.name).toBe("acceptbuyo");
      expect(ok.action.authorization[0].actor).toBe("bob");
      expect(ok.executed).toBe(false);
    }

    expect(
      buildAcceptBuyoAction({ seller: "bob", buyofferId: "x" }).ok
    ).toBe(false);

    expect(acceptIsSellerSide()).toBe(true);
  });
});
