/**
 * Kristine's 2027: the word for the year, big goals, things that repeat, and
 * one-off things to do. This is the only file to edit through the year.
 *
 * - Big goals are plants. Move `stage` along as it grows: 0 seed, 1 sprout, 2 bud.
 *   When it's done, set `done` to the date ("2027-06-01") and it blooms.
 * - Research topics are three stems in one pot: each has its own `stage` and `done`.
 * - Something that repeats: add the date to `done` each time. Each date is one stitch.
 * - One-off done: set `done` to the date; it gets a hanko on the stamp card. A `note` shows under it.
 */

export type Text = { en: string; ja: string };

export const YEAR = 2027;

/** Kakizome, the first calligraphy of the year. */
export const KAKIZOME = { kanji: "喜", word: { en: "joy", ja: "よろこび" } as Text };

/** 0 seed, 1 sprout, 2 bud. A `done` date means it's in bloom. */
export type Stage = 0 | 1 | 2;

/** Verses of the year, under the kakizome. Japanese from the 口語訳 (Colloquial Japanese, 1955). */
export const VERSES: { ref: Text; text: Text }[] = [
  {
    ref: { en: "Psalm 16:11", ja: "詩篇 16:11" },
    text: {
      en: "You make known to me the path of life; in your presence there is fullness of joy; at your right hand are pleasures forevermore.",
      ja: "あなたはいのちの道をわたしに示される。あなたの前には満ちあふれる喜びがあり、あなたの右には、とこしえにもろもろの楽しみがある。",
    },
  },
  {
    ref: { en: "Nehemiah 8:10", ja: "ネヘミヤ記 8:10" },
    text: {
      en: "Do not grieve, for the joy of the LORD is your strength.",
      ja: "憂えてはならない。主を喜ぶことはあなたがたの力です。",
    },
  },
  {
    ref: { en: "Psalm 126:3", ja: "詩篇 126:3" },
    text: {
      en: "The LORD has done great things for us, and we are filled with joy.",
      ja: "主はわれらのために大いなる事をなされたので、われらは喜んだ。",
    },
  },
];

export type BigGoal = {
  id: string;
  title: Text;
  stage?: Stage;
  parts?: { id: string; title: Text; stage?: Stage; done?: string }[];
  done?: string;
};

export const BIG_GOALS: BigGoal[] = [
  {
    id: "prayer",
    title: { en: "Thank God more this year in prayer", ja: "祈りのなかで、神さまにもっと感謝する" },
  },
  {
    id: "research",
    title: {
      en: "Intensive research on three topics in the Bible",
      ja: "聖書の3つのテーマを、じっくり調べる",
    },
    parts: [
      { id: "bride", title: { en: "the church as a bride", ja: "花嫁としての教会" } },
      {
        id: "fear",
        title: {
          en: "the fear of God as the beginning of wisdom",
          ja: "主を恐れることは知恵のはじめ",
        },
      },
      { id: "spirit", title: { en: "the Holy Spirit", ja: "聖霊" } },
    ],
  },
  {
    id: "listen",
    title: {
      en: "Get to know the people close to me better, and learn to listen more",
      ja: "身近な人のことをもっと知って、もっと耳を傾けられるようになる",
    },
  },
  {
    id: "write",
    title: {
      en: "Write a lot: finish a journal of daily essays",
      ja: "たくさん書く。毎日のエッセイで日記帳を一冊うめる",
    },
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
    every: { en: "four books a quarter", ja: "3か月に4書" },
    target: 16,
    done: [],
  },
];

export type Wish = {
  id: string;
  title: Text;
  done?: string;
  /** Written on the back of the ema once it's done. */
  note?: Text;
};

export const WISHES: Wish[] = [
  {
    id: "condor",
    title: { en: "Finish reading the Condor Chronicles", ja: "『射鵰英雄伝』を読み終える" },
  },
  { id: "ikebana", title: { en: "Try an ikebana class", ja: "生け花の教室に行ってみる" } },
  { id: "bread", title: { en: "Bake other types of bread", ja: "いろんなパンを焼いてみる" } },
  {
    id: "cross-stitch",
    title: {
      en: "Do a cross-stitch embroidery project",
      ja: "クロスステッチの刺しゅう作品をつくる",
    },
  },
  {
    id: "travel",
    title: {
      en: "Travel somewhere international, a new place",
      ja: "海外の、まだ行ったことのない場所へ旅する",
    },
  },
  {
    id: "train-walk",
    title: { en: "Walk a new train line with friends", ja: "友だちと、新しい路線を歩いてたどる" },
  },
];
