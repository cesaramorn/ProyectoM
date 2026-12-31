import { describe, expect, it } from "vitest";

import { fitSize } from "./resizeImage";

describe("fitSize", () => {
  it.each([
    ["horizontal", [4000, 3000], [1600, 1200]],
    ["vertical", [3000, 4000], [1200, 1600]],
    ["cuadrada", [2000, 2000], [1600, 1600]],
    ["justo en el máximo", [1600, 900], [1600, 900]],
    ["pequeña, que no se amplía", [800, 600], [800, 600]],
    ["muy alargada, que conserva algún píxel", [10000, 1], [1600, 1]],
  ])("calcula el tamaño de una foto %s", (_, [w, h], [width, height]) => {
    expect(fitSize(w, h)).toEqual({ width, height });
  });
});
