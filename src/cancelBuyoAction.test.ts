import { describe, expect, it } from "vitest";
import {
  buildCancelBuyoAction,
  cancelBuyoIsNotCancelOffer,
} from "./cancelBuyoAction";

describe("cancelBuyoAction", () => {
  it("builds cancelbuyo and refuses non-decimal ids", () => {
    const ok = buildCancelBuyoAction({
      buyer: "alice",
      buyofferId: "99",
    });
    expect(ok.ok).toBe(true);
    if (ok.ok) {
      expect(ok.action.name).toBe("cancelbuyo");
      expect(ok.action.data.buyoffer_id).toBe("99");
      expect(ok.executed).toBe(false);
    }

    expect(
      buildCancelBuyoAction({ buyer: "alice", buyofferId: "0x1" }).ok
    ).toBe(false);

    expect(cancelBuyoIsNotCancelOffer()).toBe(true);
  });
});
