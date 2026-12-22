import React, { Suspense } from "react";
import { BookOpen, ArrowUpRight, Download } from "lucide-react";
const BookCard = React.lazy(() =>
  import("./BookCard").then((m) => ({ default: m.BookCard })),
);

interface NovelHeroProps {
  eyebrow?: string;
  title: string;
  author: string;
  coverUrl?: string;
  intro?: string;
  blurbParagraphs: string[];
  buyLink?: string;
  onReadSample?: () => void;
}

export const NovelHero: React.FC<NovelHeroProps> = ({
  eyebrow = "Debut Novel",
  title,
  author,
  coverUrl = "/cover",
  intro,
  blurbParagraphs,
  buyLink,
  onReadSample,
}) => {
  return (
    <section
      id="novel"
      className="grid grid-cols-1 items-center gap-12 py-5 md:grid-cols-12 md:gap-10"
    >
      {/* Left Column: Intro, Blurb & Purchase/Download Actions */}
      <div className="order-2 text-center md:order-1 md:col-span-7 md:text-left">
        <span className="mb-3 inline-block text-xs font-bold text-amber-700 uppercase">
          {eyebrow}
        </span>
        <h1 className="mb-5 font-serif text-4xl font-normal text-stone-900 sm:text-5xl">
          {title}
        </h1>

        {intro && (
          <p className="mx-auto mb-7 max-w-xl border-stone-300/90 text-base text-stone-500 italic sm:text-lg md:mx-0 md:border-l-2 md:pl-4">
            {intro}
          </p>
        )}

        <div className="space-y-4 text-center">
          {blurbParagraphs.map((paragraph, index) => (
            <p
              key={index}
              className="mx-auto max-w-xl text-lg whitespace-pre-line text-stone-700 first:font-bold sm:text-[1.2rem] md:mx-0"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center mb-12 justify-center gap-4 md:justify-start">
          <a
            href={buyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-stone-900 px-6 py-3 text-base font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-amber-700"
          >
            Get the Book on Amazon
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={"/public/WhatsRightWithYou.epub"}
            download
            className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-stone-300 bg-white px-6 py-3 text-base font-medium text-stone-800 transition-colors hover:border-stone-900 hover:text-stone-950"
          >
            <Download className="h-4 w-4" /> Download a free epub
          </a>
        </div>
      </div>

      {/* Right Column: 3D Interactive Book + Read Sample Button */}
      <div className="order-1 flex flex-col items-center md:order-2 md:col-span-5">
        <Suspense
          fallback={
            <img
              src={`cover-fallback.webp`}
              alt={`${title} cover`}
              className="h-[460px] w-full rounded-md object-contain sm:h-[500px]"
            />
          }
        >
          <BookCard coverUrl={coverUrl} title={title} author={author} />
        </Suspense>
        <span className="mt-1 text-sm text-stone-400">
          Drag to rotate 360{"\u00B0"}
        </span>

        <button
          type="button"
          onClick={onReadSample}
          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-md border border-stone-300 bg-white px-6 py-3 text-base font-medium text-stone-800 shadow-xs transition-colors hover:border-stone-900 hover:text-stone-950"
        >
          <BookOpen className="h-4 w-4" />
          Read the start of the book
        </button>
      </div>
    </section>
  );
};
