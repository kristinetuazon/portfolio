import Image from "next/image";
import { useLocale, useT } from "../i18n";
import type { Project } from "../data/projects";
import { NowVisual, QaVisual } from "./HistoryTimeline";
import { GitHubIcon, WebIcon, YouTubeIcon } from "./icons";

/** Cards to swipe: keep (♡) or let go (✕). */
const SwipeVisual = () => (
  <svg viewBox="0 0 220 140" className="hv-svg">
    <g className="pv-swipe-back" transform="rotate(-8 110 70)">
      <rect x="72" y="16" width="76" height="104" rx="8" fill="#e9e2d4" stroke="#d8ccb6" />
    </g>
    <g className="pv-swipe-card" transform="rotate(6 110 70)">
      <rect x="72" y="16" width="76" height="104" rx="8" fill="#fff" stroke="#d8ccb6" />
      <rect x="80" y="24" width="60" height="52" rx="5" fill="#f2a7b6" opacity=".45" />
      <path d="M98 58l12-14 12 14z" fill="#c88e95" />
      <circle cx="122" cy="38" r="5" fill="#f6c177" />
      <rect x="80" y="84" width="44" height="5" rx="2.5" fill="#c9bfad" />
      <rect x="80" y="94" width="30" height="5" rx="2.5" fill="#e2d6c2" />
    </g>
    <g transform="translate(40 70)">
      <circle r="14" fill="#fff" stroke="#e8704a" strokeWidth="2" />
      <path d="M-5-5l10 10M5-5l-10 10" stroke="#e8704a" strokeWidth="2.5" strokeLinecap="round" />
    </g>
    <g transform="translate(180 70)">
      <circle r="14" fill="#fff" stroke="#7aa35a" strokeWidth="2" />
      <path d="M0 6c-7-5-9-8-7-11 2-3 6-2 7 1 1-3 5-4 7-1 2 3 0 6-7 11z" fill="#7aa35a" />
    </g>
  </svg>
);

/** A card-file box with colored day tabs, and a plant growing beside it. */
const GardenVisual = () => (
  <svg viewBox="0 0 220 140" className="hv-svg">
    {/* index cards standing in the box, with colored tabs */}
    {["#f2a7b6", "#a3c46f", "#7aa2d6", "#f6c177"].map((c, i) => (
      <g key={c} transform={`translate(${36 + i * 6} ${30 + i * 7})`}>
        <rect width="84" height="56" rx="3" fill="#fff" stroke="#d8ccb6" />
        <rect x={8 + i * 16} y="-7" width="18" height="9" rx="2" fill={c} />
        <rect x="10" y="16" width="50" height="3" rx="1.5" fill="#e2d6c2" />
        <rect x="10" y="24" width="38" height="3" rx="1.5" fill="#e2d6c2" />
      </g>
    ))}
    {/* the box */}
    <path d="M28 80h112l-6 42H34z" fill="#c88e95" />
    <rect x="26" y="76" width="116" height="8" rx="3" fill="#b07880" />
    <rect x="74" y="96" width="20" height="8" rx="2" fill="#f6c177" opacity=".9" />
    {/* the plant */}
    <path d="M168 122h32l-4 -24h-24z" fill="#dd8e58" />
    <rect x="165" y="94" width="38" height="6" rx="2" fill="#c2753f" />
    <path
      className="pv-stem"
      d="M184 94c0-14 0-24 2-34"
      stroke="#5b7a33"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
    />
    <path d="M185 74c-10-2-16-8-16-14 8 0 14 6 16 14z" fill="#a3c46f" />
    <path d="M186 66c8-4 16-4 20 0-6 6-14 6-20 0z" fill="#9acd32" />
    <circle cx="186" cy="56" r="6" fill="#f2a7b6" />
    <circle cx="186" cy="56" r="2.4" fill="#f6c177" />
    {/* a drop of water */}
    <path d="M200 40c-4 6-4 9 0 10 4-1 4-4 0-10z" fill="#7aa2d6" />
  </svg>
);

const VISUALS: Record<NonNullable<Project["visual"]>, () => React.ReactNode> = {
  swipe: () => <SwipeVisual />,
  site: () => <NowVisual />,
  tests: () => <QaVisual />,
  garden: () => <GardenVisual />,
};

/**
 * One project: a drawing on paper, the title, a line about it and links.
 * `full` (the projects page) adds the longer write-up and the tags.
 */
const ProjectCard = ({ project: p, full = false }: { project: Project; full?: boolean }) => {
  const t = useT();
  const locale = useLocale();
  return (
    <article className="pj-card" style={{ "--accent": p.color } as React.CSSProperties}>
      {p.image ? (
        <Image
          src={p.image}
          alt={t.projects.screenshot(p.title)}
          sizes="(min-width: 976px) 380px, (min-width: 768px) 45vw, 90vw"
          className="pj-image"
          placeholder="blur"
        />
      ) : (
        p.visual && (
          <div className="pj-visual" aria-hidden="true">
            {VISUALS[p.visual]()}
          </div>
        )
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="flex items-center gap-2 font-audreyMedium text-xl uppercase tracking-wide text-white">
          <span
            aria-hidden="true"
            className="inline-block h-3.5 w-3.5 rounded-full"
            style={{ background: p.color }}
          />
          {p.title}
        </h3>
        <p className="mt-2 font-bodyLight text-lg leading-relaxed text-creme">
          {p.summary[locale]}
        </p>
        {full && (
          <p className="mt-3 font-bodyRegular leading-relaxed text-white">{p.details[locale]}</p>
        )}
        {full && p.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {p.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-mint/70 px-3 py-0.5 font-bodyRegular text-sm text-creme"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-4 pt-5">
          {p.links.map(({ kind, href }) => (
            <a key={href} href={href} className="pj-link" target="_blank" rel="noopener noreferrer">
              {kind === "github" ? (
                <GitHubIcon className="h-5 w-5" />
              ) : kind === "video" ? (
                <YouTubeIcon className="h-5 w-5" />
              ) : (
                <WebIcon className="h-5 w-5" />
              )}
              {t.projects.links[kind]} ↗
            </a>
          ))}
          {p.note && (
            <span className="font-bodyRegularItalic text-sm text-creme">{p.note[locale]}</span>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
