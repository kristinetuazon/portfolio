import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLocale, useT, type Locale } from "../i18n";
import {
  BIG_GOALS,
  HABITS,
  KAKIZOME,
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

// --- Daruma -------------------------------------------------------------------

const DarumaSvg = ({ done }: { done: boolean }) => (
  <svg viewBox="0 0 100 110" className="daruma-svg" aria-hidden="true">
    {/* body */}
    <path
      d="M50 6C24 6 10 30 10 58c0 30 16 46 40 46s40-16 40-46C90 30 76 6 50 6Z"
      className="daruma-body"
    />
    {/* face */}
    <ellipse cx="50" cy="44" rx="27" ry="23" className="daruma-face" />
    {/* brows and beard, in gold */}
    <path d="M30 30q8-7 16-1M54 29q8-6 16 1" className="daruma-gold" />
    <path d="M34 58q4 6 8 2q4 6 8 0q4 6 8 0q4 4 8-2" className="daruma-gold" />
    {/* eyes: the left is painted the day you make the wish */}
    <circle cx="39" cy="43" r="8" className="daruma-eye" />
    <circle cx="61" cy="43" r="8" className="daruma-eye" />
    <circle cx="39" cy="43" r="4.6" className="daruma-pupil" />
    {done && <circle cx="61" cy="43" r="4.6" className="daruma-pupil is-new" />}
    {/* belly mark: 福, luck, in gold */}
    <text x="50" y="91" textAnchor="middle" className="daruma-belly">
      福
    </text>
  </svg>
);

const Daruma = ({ goal }: { goal: BigGoal }) => {
  const t = useT();
  const locale = useLocale();
  const [wobble, setWobble] = useState(0);
  const done = Boolean(goal.done);
  return (
    <li className={done ? "daruma is-done" : "daruma"}>
      <button
        type="button"
        className="daruma-btn"
        aria-label={t.year.poke}
        onClick={() => setWobble((w) => w + 1)}
      >
        <span key={wobble} className={wobble ? "daruma-wobble is-wobbling" : "daruma-wobble"}>
          <DarumaSvg done={done} />
        </span>
      </button>
      <h3 className="daruma-title">{goal.title[locale]}</h3>
      {goal.parts && (
        <ul className="daruma-parts">
          {goal.parts.map((p) => (
            <li key={p.id} className={p.done ? "is-done" : undefined}>
              <span aria-hidden="true">{p.done ? "◉" : "○"}</span> {p.title[locale]}
            </li>
          ))}
        </ul>
      )}
      <p className="daruma-state">
        {done ? `${t.year.goalDone} · ${shortDate(goal.done!, locale)}` : t.year.goalOpen}
      </p>
    </li>
  );
};

export const DarumaGoals = () => (
  <ul className="daruma-row">
    {BIG_GOALS.map((g) => (
      <Daruma key={g.id} goal={g} />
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
                <svg viewBox="0 0 10 10" aria-hidden="true">
                  <path
                    d="M2 2 8 8M8 2 2 8"
                    stroke={color}
                    className={seen ? "stitch-x is-seen" : "stitch-x"}
                    style={{ animationDelay: `${i * 0.06}s` }}
                    pathLength={1}
                  />
                </svg>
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

// --- Ema ----------------------------------------------------------------------

const Ema = ({ wish, index }: { wish: Wish; index: number }) => {
  const t = useT();
  const locale = useLocale();
  const [flipped, setFlipped] = useState(false);
  const done = Boolean(wish.done);
  return (
    <li className="ema">
      <span className="ema-hang" style={{ animationDelay: `${index * -0.7}s` }}>
        <span className="ema-cord" aria-hidden="true" />
        <button
          type="button"
          className={flipped ? "ema-card is-flipped" : "ema-card"}
          aria-pressed={flipped}
          aria-label={t.year.turn(wish.title[locale])}
          onClick={() => setFlipped((f) => !f)}
        >
          <span className="ema-face ema-front">
            <span className="ema-hole" aria-hidden="true" />
            <span className="ema-text">{wish.title[locale]}</span>
            {done && (
              <span className="ema-stamp" aria-hidden="true">
                済
              </span>
            )}
          </span>
          <span className="ema-face ema-back" aria-hidden={!flipped}>
            <span className="ema-hole" aria-hidden="true" />
            <span className="ema-text">
              {done ? t.year.wishBackDone(shortDate(wish.done!, locale)) : t.year.wishBackOpen}
              {wish.note && <span className="ema-note">{wish.note[locale]}</span>}
            </span>
          </span>
        </button>
      </span>
    </li>
  );
};

export const EmaRack = () => (
  <div className="ema-rack">
    <ul className="ema-row">
      {WISHES.map((w, i) => (
        <Ema key={w.id} wish={w} index={i} />
      ))}
    </ul>
  </div>
);

// --- The year so far, on a skewer ---------------------------------------------

/** Goals, things to do and finished habits, done / total. */
export function tally() {
  const items = [
    ...BIG_GOALS.map((g) => Boolean(g.done)),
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
