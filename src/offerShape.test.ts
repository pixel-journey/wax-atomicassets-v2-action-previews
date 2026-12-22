import { describe, expect, it } from "vitest";
import {
  announceNeedsOffer,
  ATOMICMARKET,
  buildCreateOffer,
  buildMarketListingOffer,
} from "./offerShape";

describe("offer shape", () => {
  it("builds market listing offer and refuses self-offer", () => {
    const ok = buildMarketListingOffer({ seller: "alice", assetId: "1001" });
    expect(ok.ok).toBe(true);
    if (ok.ok) {
      expect(ok.action.name).toBe("createoffer");
      expect(ok.action.data.recipient).toBe(ATOMICMARKET);
    }

    expect(
      buildCreateOffer({
        sender: "alice",
        recipient: "alice",
        senderAssetIds: ["1001"],
      }).ok
    ).toBe(false);

    expect(announceNeedsOffer()).toBe(true);
  });
});
