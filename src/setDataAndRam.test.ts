import { describe, expect, it } from "vitest";
import {
  buildSetAssetDataAction,
  buildSetRamPayerAction,
  setDataIsNotTransfer,
} from "./setDataAndRam";

describe("setDataAndRam", () => {
  it("builds setassetdata and setrampayer; refuses Number ids", () => {
    const data = buildSetAssetDataAction({
      authorizedEditor: "author",
      assetOwner: "alice",
      assetId: "1099511627776",
      newMutableData: [],
    });
    expect(data.ok).toBe(true);
    if (data.ok) {
      expect(data.executed).toBe(false);
      expect(data.action.name).toBe("setassetdata");
    }

    const ram = buildSetRamPayerAction({
      assetOwner: "alice",
      assetId: "1099511627776",
      newPayer: "alice",
    });
    expect(ram.ok).toBe(true);
    if (ram.ok) expect(ram.action.name).toBe("setrampayer");

    expect(
      buildSetAssetDataAction({
        authorizedEditor: "author",
        assetOwner: "alice",
        assetId: 123 as unknown as string,
      }).ok
    ).toBe(false);

    expect(setDataIsNotTransfer()).toBe(true);
  });
});
