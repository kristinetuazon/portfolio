import type { StaticImageData } from "next/image";
import tokyoNoire from "../../public/TokyoNoire/TokyoNoire1.jpeg";

/**
 * Projects, shown as cards on the home page and in full on /projects.
 * To add one: add an entry here (newest first). `visual` picks the little
 * drawing on its card (see ProjectCard); or give an `image` (a screenshot) instead.
 */
export type ProjectLink = { kind: "live" | "github" | "video"; href: string };

export type Project = {
  id: string;
  title: string;
  /** Short line for the card. */
  summary: { en: string; ja: string };
  /** A few sentences for the projects page. */
  details: { en: string; ja: string };
  tags: string[];
  links: ProjectLink[];
  /** Shown when there's no public link (work projects). */
  note?: { en: string; ja: string };
  visual?: "swipe" | "site" | "tests" | "garden";
  /** A screenshot to show instead of a drawing. */
  image?: StaticImageData;
  /** Card accent, from the dango palette. */
  color: string;
};

export const projects: Project[] = [
  {
    id: "garden-of-home",
    title: "Garden of Home",
    summary: {
      en: "An index-card chore system for your phone, where a little garden grows as you take care of your home.",
      ja: "スマホで使う、インデックスカード式の家事管理アプリ。おうちのお世話をするたびに、小さな庭が育っていきます。",
    },
    details: {
      en: "Every job lives on an index card, filed behind the day it's next due (the card file method from Sidetracked Home Executives). Nothing is ever “overdue”: a missed card simply waits for you. Every finished card waters the plant you're growing, with 19 kinds to collect. The storybook garden is drawn in three.js with a custom watercolour shader, every plant and pot built in code with no image files, and GSAP animates the card flips and camera. Everything stays on your phone, and it installs as an offline app.",
      ja: "家事は1枚ずつインデックスカードになり、次にやる日の仕切りの後ろにファイルされます（『Sidetracked Home Executives』のカードファイル法）。「期限切れ」はなく、できなかったカードはそのまま待っていてくれます。カードを終えるたびに育てている植物に水があげられ、集められる植物は19種類。絵本のような庭はthree.jsと自作の水彩シェーダーで描き、植物や鉢はすべてコードで作っていて画像ファイルはゼロ。カードをめくる動きやカメラの移動はGSAPです。データはすべてスマホの中に保存され、オフラインでも使えるアプリとしてインストールできます。",
    },
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "three.js", "GSAP", "PWA"],
    links: [{ kind: "live", href: "https://garden-of-home-app.vercel.app/" }],
    visual: "garden",
    color: "#a3c46f",
  },
  {
    id: "minimize-v2",
    title: "Minimize v2",
    summary: {
      en: "A Tinder-style decluttering app: swipe through your things and decide what stays.",
      ja: "Tinder風にスワイプして、持ち物を残すか手放すか決めていく断捨離アプリ。",
    },
    details: {
      en: "The second version of Minimize, my decluttering app: snap your things with the camera, then swipe each card to keep it or let it go. Built with Next.js, React and TypeScript, with hand-drawn SVG artwork, GSAP and Motion for the animations, and a day/night switch. Everything stays on your device, with no accounts or server, and it installs as an offline app. 74 Playwright end-to-end tests run on desktop, mobile and reduced motion.",
      ja: "断捨離アプリMinimizeの第2版。持ち物をカメラで撮って、1枚ずつスワイプで残すか手放すかを決めていきます。Next.js、React、TypeScriptで制作し、手描きのSVGイラスト、GSAPとMotionのアニメーション、昼と夜の切り替え付き。データはすべて端末の中に保存され、アカウントもサーバーもなし。オフラインで使えるアプリとしてインストールできます。PlaywrightのE2Eテスト74件を、デスクトップ・モバイル・動きを減らす設定で実行しています。",
    },
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Motion", "Playwright", "PWA"],
    links: [{ kind: "live", href: "https://minimize-v2.vercel.app/" }],
    visual: "swipe",
    color: "#7aa2d6",
  },
  {
    id: "kristinecodes",
    title: "kristineCodes;",
    summary: {
      en: "This website: a bilingual, hand-animated portfolio with a mailbox, tested on every change.",
      ja: "このウェブサイト。英語と日本語、手づくりのアニメーション、お手紙のポスト付きで、変更のたびにテストしています。",
    },
    details: {
      en: "Built with Next.js, React, TypeScript and GSAP: dango and onigiri drawn in SVG, letters written in Markdown, English and Japanese, a light theme, and link previews drawn on the fly. Every change runs an end-to-end suite in Robot Framework on GitHub Actions.",
      ja: "Next.js、React、TypeScript、GSAPで制作。SVGで描いたお団子やおにぎり、Markdownで書くお手紙、英語と日本語、昼のテーマ、その場で描くリンクのプレビュー画像。変更のたびにRobot FrameworkのE2EテストがGitHub Actionsで走ります。",
    },
    tags: ["Next.js", "TypeScript", "GSAP", "Robot Framework"],
    links: [
      { kind: "live", href: "https://www.kristinecodes.dev" },
      { kind: "github", href: "https://github.com/kristinetuazon/portfolio" },
    ],
    visual: "site",
    color: "#f2a7b6",
  },
  {
    id: "tokyonoire",
    title: "Tokyo Noire",
    summary: {
      en: "A location-based story game platform and editor, built as a team at Code Chrysalis.",
      ja: "位置情報を使った物語ゲームのプラットフォームとエディター。Code Chrysalisでチーム開発。",
    },
    details: {
      en: "Real-life mysteries you solve by walking around the city, plus an editor for writing your own. I was the main contributor to the TypeScript client (161 commits): sign-in, game progression, and the drag-and-drop editor for building games.",
      ja: "街を歩きながら謎を解く、リアルな物語ゲームと、自分でゲームを作れるエディター。TypeScriptのクライアントのメイン担当（コミット161件）として、ログイン、ゲームの進行、ゲームを作るためのドラッグ＆ドロップのエディターを作りました。",
    },
    tags: ["TypeScript", "Geolocation"],
    links: [
      { kind: "live", href: "https://tokyonoire.com/" },
      { kind: "github", href: "https://github.com/TokyoNoire" },
      { kind: "video", href: "https://youtu.be/biS2DXEf2As" },
    ],
    image: tokyoNoire,
    color: "#f6c177",
  },
];
