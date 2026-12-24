/**
 * Kristine's 2027: the word for the year, big goals, things that repeat, and
 * one-off things to do. This is the only file to edit through the year.
 *
 * - Big goals: once a month, add that month's total to `monthly` (January first).
 *   The plant grows with the count and blooms at the target.
 * - Research topics: add each topic's sessions to its own `monthly`, and set its
 *   `done` date when its write-up is finished. The pot blooms when all three are.
 * - Something that repeats: add the date to `done` each time. Each date is one stitch.
 * - One-off done: set `done` to the date, and add a `photo` and `entry` if you like.
 *   Its page in the stamp book gets a hanko and a date stamp.
 */

export type Text = { en: string; ja: string };

export const YEAR = 2027;

/** Kakizome, the first calligraphy of the year. */
export const KAKIZOME = { kanji: "喜", word: { en: "joy", ja: "よろこび" } as Text };

/** Verses of the year, under the kakizome. Japanese: 聖書 新改訳2017 ©2017 新日本聖書刊行会. */
export const VERSES: { ref: Text; text: Text }[] = [
  {
    ref: { en: "Psalm 16:11", ja: "詩篇 16:11" },
    text: {
      en: "You make known to me the path of life; in your presence there is fullness of joy; at your right hand are pleasures forevermore.",
      ja: "あなたは私に いのちの道を知らせてくださいます。満ち足りた喜びが あなたの御前にあり 楽しみが あなたの右にとこしえにあります。",
    },
  },
  {
    ref: { en: "Nehemiah 8:10", ja: "ネヘミヤ記 8:10" },
    text: {
      en: "Do not grieve, for the joy of the LORD is your strength.",
      ja: "悲しんではならない。主を喜ぶことは、あなたがたの力だからだ。",
    },
  },
  {
    ref: { en: "Psalm 126:3", ja: "詩篇 126:3" },
    text: {
      en: "The LORD has done great things for us, and we are filled with joy.",
      ja: "主は私たちのために大いなることをなさり 私たちは喜んだ。",
    },
  },
];

/** Monthly totals: index 0 is January. Months not reached yet can be left off. */
export type Monthly = number[];

export type BigGoal = {
  id: string;
  title: Text;
  /** What gets counted, in words ("days", "essays"). */
  unit: Text;
  target: number;
  /** Updated once a month. For a goal with parts, the parts hold the numbers. */
  monthly?: Monthly;
  /** Research: one stem per topic, each with its own sessions and a write-up. */
  parts?: { id: string; target: number; monthly: Monthly; done?: string }[];
};

export const BIG_GOALS: BigGoal[] = [
  {
    id: "prayer",
    title: { en: "Thank God more this year in prayer", ja: "祈りのなかで、神さまにもっと感謝する" },
    unit: { en: "days with a written thank-you", ja: "感謝を書きとめた日" },
    target: 300,
    monthly: [],
  },
  {
    id: "research",
    title: {
      en: "Intensive research on three topics in the Bible",
      ja: "聖書の3つのテーマを、じっくり調べる",
    },
    unit: { en: "study sessions", ja: "学んだ回数" },
    target: 36,
    // Three topics, kept private: 12 sessions and a write-up each.
    parts: [
      { id: "topic-1", target: 12, monthly: [] },
      { id: "topic-2", target: 12, monthly: [] },
      { id: "topic-3", target: 12, monthly: [] },
    ],
  },
  {
    id: "listen",
    title: {
      en: "Get to know the people close to me better, and learn to listen more",
      ja: "身近な人のことをもっと知って、もっと耳を傾けられるようになる",
    },
    unit: { en: "one-on-one times", ja: "一対一の時間" },
    target: 24,
    monthly: [],
  },
  {
    id: "write",
    title: {
      en: "Write a lot: finish a journal of daily essays",
      ja: "たくさん書く。毎日のエッセイで日記帳を一冊うめる",
    },
    unit: { en: "essays", ja: "書いたエッセイ" },
    target: 200,
    monthly: [],
  },
];

export type Habit = {
  id: string;
  icon: string;
  title: Text;
  /** How often, in words. */
  every: Text;
  /** Stitches across the year. */
  target: number;
  /** One date per stitch done. */
  done: string[];
};

export const HABITS: Habit[] = [
  {
    id: "letter",
    icon: "✉️",
    title: { en: "Write a letter to someone", ja: "だれかに手紙を書く" },
    every: { en: "every month", ja: "毎月" },
    target: 12,
    done: [],
  },
  {
    id: "friend",
    icon: "☕",
    title: {
      en: "Meet a friend, or catch up with someone I know",
      ja: "友だちに会う、知り合いと近況を話す",
    },
    every: { en: "every month", ja: "毎月" },
    target: 12,
    done: [],
  },
  {
    id: "tea",
    icon: "🍵",
    title: { en: "Explore a tea recipe", ja: "お茶のレシピをひとつ試す" },
    every: { en: "every month", ja: "毎月" },
    target: 12,
    done: [],
  },
  {
    id: "cook",
    icon: "🍳",
    title: { en: "Cook something new", ja: "新しい料理をつくる" },
    every: { en: "every two months", ja: "2か月ごと" },
    target: 6,
    done: [],
  },
  {
    id: "fun-book",
    icon: "📚",
    title: { en: "Read a fun book", ja: "たのしい本を一冊読む" },
    every: { en: "every two months", ja: "2か月ごと" },
    target: 6,
    done: [],
  },
  {
    id: "someone-new",
    icon: "👋",
    title: { en: "Meet someone new", ja: "新しい人と出会う" },
    every: { en: "every quarter", ja: "3か月ごと" },
    target: 4,
    done: [],
  },
  {
    id: "bible",
    icon: "📖",
    title: { en: "Intensive Bible study, book by book", ja: "聖書を一書ずつ、じっくり学ぶ" },
    every: { en: "one book a quarter", ja: "3か月に1書" },
    target: 4,
    done: [],
  },
];

export type Wish = {
  id: string;
  title: Text;
  /** The day it got its hanko, as YYYY-MM-DD. */
  done?: string;
  /** A photo for its page, from /public/2027 (faceless where possible). */
  photo?: { src: string; alt: Text };
  /** A few lines about it, in Kristine's words (and translated). */
  entry?: Text;
};

/**
 * 27 things to do in 2027. To fill in a page, add `done`, and optionally a
 * `photo` and an `entry`.
 */
export const WISHES: Wish[] = [
  {
    id: "cross-stitch",
    title: {
      en: "Do a cross-stitch embroidery project",
      ja: "クロスステッチの刺しゅう作品をつくる",
    },
  },
  { id: "ikebana", title: { en: "Take an ikebana class", ja: "生け花の教室に行く" } },
  { id: "scrapbook", title: { en: "Make a scrapbook", ja: "スクラップブックをつくる" } },
  { id: "bread", title: { en: "Bake a new kind of bread", ja: "新しいパンを焼く" } },
  { id: "dish", title: { en: "Cook a new dish", ja: "新しい料理をつくる" } },
  { id: "flavor", title: { en: "Try a flavor I've never had", ja: "食べたことのない味をためす" } },
  {
    id: "train-walk",
    title: { en: "Walk a new train line with friends", ja: "友だちと、新しい路線を歩いてたどる" },
  },
  { id: "hour-walk", title: { en: "Go for an hour-long walk", ja: "1時間、歩く" } },
  {
    id: "photo-walk",
    title: { en: "Go on a photo walk with my camera", ja: "カメラを持って、写真さんぽ" },
  },
  {
    id: "ryokan",
    title: { en: "Stay a night in a ryokan or onsen town", ja: "旅館か温泉街に一泊する" },
  },
  { id: "day-trip", title: { en: "Take a day trip", ja: "日帰り旅行に行く" } },
  {
    id: "station",
    title: { en: "Get off at a station I've never been to", ja: "降りたことのない駅で降りる" },
  },
  { id: "kids-book", title: { en: "Read a new children's book", ja: "はじめての児童書を読む" } },
  { id: "reread", title: { en: "Re-read a book I love", ja: "大好きな本を読みかえす" } },
  {
    id: "condor",
    title: { en: "Finish reading the Condor Chronicles", ja: "『射鵰英雄伝』を読み終える" },
  },
  { id: "restaurant", title: { en: "Try a new restaurant", ja: "新しいお店でごはん" } },
  { id: "coffee", title: { en: "Find a new coffee shop", ja: "新しい喫茶店を見つける" } },
  {
    id: "dessert",
    title: { en: "Find a new cute dessert", ja: "かわいいスイーツを新しく見つける" },
  },
  { id: "museum", title: { en: "Go to a museum", ja: "美術館か博物館に行く" } },
  {
    id: "festival",
    title: { en: "Go to a summer festival or fireworks", ja: "夏祭りか花火大会に行く" },
  },
  {
    id: "garden",
    title: {
      en: "See a garden in its season (sakura, hydrangeas, autumn leaves)",
      ja: "季節の庭を見に行く（桜、あじさい、紅葉）",
    },
  },
  {
    id: "side-project",
    title: { en: "Start another side project", ja: "新しい個人開発をはじめる" },
  },
  {
    id: "first-letter",
    title: { en: "Write the first letter in my mailbox", ja: "ポストに、最初のお手紙を書く" },
  },
  { id: "vlog", title: { en: "Post my first quiet vlog", ja: "はじめての、静かなVlogを公開する" } },
  { id: "movie", title: { en: "Watch a movie in the theater", ja: "映画館で映画を見る" } },
  {
    id: "favorite-place",
    title: {
      en: "Take a friend to my favorite place",
      ja: "友だちを、お気に入りの場所に連れていく",
    },
  },
  { id: "for-a-friend", title: { en: "Make something for a friend", ja: "友だちに、何かつくる" } },
];
