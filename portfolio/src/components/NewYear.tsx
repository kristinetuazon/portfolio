import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLocale, useT, type Locale } from "../i18n";
import { gsap, reducedMotion, useGSAP } from "../lib/gsap";
import {
  BIG_GOALS,
  HABITS,
  KAKIZOME,
  VERSES,
  WISHES,
  YEAR,
  type BigGoal,
  type Habit,
  type Wish,
} from "../data/year2027";

const noop = () => () => {};

/** "2027-03-04" → "Mar 4" / "3月4日" */
export function shortDate(iso: string, locale: Locale) {
  const [, m, d] = iso.split("-").map(Number);
  if (!m || !d) return iso;
  return locale === "ja"
    ? `${m}月${d}日`
    : `${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1]} ${d}`;
}

/** Adds `is-seen` once the element scrolls into view, so its animation starts there. */
function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

// --- Kakizome -----------------------------------------------------------------

// 喜, stroke by stroke. Stroke data from KanjiVG, © Ulrich Apel, CC BY-SA 3.0.
const JOY_STROKES = [
  "M29.62,20.91c2.76,0.46,5.77,0.27,8.38-0.01c9.75-1.02,23.42-2.51,33.88-3.14c2.65-0.16,5.38-0.46,8.01-0.01",
  "M52.51,8.01c0.99,0.99,1.54,2.12,1.54,3.65c0,3.09-0.16,12.47-0.16,17.93",
  "M36.68,31.93c2.19,0.32,4.12,0.35,5.95,0.08c7.74-1.13,14.84-1.9,24.88-2.57c1.95-0.13,3.96-0.38,5.91-0.09",
  "M34.74,40.09c0.9,0.52,1.44,1.56,1.61,2.62c0.93,2.59,1.77,6.43,2.46,9.91c0.2,0.99,0.38,1.95,0.56,2.85",
  "M37.18,41.25c8.38-0.98,23.27-2.39,30.19-3.01c4.13-0.37,5.25,1.38,4.44,3.78c-0.91,2.68-1.44,4.35-3.43,8.55",
  "M40.01,53.7c4.92-0.36,18.18-1.75,26.62-2.42c1.54-0.12,2.92-0.22,4.06-0.29",
  "M33.5,58.38c2.49,1.7,6.44,7,7.06,9.64",
  "M71.28,55.14c0.02,0.3,0.04,0.76-0.04,1.19c-0.4,2.11-2.89,6.34-5.74,9.64",
  "M13.25,72.2c4,0.55,7.19,0.46,10.39,0.18c14.15-1.28,46.46-4.26,63.22-5.2c2.95-0.16,6.24-0.26,9.15,0.36",
  "M34.28,80.43c0.83,0.83,1.23,2.08,1.44,3.17c0.88,4.58,1.64,9.42,2.38,14.28c0.13,0.86,0.26,1.72,0.39,2.58",
  "M36.64,81.84c10.2-1.19,25.31-3.19,32.33-3.88c3.26-0.32,5.33,0.87,4.23,4.44c-1.07,3.48-1.89,6.74-4.06,11.84",
  "M39.2,97.9c5.82-0.43,19.21-1.72,28.43-2.39c1.54-0.11,2.97-0.21,4.21-0.28",
];

export const Kakizome = () => {
  const t = useT();
  const locale = useLocale();
  // Bumping the key restarts the CSS animation.
  const [round, setRound] = useState(0);
  return (
    <figure className="kakizome">
      <button
        type="button"
        className="kakizome-sheet"
        onClick={() => setRound((r) => r + 1)}
        aria-label={`${t.year.kakizomeLabel}: ${KAKIZOME.kanji} (${KAKIZOME.word[locale]})`}
      >
        <svg key={round} viewBox="0 0 109 109" className="kakizome-ink" aria-hidden="true">
          {JOY_STROKES.map((d, i) => (
            <path
              key={i}
              d={d}
              pathLength={1}
              className="kakizome-stroke"
              style={{ animationDelay: `${0.3 + i * 0.28}s` }}
            />
          ))}
        </svg>
        <span className="kakizome-hanko" aria-hidden="true">
          {YEAR}
        </span>
      </button>
      <figcaption className="kakizome-caption">
        <span className="kakizome-word">{KAKIZOME.word[locale]}</span>
        <span className="kakizome-note">{t.year.kakizomeNote}</span>
      </figcaption>
    </figure>
  );
};

/** The verses of the year, under the kakizome. */
export const Verses = () => {
  const t = useT();
  const locale = useLocale();
  return (
    <section className="verses" aria-label={t.year.versesLabel}>
      {VERSES.map((v, i) => (
        <blockquote
          key={v.ref.en}
          className="verse"
          style={{ animationDelay: `${4.2 + i * 0.35}s` }}
        >
          <p className="verse-text">{v.text[locale]}</p>
          <cite className="verse-ref">{v.ref[locale]}</cite>
        </blockquote>
      ))}
    </section>
  );
};

// --- Garden -------------------------------------------------------------------

type Flower = { petals: string; middle: string; count: number };
/** A flower for each goal; the research pot has three stems, one per topic. */
const FLOWERS: Record<string, Flower[]> = {
  prayer: [{ petals: "#fbf6ea", middle: "#e3b24f", count: 6 }],
  research: [
    { petals: "#7aa2d6", middle: "#fbf6ea", count: 5 },
    { petals: "#b79ad8", middle: "#fbf6ea", count: 5 },
    { petals: "#f2c14e", middle: "#c2711f", count: 5 },
  ],
  listen: [{ petals: "#f2a7b8", middle: "#e3b24f", count: 8 }],
  write: [{ petals: "#f2c14e", middle: "#7a4a24", count: 12 }],
};
const DEFAULT_FLOWER: Flower[] = [{ petals: "#dd8e58", middle: "#fbf6ea", count: 6 }];

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

/** A goal's monthly totals; for research, the topics added together. */
export function monthlyOf(goal: BigGoal): number[] {
  if (!goal.parts) return goal.monthly ?? [];
  return Array.from({ length: 12 }, (_, m) => sum(goal.parts!.map((p) => p.monthly[m] ?? 0)));
}

/** 0 seed (under 25%), 1 sprout, 2 bud (50% and up), 3 bloom. */
const stageFor = (count: number, target: number, bloomed: boolean) => {
  if (bloomed) return 3;
  const pct = target ? count / target : 0;
  return pct >= 0.5 ? 2 : pct >= 0.25 ? 1 : 0;
};

/**
 * How far along a goal is. A plain goal blooms when it reaches its target; the
 * research pot blooms once every topic has its write-up.
 */
export function progressOf(goal: BigGoal) {
  const count = sum(monthlyOf(goal));
  const parts = (goal.parts ?? []).map((p) => {
    const n = sum(p.monthly);
    return { count: n, stage: stageFor(n, p.target, Boolean(p.done)) };
  });
  const bloomed = goal.parts
    ? goal.parts.every((p) => p.done)
    : count >= goal.target && goal.target > 0;
  const writeUps = (goal.parts ?? []).filter((p) => p.done).length;
  return {
    count,
    target: goal.target,
    stage: stageFor(count, goal.target, bloomed),
    parts,
    writeUps,
  };
}

/**
 * Twelve thin bars, one per month, with a dashed line at the monthly pace the
 * target needs. The same numbers are in a table for screen readers.
 */
const MonthBars = ({ goal }: { goal: BigGoal }) => {
  const t = useT();
  const locale = useLocale();
  const months = monthlyOf(goal);
  const pace = goal.target / 12;
  // Scale so the pace line sits a little under halfway, unless a month beats it.
  const top = Math.max(pace * 2.2, ...months, 1);
  const H = 44;
  const W = 12 * 10;
  const y = (v: number) => H - (v / top) * H;
  return (
    <figure className={`plant-bars bars-${goal.id}`}>
      <svg viewBox={`0 0 ${W} ${H + 12}`} aria-hidden="true">
        <line className="plant-bars-base" x1="0" x2={W} y1={H} y2={H} />
        {t.year.monthInitials.map((label, m) => {
          const v = months[m] ?? 0;
          const h = H - y(v);
          return (
            <g key={m}>
              <title>{t.year.monthValue(t.year.months[m]!, v, goal.unit[locale])}</title>
              {/* a wider invisible target, so the tooltip is easy to hit */}
              <rect className="plant-bars-hit" x={m * 10} y="0" width="10" height={H + 12} />
              {v > 0 && (
                <path
                  className="plant-bars-bar"
                  d={`M${m * 10 + 2},${H} v${-(h - 2)} q0,-2 2,-2 h2 q2,0 2,2 v${h - 2} z`}
                />
              )}
              <text className="plant-bars-month" x={m * 10 + 5} y={H + 10}>
                {label}
              </text>
            </g>
          );
        })}
        <line className="plant-bars-pace" x1="0" x2={W} y1={y(pace)} y2={y(pace)} />
      </svg>
      <figcaption className="sr-only">
        <table>
          <caption>{t.year.barsCaption(goal.title[locale])}</caption>
          <tbody>
            {t.year.months.map((label, m) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{months[m] ?? 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </figcaption>
    </figure>
  );
};

/** One stem from the soil at (x, 96), leaning by `lean` degrees, grown to `stage`. */
const Stem = ({
  x,
  lean,
  stage,
  flower,
  small,
}: {
  x: number;
  lean: number;
  stage: number;
  flower: Flower;
  small?: boolean;
}) => {
  if (stage === 0) {
    // A seed just pressed into the soil, with a marker stick saying what's planted.
    return (
      <g className="plant-stem">
        <ellipse cx={x} cy={90.5} rx={2.8} ry={2} className="plant-seed" />
        {!small && (
          <g className="plant-marker">
            <path d="M66 92V70" />
            <rect x="60" y="62" width="12" height="9" rx="1.5" />
            <circle cx="66" cy="66.5" r="2.4" fill={flower.petals} />
          </g>
        )}
      </g>
    );
  }
  const top = stage === 1 ? 80 : small ? 44 : 38;
  const head = small ? 0.75 : 1;
  return (
    <g
      className="plant-stem"
      transform={`rotate(${lean} ${x} 96)`}
      style={{ transformOrigin: `${x}px 96px` }}
    >
      <path
        d={`M${x} 96C${x - 2} ${(96 + top) / 2} ${x + 2} ${top + 8} ${x} ${top}`}
        className="plant-line"
      />
      {/* leaves */}
      <path
        d={`M${x} ${stage === 1 ? 84 : 78}c-9-1-13-7-13-11c7 0 12 4 13 11Z`}
        className="plant-leaf"
      />
      <path
        d={`M${x} ${stage === 1 ? 82 : 70}c9-2 12-8 12-12c-7 1-11 5-12 12Z`}
        className="plant-leaf"
      />
      {stage === 2 && (
        <g transform={`translate(${x} ${top}) scale(${head})`}>
          <path d="M0 2c-5-3-5-12 0-16c5 4 5 13 0 16Z" fill={flower.petals} className="plant-bud" />
          <path
            d="M0 3c-4-1-6-5-6-7c3 0 5 2 6 7Zm0 0c4-1 6-5 6-7c-3 0-5 2-6 7Z"
            className="plant-leaf"
          />
        </g>
      )}
      {stage === 3 && (
        <g transform={`translate(${x} ${top}) scale(${head})`} className="plant-flower">
          {Array.from({ length: flower.count }, (_, i) => (
            <ellipse
              key={i}
              cx={0}
              cy={-8}
              rx={flower.count > 8 ? 2.6 : 4.2}
              ry={8}
              transform={`rotate(${(360 / flower.count) * i})`}
              fill={flower.petals}
              className="plant-petal"
            />
          ))}
          <circle r={flower.count > 8 ? 5.5 : 3.8} fill={flower.middle} />
        </g>
      )}
    </g>
  );
};

const PlantSvg = ({ goal }: { goal: BigGoal }) => {
  const flowers = FLOWERS[goal.id] ?? DEFAULT_FLOWER;
  const progress = progressOf(goal);
  const stems = goal.parts
    ? goal.parts.map((_, i) => ({
        x: 38 + i * 12,
        lean: (i - 1) * 7,
        stage: progress.parts[i]!.stage,
        flower: flowers[i % flowers.length]!,
        small: true,
      }))
    : [{ x: 50, lean: 0, stage: progress.stage, flower: flowers[0]!, small: false }];
  return (
    <svg viewBox="0 16 100 114" className="plant-svg" aria-hidden="true">
      <g className="plant-stems">
        {stems.map((st, i) => (
          <Stem key={i} {...st} />
        ))}
      </g>
      {/* pot */}
      <path d="M26 96h48l-6 30H32Z" className="plant-pot" />
      <rect x="23" y="92" width="54" height="8" rx="2" className="plant-rim" />
      <ellipse cx="50" cy="93" rx="23" ry="2.6" className="plant-soil" />
    </svg>
  );
};

const Plant = ({ goal }: { goal: BigGoal }) => {
  const t = useT();
  const locale = useLocale();
  const root = useRef<HTMLLIElement>(null);
  const progress = progressOf(goal);
  const stage = progress.stage;

  const { contextSafe } = useGSAP(
    () => {
      if (reducedMotion()) return;
      // Plants grow up out of the soil the first time you scroll to them.
      gsap.from(".plant-stem", {
        scaleY: 0,
        duration: 1.1,
        ease: "back.out(1.4)",
        stagger: 0.15,
        scrollTrigger: { trigger: root.current, start: "top 85%" },
      });
    },
    { scope: root },
  );

  /** Watering: a few drops fall into the pot, and the plant sways. */
  const water = contextSafe((e: React.MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion()) return;
    const sky = e.currentTarget.querySelector(".plant-rain");
    if (!sky) return;
    for (let i = 0; i < 6; i++) {
      const drop = document.createElement("span");
      drop.className = "plant-drop";
      sky.appendChild(drop);
      gsap.fromTo(
        drop,
        { x: gsap.utils.random(-28, 28), y: -10, opacity: 0 },
        {
          y: gsap.utils.random(70, 95),
          opacity: 1,
          duration: gsap.utils.random(0.45, 0.65),
          ease: "power2.in",
          delay: i * 0.07,
          onComplete: () => drop.remove(),
        },
      );
    }
    gsap
      .timeline({ delay: 0.4 })
      .to(".plant-stems", { rotation: 6, svgOrigin: "50 96", duration: 0.2, ease: "power2.out" })
      .to(".plant-stems", {
        rotation: 0,
        svgOrigin: "50 96",
        duration: 1.4,
        ease: "elastic.out(1.1, 0.3)",
      });
  });

  return (
    <li ref={root} className={stage === 3 ? "plant is-bloom" : "plant"}>
      <button
        type="button"
        className="plant-btn"
        aria-label={t.year.water(goal.title[locale])}
        onClick={water}
      >
        <span className="plant-rain" aria-hidden="true" />
        <PlantSvg goal={goal} />
      </button>
      <h3 className="plant-title">{goal.title[locale]}</h3>
      <p className="plant-count">
        <strong>{progress.count}</strong> / {goal.target}
        <span className="plant-unit">{goal.unit[locale]}</span>
      </p>
      {goal.parts && (
        <p className="plant-writeups">{t.year.writeUps(progress.writeUps, goal.parts.length)}</p>
      )}
      <MonthBars goal={goal} />
      <p className="plant-state">{t.year.stages[stage]}</p>
    </li>
  );
};

export const Garden = () => (
  <ul className="garden">
    {BIG_GOALS.map((g) => (
      <Plant key={g.id} goal={g} />
    ))}
  </ul>
);

// --- Cross-stitch sampler -----------------------------------------------------

const THREADS = ["#c8352e", "#d98a3a", "#6f9a62", "#4f7cae", "#8a5a9e", "#c25b7a", "#3f8a86"];

// 48 columns: 12 months × 4, so 12, 6, 4 and 16 stitches all line up with the months.
const COLS = 48;

/**
 * Puts each date in the stitch for its part of the year (March's letter in
 * March), moving along to the next free stitch when a period already has one.
 */
export function placeStitches(habit: Pick<Habit, "target" | "done">) {
  const slots: (string | undefined)[] = Array.from({ length: habit.target });
  const free = (from: number) => {
    for (let k = from; k < habit.target; k++) if (!slots[k]) return k;
    for (let k = from - 1; k >= 0; k--) if (!slots[k]) return k;
    return -1;
  };
  [...habit.done].sort().forEach((iso) => {
    const [y, m = 1, d = 1] = iso.split("-").map(Number);
    const through = y === YEAR ? (m - 1 + (d - 1) / 31) / 12 : y! < YEAR ? 0 : 0.999;
    const k = free(Math.min(habit.target - 1, Math.floor(through * habit.target)));
    if (k >= 0) slots[k] = iso;
  });
  return slots;
}

const SamplerRow = ({ habit, index, seen }: { habit: Habit; index: number; seen: boolean }) => {
  const t = useT();
  const locale = useLocale();
  const span = COLS / habit.target;
  const slots = placeStitches(habit);
  const color = THREADS[index % THREADS.length];
  return (
    <li className="sampler-row">
      <p className="sampler-label">
        <span aria-hidden="true">{habit.icon}</span> {habit.title[locale]}{" "}
        <span className="sampler-every">
          · {habit.every[locale]} · {habit.done.length}/{habit.target}
        </span>
      </p>
      <ol className="sampler-track" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}>
        {Array.from({ length: habit.target }, (_, i) => {
          const date = slots[i];
          return (
            <li
              key={i}
              className={date ? "stitch is-done" : "stitch"}
              style={{ gridColumn: `span ${span}` }}
              title={date ? t.year.stitchDone(shortDate(date, locale)) : t.year.stitchOpen}
            >
              {date && (
                // A patch of little cross stitches filling the box, sewn left to right.
                <span
                  aria-hidden="true"
                  className={seen ? "stitch-fill is-seen" : "stitch-fill"}
                  style={{ backgroundColor: color, animationDelay: `${i * 0.08}s` }}
                />
              )}
            </li>
          );
        })}
      </ol>
    </li>
  );
};

export const Sampler = () => {
  const t = useT();
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className="sampler">
      <ol className="sampler-months" aria-hidden="true">
        {t.year.months.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ol>
      <ul className="sampler-rows">
        {HABITS.map((h, i) => (
          <SamplerRow key={h.id} habit={h} index={i} seen={seen} />
        ))}
      </ul>
    </div>
  );
};

// --- Stamp book ---------------------------------------------------------------

/** One page for each thing, in list order. */
const BOOK = WISHES;
const DONE = BOOK.filter((w) => w.done).length;
/** The cover is page 0 and the contents page 1, so thing n is on page n + 1. */
const FIRST = 2;

/** "2027-03-04" → "MAR 4 2027" / "2027. 3. 4", like an old rubber date stamp. */
export function stampDate(iso: string, locale: Locale) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  if (locale === "ja") return `${y}. ${m}. ${d}`;
  const mon = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  return `${mon[m - 1]} ${d} ${y}`;
}

const BookCover = () => {
  const t = useT();
  return (
    <>
      <div className="book-page book-cover">
        <span className="book-cover-dango" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <p className="book-cover-year">{YEAR}</p>
        <h3 className="book-cover-title">{t.year.coverTitle}</h3>
      </div>
      <div className="book-page book-right">
        <p className="book-intro">{t.year.bookIntro}</p>
        <p className="book-tag">{t.year.cardCount(DONE, BOOK.length)}</p>
      </div>
    </>
  );
};

const BookSpread = ({ wish, n }: { wish: Wish; n: number }) => {
  const t = useT();
  const locale = useLocale();
  const date = wish.done ? shortDate(wish.done, locale) : null;
  return (
    <>
      <div className={wish.done ? "book-page is-done" : "book-page"}>
        <p className="book-tag">{t.year.pageNo(n)}</p>
        <h3 className="book-page-title">{wish.title[locale]}</h3>
        <span className={`stamp-circle book-stamp dango-${(n - 1) % 3}`} aria-hidden="true">
          {wish.done ? (
            <span className="stamp-hanko is-pressed">
              <span className="stamp-hanko-kanji">済</span>
            </span>
          ) : (
            <span className="stamp-ghost">済</span>
          )}
        </span>
        {wish.done ? (
          <p className="date-stamp">
            <span className="sr-only">{t.year.stampDone(date ?? "")}</span>
            <span aria-hidden="true">{stampDate(wish.done, locale)}</span>
          </p>
        ) : (
          <p className="book-date">{t.year.stampOpen}</p>
        )}
      </div>
      <div className="book-page book-right">
        {wish.photo ? (
          <figure className="book-photo">
            <span className="book-photo-img">
              <Image
                src={wish.photo.src}
                alt={wish.photo.alt[locale]}
                fill
                sizes="(min-width: 768px) 16rem, 80vw"
                className="object-cover"
              />
            </span>
          </figure>
        ) : (
          <div className="book-photo is-empty" aria-hidden="true">
            {t.year.photoEmpty}
          </div>
        )}
        <p className={wish.entry ? "book-entry" : "book-entry is-empty"}>
          {wish.entry ? wish.entry[locale] : t.year.entryEmpty}
        </p>
      </div>
    </>
  );
};

/** A bird's-eye view of all 27, split across the two pages. Each line jumps to its page. */
const BookContents = ({ onOpen }: { onOpen: (n: number) => void }) => {
  const t = useT();
  const locale = useLocale();
  const half = Math.ceil(BOOK.length / 2);
  const column = (from: number, to: number) => (
    <ol className="book-toc" start={from + 1}>
      {BOOK.slice(from, to).map((w, i) => {
        const n = from + i + 1;
        return (
          <li key={w.id}>
            <button
              type="button"
              className={w.done ? "book-toc-line is-done" : "book-toc-line"}
              onClick={() => onOpen(n)}
            >
              <span className={`book-toc-dango dango-${(n - 1) % 3}`} aria-hidden="true" />
              <span className="book-toc-n">{n}</span>
              <span className="book-toc-title">{w.title[locale]}</span>
              <span className="sr-only">
                {w.done ? t.year.stampDone(shortDate(w.done, locale)) : t.year.stampOpen}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
  return (
    <>
      <div className="book-page book-page-toc">
        <p className="book-tag">{t.year.contents}</p>
        {column(0, half)}
      </div>
      <div className="book-page book-page-toc">
        <p className="book-tag" aria-hidden="true">
          &nbsp;
        </p>
        {column(half, BOOK.length)}
      </div>
    </>
  );
};

export const StampBook = () => {
  const t = useT();
  // Page 0 is the cover, page 1 the contents, then one page per thing.
  const [page, setPage] = useState(0);
  const [turn, setTurn] = useState<"next" | "prev" | null>(null);
  const swipeFrom = useRef<number | null>(null);
  const last = BOOK.length + FIRST - 1;

  const go = (to: number) => {
    const next = Math.max(0, Math.min(last, to));
    if (next === page) return;
    setTurn(next > page ? "next" : "prev");
    setPage(next);
  };

  const n = page - FIRST + 1;
  const wish = page >= FIRST ? BOOK[n - 1] : undefined;

  return (
    <div className="stamp-card stamp-book">
      {/* the shop's noren curtain: だ・ん・ご */}
      <div className="noren" aria-hidden="true">
        {["だ", "ん", "ご"].map((k) => (
          <span key={k} className="noren-panel">
            {k}
          </span>
        ))}
      </div>
      <div className="stamp-card-head">
        <span className="stamp-card-title">{t.year.bookTitle}</span>
        <span className="stamp-card-count">{t.year.cardCount(DONE, BOOK.length)}</span>
      </div>
      <div
        className="book"
        role="group"
        aria-label={t.year.bookTitle}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(page + 1);
          if (e.key === "ArrowLeft") go(page - 1);
        }}
        onPointerDown={(e) => {
          swipeFrom.current = e.clientX;
        }}
        onPointerUp={(e) => {
          const from = swipeFrom.current;
          swipeFrom.current = null;
          if (from === null) return;
          const dx = e.clientX - from;
          if (Math.abs(dx) > 50) go(dx < 0 ? page + 1 : page - 1);
        }}
      >
        <div
          key={page}
          className={turn ? `book-spread turn-${turn}` : "book-spread"}
          aria-live="polite"
        >
          {wish ? (
            <BookSpread wish={wish} n={n} />
          ) : page === 1 ? (
            <BookContents onOpen={(to) => go(to + FIRST - 1)} />
          ) : (
            <BookCover />
          )}
        </div>
      </div>
      <div className="book-nav">
        <button
          type="button"
          onClick={() => go(page - 1)}
          disabled={page === 0}
          aria-label={t.year.prevPage}
        >
          ‹
        </button>
        <span className="book-page-no">
          {page === 0 ? t.year.cover : page === 1 ? t.year.contents : t.year.pageOf(n, BOOK.length)}
        </span>
        <button
          type="button"
          onClick={() => go(page + 1)}
          disabled={page === last}
          aria-label={t.year.nextPage}
        >
          ›
        </button>
      </div>
    </div>
  );
};

// --- The year so far, on a skewer ---------------------------------------------

/** Goals, things to do and finished habits, done / total. */
export function tally() {
  const items = [
    ...BIG_GOALS.map((g) => progressOf(g).stage === 3),
    ...WISHES.map((w) => Boolean(w.done)),
    ...HABITS.map((h) => h.done.length >= h.target),
  ];
  return { done: items.filter(Boolean).length, total: items.length };
}

export const YearSkewer = () => {
  const t = useT();
  // Worked out in the browser so the page can stay static (to the hour, so it's a stable snapshot).
  const hour = useSyncExternalStore<number | null>(
    noop,
    () => Math.floor(Date.now() / 3_600_000),
    () => null,
  );
  const now = hour === null ? null : hour * 3_600_000;

  const start = Date.UTC(YEAR, 0, 1) - 9 * 3600_000; // midnight in Japan
  const end = Date.UTC(YEAR + 1, 0, 1) - 9 * 3600_000;
  const pct = now === null ? 0 : Math.min(1, Math.max(0, (now - start) / (end - start)));
  const label =
    now === null
      ? ""
      : now < start
        ? t.year.yearBefore(Math.ceil((start - now) / 86_400_000))
        : now >= end
          ? t.year.yearAfter
          : t.year.yearDuring(Math.floor(pct * 100));
  const { done, total } = tally();

  return (
    <div className="skewer">
      <div
        className="skewer-stick"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pct * 100)}
        aria-valuetext={label}
      >
        <span className="skewer-fill" style={{ width: `${pct * 100}%` }} />
        <span className="skewer-dango" style={{ left: `${pct * 100}%` }} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </div>
      <p className="skewer-text">
        <span data-testid="year-progress">{label}</span>
        <span> · </span>
        <span>{t.year.tally(done, total)}</span>
      </p>
    </div>
  );
};
