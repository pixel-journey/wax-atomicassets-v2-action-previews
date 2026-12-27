import { describe, expect, it } from "vitest";
import {
  buildAcceptOffer,
  buildCancelOffer,
  buildDeclineOffer,
  offerIdStaysString,
} from "./offerLifecycle";

const offers = [
  { id: "42", sender: "alice", recipient: "bob" },
  { id: "9007199254740993", sender: "carol", recipient: "dave" },
];

describe("offer lifecycle actions", () => {
  it("builds cancel/accept/decline and refuses wrong actor", () => {
    const cancel = buildCancelOffer({
      offers,
      offerId: "42",
      sender: "alice",
    });
    expect(cancel.ok).toBe(true);
    if (cancel.ok) {
      expect(cancel.executed).toBe(false);
      expect(cancel.action.name).toBe("canceloffer");
      expect(cancel.action.data.offer_id).toBe("42");
    }
    expect(buildCancelOffer({ offers, offerId: "42", sender: "bob" }).ok).toBe(false);

    const accept = buildAcceptOffer({
      offers,
      offerId: "42",
      recipient: "bob",
    });
    expect(accept.ok).toBe(true);
    if (accept.ok) expect(accept.action.name).toBe("acceptoffer");
    expect(buildAcceptOffer({ offers, offerId: "42", recipient: "alice" }).ok).toBe(false);

    const decline = buildDeclineOffer({
      offers,
      offerId: "9007199254740993",
      recipient: "dave",
    });
    expect(decline.ok).toBe(true);
    if (decline.ok) {
      expect(decline.action.name).toBe("declineoffer");
      expect(decline.action.data.offer_id).toBe("9007199254740993");
    }

    expect(buildAcceptOffer({ offers, offerId: "999", recipient: "bob" }).ok).toBe(false);
    expect(offerIdStaysString()).toBe(true);
  });
});
