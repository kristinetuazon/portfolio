import { type NextPage } from "next";
import Head from "next/head";
import Link from "next/link";
import Seo from "../components/Seo";
import { Garden, Kakizome, Sampler, StampBook, Verses, YearSkewer } from "../components/NewYear";
import { useLocale, useT } from "../i18n";
import { ogImage } from "../lib/site";

/** Kristine's 2027: a word for the year, big goals, habits and things to do. */
const Year2027: NextPage = () => {
  const t = useT();
  const locale = useLocale();
  return (
    <div className="min-h-screen bg-charcoal text-white">
      <Seo
        title={t.year.metaTitle}
        description={t.year.metaDescription}
        path="/2027"
        locale={locale}
        hasJapanese
        image={ogImage()}
        imageAlt={t.meta.imageAlt}
      />
      <Head>
        <link rel="icon" href="/favicon.svg" />
      </Head>

      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 pt-8 sm:px-6">
        <Link
          href="/"
          className="font-audreyMedium uppercase tracking-widest text-white hover:text-creme"
        >
          {t.year.home}
        </Link>
        <Link
          href="/mailbox"
          locale="en"
          className="font-audreyMedium uppercase tracking-widest text-white hover:text-creme"
        >
          {t.nav.mailbox}
        </Link>
      </header>

      <main className="year-page mx-auto max-w-5xl px-4 pb-32 pt-12 sm:px-6">
        <p className="font-bodyRegularItalic text-creme">{t.year.sub}</p>
        <h1 className="mt-2 font-heading text-5xl uppercase tracking-widest text-white">2027</h1>

        <Kakizome />
        <Verses />
        <YearSkewer />

        <section className="year-section" aria-labelledby="goals-title">
          <h2 id="goals-title" className="year-h2">
            {t.year.goalsTitle}
          </h2>
          <p className="year-sub">{t.year.goalsSub}</p>
          <Garden />
        </section>

        <section className="year-section" aria-labelledby="habits-title">
          <h2 id="habits-title" className="year-h2">
            {t.year.habitsTitle}
          </h2>
          <p className="year-sub">{t.year.habitsSub}</p>
          <Sampler />
        </section>

        <section className="year-section" aria-labelledby="wishes-title">
          <h2 id="wishes-title" className="year-h2">
            {t.year.wishesTitle}
          </h2>
          <p className="year-sub">{t.year.wishesSub}</p>
          <StampBook />
        </section>

        <p className="year-credit">{t.year.credit}</p>
      </main>
    </div>
  );
};

export default Year2027;
