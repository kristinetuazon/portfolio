import { describe, expect, it } from "vitest";
import { monthlyOf, placeStitches, progressOf, shortDate, stampDate, tally } from "../NewYear";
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
      ...BIG_GOALS.flatMap((g) => (g.parts ?? []).map((p) => p.done)),
      ...WISHES.map((w) => w.done),
      ...HABITS.flatMap((h) => h.done),
    ].filter(Boolean) as string[];
    for (const d of dates) expect(d).toMatch(/^2027-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/);
  });

  it("big goals have their targets, with at most 12 months of numbers", () => {
    const targets = Object.fromEntries(BIG_GOALS.map((g) => [g.id, g.target]));
    expect(targets).toEqual({ prayer: 300, research: 36, listen: 24, write: 200 });
    for (const g of BIG_GOALS) {
      expect((g.monthly ?? []).length).toBeLessThanOrEqual(12);
      for (const p of g.parts ?? []) expect(p.monthly.length).toBeLessThanOrEqual(12);
    }
  });

  it("no habit has more dates than stitches", () => {
    for (const h of HABITS) expect(h.done.length).toBeLessThanOrEqual(h.target);
  });
});

describe("goal progress", () => {
  const goal = { id: "x", title: { en: "", ja: "" }, unit: { en: "", ja: "" }, target: 100 };

  it("grows from seed to sprout to bud, and blooms at the target", () => {
    expect(progressOf({ ...goal, monthly: [10, 10] }).stage).toBe(0);
    expect(progressOf({ ...goal, monthly: [20, 10] }).stage).toBe(1);
    expect(progressOf({ ...goal, monthly: [30, 30] }).stage).toBe(2);
    expect(progressOf({ ...goal, monthly: [60, 40] }).stage).toBe(3);
  });

  it("adds research topics together by month, and blooms only with every write-up", () => {
    const research = {
      ...goal,
      target: 36,
      parts: [
        { id: "a", target: 12, monthly: [2, 1], done: "2027-02-01" },
        { id: "b", target: 12, monthly: [1] },
        { id: "c", target: 12, monthly: [0, 3] },
      ],
    };
    expect(monthlyOf(research).slice(0, 2)).toEqual([3, 4]);
    const p = progressOf(research);
    expect(p.count).toBe(7);
    expect(p.writeUps).toBe(1);
    expect(p.parts[0]!.stage).toBe(3);
    expect(p.stage).toBe(0);
  });
});
