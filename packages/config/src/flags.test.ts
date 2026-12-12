import { expect, it } from "vitest";
import { features, isFeatureEnabled, type Feature } from "./flags";
it("blocks every planned feature even when requested", () => {
  const requested = new Set(Object.keys(features) as Feature[]);
  for (const feature of requested)
    expect(isFeatureEnabled(feature, requested)).toBe(false);
});
