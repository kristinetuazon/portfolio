import { describe, expect, it } from "vitest";
import { placeStitches, shortDate, stampDate, tally } from "../NewYear";
import { BIG_GOALS, HABITS, WISHES } from "../../data/year2027";

describe("placeStitches", () => {
  it("puts each date in its own month", () => {
    const slots = placeStitches({ target: 12, done: ["2027-05-03", "2027-01-20"] });
    expect(slots[0]).toBe("2027-01-20");
    expect(slots[4]).toBe("2027-05-03");
    expect(slots.filter(Boolean)).toHaveLength(2);
  });

  it("moves along to the next free stitch when a period already has one", () => {
    const slots = placeStitches({ target: 4, done: ["2027-01-05", "2027-02-10"] });
    expect(slots.slice(0, 2)).toEqual(["2027-01-05", "2027-02-10"]);
  });

  it("never places more stitches than there are", () => {
    const done = Array.from({ length: 6 }, (_, i) => `2027-12-0${i + 1}`);
    const slots = placeStitches({ target: 4, done });
    expect(slots.filter(Boolean)).toHaveLength(4);
  });
});

describe("shortDate", () => {
  it("reads naturally in both languages", () => {
    expect(shortDate("2027-03-21", "en")).toBe("Mar 21");
    expect(shortDate("2027-03-21", "ja")).toBe("3月21日");
  });

  it("writes the retro date stamp", () => {
    expect(stampDate("2027-03-04", "en")).toBe("MAR 4 2027");
    expect(stampDate("2027-03-04", "ja")).toBe("2027. 3. 4");
  });
});

describe("the 2027 list", () => {
  it("has 27 things to do, each with its own id", () => {
    expect(WISHES).toHaveLength(27);
    expect(new Set(WISHES.map((w) => w.id)).size).toBe(27);
  });

  it("counts goals, things to do and habits", () => {
    expect(tally().total).toBe(BIG_GOALS.length + WISHES.length + HABITS.length);
  });

  it("every date is a real 2027 date", () => {
    const dates = [
      ...BIG_GOALS.flatMap((g) => [g.done, ...(g.parts ?? []).map((p) => p.done)]),
      ...WISHES.map((w) => w.done),
      ...HABITS.flatMap((h) => h.done),
    ].filter(Boolean) as string[];
    for (const d of dates) expect(d).toMatch(/^2027-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/);
  });

  it("no habit has more dates than stitches", () => {
    for (const h of HABITS) expect(h.done.length).toBeLessThanOrEqual(h.target);
  });
});
