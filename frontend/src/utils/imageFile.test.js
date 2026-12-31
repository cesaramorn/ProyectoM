import { describe, expect, it } from "vitest";

import { getImageError } from "./imageFile";

describe("getImageError", () => {
  it.each(["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"])("acepta %s", (type) => {
    expect(getImageError({ type, size: 1000 })).toBeNull();
  });

  it.each(["application/pdf", "image/svg+xml", ""])("rechaza el tipo '%s'", (type) => {
    expect(getImageError({ type, size: 1000 })).toMatch("debe ser JPG");
  });

  it.each([[undefined, 8], [30, 30]])("con el máximo %s, acepta justo %i MB y ni un byte más", (maxMb, mb) => {
    const size = mb * 1024 * 1024;

    expect(getImageError({ type: "image/png", size }, maxMb)).toBeNull();
    expect(getImageError({ type: "image/png", size: size + 1 }, maxMb)).toMatch(`${mb} MB`);
  });
});
