import { describe, expect, it } from "vitest";
import { arrangeDesktop, type AppTile } from "./app-layout";

const tile = (id: string, x?: number, y?: number): AppTile => ({ id, apps: [id], position: x === undefined || y === undefined ? undefined : { x, y } });

describe("desktop app arrangement", () => {
  it("lines up apps placed roughly side by side in the same row", () => {
    const spots = arrangeDesktop([tile("a", .70, .05), tile("b", .61, .11)], 1131, 533);
    expect(spots.a.top).toBe(spots.b.top);
    expect(Math.abs(spots.a.left - spots.b.left)).toBe(100);
  });

  it("lines up apps placed roughly one above the other in the same column", () => {
    const spots = arrangeDesktop([tile("a", .5, .1), tile("b", .52, .3)], 1131, 533);
    expect(spots.a.left).toBe(spots.b.left);
    expect(Math.abs(spots.a.top - spots.b.top)).toBe(96);
  });

  it("never puts two apps in the same place, even on a small window", () => {
    const tiles = [tile("a", .5, .5), tile("b", .5, .5), tile("c", .51, .52), tile("d"), tile("e")];
    const spots = Object.values(arrangeDesktop(tiles, 520, 420));
    expect(new Set(spots.map((spot) => `${spot.left}:${spot.top}`)).size).toBe(tiles.length);
  });

  it("keeps apps off the widgets and above the bottom edge", () => {
    const widgets = { left: 24, top: 20, right: 508, bottom: 341 };
    const spots = arrangeDesktop([tile("a", .1, .3), tile("b"), tile("c"), tile("d"), tile("e"), tile("f"), tile("g")], 1131, 533, widgets);
    for (const spot of Object.values(spots)) {
      expect(spot.top + 90).toBeLessThanOrEqual(533);
      const overWidgets = spot.left + 88 > widgets.left && spot.left < widgets.right && spot.top + 90 > widgets.top && spot.top < widgets.bottom;
      expect(overWidgets).toBe(false);
    }
  });
});
