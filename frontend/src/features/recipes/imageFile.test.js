import { describe, expect, it } from "vitest";

import { getImageError, MAX_IMAGE_BYTES } from "./imageFile";

describe("getImageError", () => {
  it.each(["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"])("acepta %s", (type) => {
    expect(getImageError({ type, size: 1000 })).toBeNull();
  });

  it.each(["application/pdf", "image/svg+xml", ""])("rechaza el tipo '%s'", (type) => {
    expect(getImageError({ type, size: 1000 })).toMatch("debe ser JPG");
  });

  it("acepta justo 8 MB y rechaza un byte más", () => {
    expect(getImageError({ type: "image/png", size: MAX_IMAGE_BYTES })).toBeNull();
    expect(getImageError({ type: "image/png", size: MAX_IMAGE_BYTES + 1 })).toMatch("8 MB");
  });
});
