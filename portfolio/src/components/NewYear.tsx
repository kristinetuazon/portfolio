import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLocale, useT, type Locale } from "../i18n";
import { gsap, reducedMotion, useGSAP } from "../lib/gsap";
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

/**
 * Each goal gets its own daruma: a colour (coloured daruma carry their own
 * wishes) and a little prop. White for prayer, blue for study, pink for
 * the people close to me, purple for writing.
 */
type Look = { body: string; edge: string; face: string; trim: string; prop: string };
const LOOKS: Record<string, Look> = {
  prayer: { body: "#f3ede2", edge: "#c9bca6", face: "#fffdf7", trim: "#c9a040", prop: "hands" },
  research: { body: "#4f7cae", edge: "#34597f", face: "#fbf6ea", trim: "#e3b24f", prop: "glasses" },
  listen: { body: "#e58fa6", edge: "#b9627b", face: "#fbf6ea", trim: "#d9a640", prop: "ear" },
  write: { body: "#8a5a9e", edge: "#63407a", face: "#fbf6ea", trim: "#e3b24f", prop: "pencil" },
};
const RED: Look = { body: "#c8352e", edge: "#8f2220", face: "#fbf6ea", trim: "#d9a640", prop: "" };

const Prop = ({ kind, look }: { kind: string; look: Look }) => {
  switch (kind) {
    case "hands":
      return (
        <g className="daruma-prop">
          <path d="M50 72c-6 5-8 16-5 28h5Z" fill="#f6d2b8" stroke="#b98a6a" strokeWidth="1.3" />
          <path d="M50 72c6 5 8 16 5 28h-5Z" fill="#f6d2b8" stroke="#b98a6a" strokeWidth="1.3" />
        </g>
      );
    case "glasses":
      return (
        <g className="daruma-prop" fill="rgb(255 255 255 / 0.15)" stroke="#2b2129" strokeWidth="2">
          <circle cx="39" cy="43" r="11" />
          <circle cx="61" cy="43" r="11" />
          <path d="M28 41l-5-3M72 41l5-3" fill="none" strokeLinecap="round" />
        </g>
      );
    case "ear":
      return (
        <g className="daruma-prop">
          <path
            d="M86 32c13-5 21 10 14 22c-4 7-9 8-13 3"
            fill="#f6c0cd"
            stroke={look.edge}
            strokeWidth="1.6"
          />
          <path d="M90 38c7-1 8 9 3 13" fill="none" stroke={look.edge} strokeWidth="1.3" />
          <path
            d="M105 36q5 7 0 14M110 31q8 12 0 24"
            fill="none"
            stroke={look.trim}
            strokeWidth="1.6"
            strokeLinecap="round"
            className="daruma-sound"
          />
        </g>
      );
    case "pencil":
      return (
        <g className="daruma-prop" transform="rotate(32 84 80)">
          <rect x="80" y="52" width="8" height="6" rx="1.5" fill="#f2a7b8" />
          <rect
            x="80"
            y="58"
            width="8"
            height="28"
            fill="#f2c14e"
            stroke="#b58a2a"
            strokeWidth="1"
          />
          <path d="M80 86h8l-4 10Z" fill="#f3d9b0" stroke="#b58a2a" strokeWidth="1" />
          <path d="M82.6 92h2.8l-1.4 4Z" fill="#2b2129" />
        </g>
      );
    default:
      return null;
  }
};

const DarumaSvg = ({ done, look }: { done: boolean; look: Look }) => (
  <svg viewBox="-12 0 126 112" className="daruma-svg" aria-hidden="true">
    <path
      d="M50 6C24 6 10 30 10 58c0 30 16 46 40 46s40-16 40-46C90 30 76 6 50 6Z"
      fill={look.body}
      stroke={look.edge}
      strokeWidth="1.5"
    />
    <ellipse
      cx="50"
      cy="44"
      rx="27"
      ry="23"
      fill={look.face}
      stroke={look.edge}
      strokeWidth="0.6"
    />
    <path d="M30 30q8-7 16-1M54 29q8-6 16 1" className="daruma-gold" stroke={look.trim} />
    <path d="M34 58q4 6 8 2q4 6 8 0q4 6 8 0q4 4 8-2" className="daruma-gold" stroke={look.trim} />
    {/* blush, when poked */}
    <ellipse cx="28" cy="53" rx="5" ry="3" className="daruma-blush" />
    <ellipse cx="72" cy="53" rx="5" ry="3" className="daruma-blush" />
    {/* eyes: the left is painted the day you make the wish */}
    <circle cx="39" cy="43" r="8" className="daruma-eye" />
    <circle cx="61" cy="43" r="8" className="daruma-eye" />
    <g className="daruma-pupils">
      <circle cx="39" cy="43" r="4.6" className="daruma-pupil" />
      {done && <circle cx="61" cy="43" r="4.6" className="daruma-pupil is-new" />}
    </g>
    {look.prop !== "hands" && (
      <text x="50" y="91" textAnchor="middle" className="daruma-belly" fill={look.trim}>
        福
      </text>
    )}
    <Prop kind={look.prop} look={look} />
  </svg>
);

/** Where a drag on each daruma started, and whether it has moved yet. */
const drags = new WeakMap<Element, { x: number; moved: boolean }>();

const Daruma = ({ goal }: { goal: BigGoal }) => {
  const t = useT();
  const locale = useLocale();
  const root = useRef<HTMLLIElement>(null);
  const done = Boolean(goal.done);
  const look = LOOKS[goal.id] ?? RED;

  const { contextSafe } = useGSAP(
    () => {
      if (reducedMotion()) return;
      // The painted eye watches the pointer.
      const svg = root.current?.querySelector<SVGSVGElement>(".daruma-svg");
      const pupils = root.current?.querySelector(".daruma-pupils");
      if (!svg || !pupils) return;
      const toX = gsap.quickTo(pupils, "x", { duration: 0.35, ease: "power3" });
      const toY = gsap.quickTo(pupils, "y", { duration: 0.35, ease: "power3" });
      const look = (e: PointerEvent) => {
        const box = svg.getBoundingClientRect();
        const dx = e.clientX - (box.left + box.width * 0.48);
        const dy = e.clientY - (box.top + box.height * 0.39);
        const len = Math.hypot(dx, dy) || 1;
        const reach = Math.min(1, len / 240) * 2.6;
        toX((dx / len) * reach);
        toY((dy / len) * reach);
      };
      window.addEventListener("pointermove", look, { passive: true });
      return () => window.removeEventListener("pointermove", look);
    },
    { scope: root },
  );

  /** A poke: it rocks, blushes, and settles. */
  const poke = contextSafe(() => {
    if (reducedMotion()) return;
    gsap
      .timeline()
      .to(".daruma-wobble", { rotation: -20, duration: 0.14, ease: "power2.out" })
      .to(".daruma-wobble", { rotation: 0, duration: 1.5, ease: "elastic.out(1.1, 0.25)" });
    gsap
      .timeline()
      .to(".daruma-blush", { opacity: 0.75, duration: 0.2 })
      .to(".daruma-blush", { opacity: 0, duration: 0.6, delay: 1 });
  });

  // Drag it over; let go and it rights itself, the way daruma always do.
  const onDown = contextSafe((e: React.PointerEvent<HTMLButtonElement>) => {
    drags.set(e.currentTarget, { x: e.clientX, moved: false });
    e.currentTarget.setPointerCapture(e.pointerId);
    gsap.killTweensOf(".daruma-wobble");
  });
  const onMove = contextSafe((e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = drags.get(e.currentTarget);
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 4) drag.moved = true;
    if (drag.moved && !reducedMotion()) {
      gsap.set(".daruma-wobble", { rotation: Math.max(-85, Math.min(85, dx * 0.7)) });
    }
  });
  const onUp = contextSafe((e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = drags.get(e.currentTarget);
    if (!drag) return;
    drags.delete(e.currentTarget);
    const moved = drag.moved;
    if (!moved) return poke();
    gsap.to(".daruma-wobble", { rotation: 0, duration: 1.8, ease: "elastic.out(1.2, 0.3)" });
    gsap
      .timeline()
      .to(".daruma-blush", { opacity: 0.75, duration: 0.2 })
      .to(".daruma-blush", { opacity: 0, duration: 0.6, delay: 1.2 });
  });

  return (
    <li ref={root} className={done ? "daruma is-done" : "daruma"}>
      <button
        type="button"
        className="daruma-btn"
        aria-label={t.year.poke}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        // Keyboard presses arrive as clicks with no pointer behind them.
        onClick={(e) => e.detail === 0 && poke()}
      >
        <span className="daruma-wobble">
          <DarumaSvg done={done} look={look} />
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

// --- Stamp card ---------------------------------------------------------------

const StampSlot = ({ wish, index, seen }: { wish: Wish; index: number; seen: boolean }) => {
  const t = useT();
  const locale = useLocale();
  // Tapping a stamp presses it again.
  const [presses, setPresses] = useState(0);
  const date = wish.done ? shortDate(wish.done, locale) : null;
  const dot = wish.done
    ? wish.done.slice(5).replace("-", ".").replace(/^0/, "").replace(".0", ".")
    : "";
  return (
    <li className={wish.done ? "stamp-slot is-done" : "stamp-slot"}>
      <button
        type="button"
        className="stamp-circle"
        aria-label={`${wish.title[locale]}: ${date ? t.year.stampDone(date) : t.year.stampOpen}`}
        onClick={() => setPresses((n) => n + 1)}
      >
        <span className="stamp-number" aria-hidden="true">
          {index + 1}
        </span>
        {wish.done ? (
          <span
            key={presses}
            className={seen ? "stamp-hanko is-pressed" : "stamp-hanko"}
            style={{ animationDelay: presses ? "0s" : `${0.3 + index * 0.18}s` }}
            aria-hidden="true"
          >
            <span className="stamp-hanko-kanji">済</span>
            <span className="stamp-hanko-date">{dot}</span>
          </span>
        ) : (
          <span className="stamp-ghost" aria-hidden="true">
            済
          </span>
        )}
      </button>
      <p className="stamp-label">{wish.title[locale]}</p>
      {wish.note && <p className="stamp-note">{wish.note[locale]}</p>}
    </li>
  );
};

export const StampCard = () => {
  const t = useT();
  const [ref, seen] = useSeen<HTMLDivElement>();
  const done = WISHES.filter((w) => w.done).length;
  return (
    <div ref={ref} className="stamp-card">
      <div className="stamp-card-head">
        <span className="stamp-card-title">{t.year.cardTitle}</span>
        <span className="stamp-card-count">{t.year.cardCount(done, WISHES.length)}</span>
      </div>
      <ol className="stamp-grid">
        {WISHES.map((w, i) => (
          <StampSlot key={w.id} wish={w} index={i} seen={seen} />
        ))}
      </ol>
    </div>
  );
};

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
