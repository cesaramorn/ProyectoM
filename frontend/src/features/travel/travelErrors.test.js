import { describe, expect, it } from "vitest";

import { getTravelErrorMessage, TRAVEL_NOT_FOUND } from "./travelErrors";

describe("getTravelErrorMessage", () => {
  it.each([
    [TRAVEL_NOT_FOUND, "ya no existe"],
    ["42501", "no tiene permisos"],
  ])("traduce el código «%s»", (code, text) => {
    expect(getTravelErrorMessage({ code, message: "english" })).toContain(text);
  });
});
