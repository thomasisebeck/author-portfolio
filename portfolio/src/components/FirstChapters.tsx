import React, { useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
} from "lucide-react";
import firstChaptersData from "../data/firstChapters.json";

export interface Chapter {
  number: number;
  title: string;
  subtitle?: string;
  paragraphs: string[];
  closingWord?: string;
}

interface FirstChaptersProps {
  id?: string;
  bookTitle?: string;
  chapters?: Chapter[];
  amazonUrl?: string;
  epubUrl?: string;
}

/** Safely renders plain text plus <em> and <strong> tags exported from docx */
const FormattedParagraph: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split(/(<em>.*?<\/em>|<strong>.*?<\/strong>)/g);

  return (
    <p>
      {parts.map((part, i) => {
        if (part.startsWith("<em>") && part.endsWith("</em>")) {
          return <em key={i}>{part.slice(4, -5)}</em>;
        }
        if (part.startsWith("<strong>") && part.endsWith("</strong>")) {
          const inner = part.slice(8, -9);
          if (inner.startsWith("<em>") && inner.endsWith("</em>")) {
            return (
              <strong key={i}>
                <em>{inner.slice(4, -5)}</em>
              </strong>
            );
          }
          return <strong key={i}>{inner}</strong>;
        }
        return <React.Fragment key={i}>{part}</React.Fragment>;
      })}
    </p>
  );
};

export const FirstChapters: React.FC<FirstChaptersProps> = ({
  id = "read-sample",
  bookTitle = "What's Right With You?",
  chapters = firstChaptersData as Chapter[],
  amazonUrl = "#",
  epubUrl = "#",
}) => {
  const visibleChapters = useMemo(() => chapters.slice(0, 5), [chapters]);
  const [chapterIndex, setChapterIndex] = useState(0);
  const readerTopRef = useRef<HTMLElement>(null);

  const currentChapter = visibleChapters[chapterIndex];
  const isLastSampleChapter = chapterIndex === visibleChapters.length - 1;

  const estimatedMinutes = useMemo(() => {
    if (!currentChapter) return 1;
    const words = currentChapter.paragraphs
      .join(" ")
      .replace(/<[^>]+>/g, "")
      .split(/\s+/).length;
    return Math.max(1, Math.round(words / 220));
  }, [currentChapter]);

  const selectChapter = (nextIndex: number) => {
    setChapterIndex(nextIndex);
    readerTopRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  if (!currentChapter) return null;

  return (
    <section id={id} ref={readerTopRef} className="scroll-mt-8 py-16 sm:py-20">
      {/* Section Header */}
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="block text-xs font-bold tracking-[0.14em] text-amber-700 uppercase">
            Free Preview {"\u00B7"} First {visibleChapters.length} Chapters
          </span>
          <h2 className="mt-1 font-serif text-2xl font-normal text-stone-900 sm:text-3xl">
            Read the Start of the Book
          </h2>
        </div>

        <div className="inline-flex items-center gap-2 text-sm text-stone-500">
          <BookOpen className="h-4 w-4 text-amber-700" />
          <span>
            {currentChapter.title} of {visibleChapters.length} {"\u00B7"} ~
            {estimatedMinutes} min read
          </span>
        </div>
      </div>

      {/* Layout: Left Chapter List + Right Chapter Reader */}
      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
        {/* Side Chapter List */}
        <aside
          aria-label="First chapters"
          className="rounded-xl border border-stone-200/90 bg-white/60 p-5 md:sticky md:top-8 md:col-span-3"
        >
          <h3 className="mb-3 border-b border-stone-200/80 pb-2 text-xs font-bold tracking-[0.14em] text-amber-700 uppercase">
            Chapters
          </h3>
          <ul className="space-y-1">
            {visibleChapters.map((chap, idx) => {
              const isSelected = idx === chapterIndex;
              return (
                <li key={chap.number}>
                  <button
                    type="button"
                    onClick={() => selectChapter(idx)}
                    className={`flex w-full cursor-pointer items-baseline justify-between gap-2 rounded-md px-3 py-2.5 text-left transition-colors ${isSelected
                      ? "bg-stone-900 text-white"
                      : "text-stone-700 hover:bg-stone-200/60 hover:text-stone-950"
                      }`}
                  >
                    <div>
                      <span
                        className={`block text-[11px] font-bold tracking-wider uppercase ${isSelected ? "text-amber-300" : "text-amber-700"
                          }`}
                      >
                        {chap.title}
                      </span>
                      {chap.subtitle && (
                        <span className="font-serif text-base font-normal">
                          {chap.subtitle}
                        </span>
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Chapter Reading Pane */}
        <article className="rounded-xl border border-stone-200/90 bg-white/85 p-6 shadow-xs sm:p-12 md:col-span-9">
          <div className="mx-auto max-w-2xl">
            {/* Chapter Header */}
            <header className="mb-8 border-b border-stone-200/70 pb-6 text-center">
              <span className="block text-xs font-bold tracking-[0.16em] text-amber-700 uppercase">
                {bookTitle} {"\u00B7"} {currentChapter.title}
              </span>
              {currentChapter.subtitle && (
                <h3 className="mt-2 font-serif text-2xl font-normal text-stone-900 sm:text-3xl">
                  {currentChapter.subtitle}
                </h3>
              )}
            </header>

            {/* Chapter Paragraphs */}
            <div className="space-y-5 font-serif text-lg leading-[1.9] text-stone-800 sm:text-[1.15rem]">
              {currentChapter.paragraphs.map((paragraph, idx) => {
                if (
                  paragraph.trim() === "***" ||
                  paragraph.trim() === "* * *"
                ) {
                  return (
                    <div
                      key={idx}
                      aria-hidden="true"
                      className="py-3 text-center text-sm tracking-[0.5em] text-stone-400"
                    >
                      {"\u2022 \u2022 \u2022"}
                    </div>
                  );
                }

                return <FormattedParagraph key={idx} text={paragraph} />;
              })}
            </div>

            {/* Chapter-Ending Motif Word */}
            {currentChapter.closingWord && (
              <p className="pt-10 text-center font-serif text-sm font-bold tracking-[0.28em] text-stone-900 uppercase">
                {currentChapter.closingWord}
              </p>
            )}

            {/* End of Sample CTA Banner */}
            {isLastSampleChapter && (
              <div className="mt-12 rounded-xl border border-stone-200 bg-[#fbf9f5] p-6 text-center sm:p-8">
                <span className="text-xs font-bold tracking-[0.14em] text-amber-700 uppercase">
                  End of Free Sample
                </span>
                <h4 className="mt-1.5 font-serif text-xl font-normal text-stone-900 sm:text-2xl">
                  Continue reading <em>{bookTitle}</em>
                </h4>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-stone-600 sm:text-base">
                  Pick up the full edition on Amazon or download the complete
                  EPUB free of charge.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-stone-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800"
                  >
                    Get the Book on Amazon <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={epubUrl}
                    download
                    className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-5 py-2.5 text-sm font-medium text-stone-800 transition-colors hover:border-stone-900 hover:text-stone-950"
                  >
                    <Download className="h-4 w-4" /> Download free epub
                  </a>
                </div>
              </div>
            )}

            {/* Bottom Chapter Navigation */}
            <div className="mt-10 flex items-center justify-between border-t border-stone-200/70 pt-6">
              <button
                type="button"
                disabled={chapterIndex === 0}
                onClick={() => selectChapter(chapterIndex - 1)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:border-stone-900 hover:text-stone-950 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" /> Previous Chapter
              </button>

              <span className="text-xs text-stone-400">
                {chapterIndex + 1} / {visibleChapters.length}
              </span>

              <button
                type="button"
                disabled={isLastSampleChapter}
                onClick={() => selectChapter(chapterIndex + 1)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:border-stone-900 hover:text-stone-950 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next Chapter <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
