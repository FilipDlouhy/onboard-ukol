"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { getTranslations } from "@/content/translations";

type Segment = {
  text: string;
  brand?: boolean;
  cite?: number;
};

type Answer = { segments: Segment[]; sources: string[] };

type Mode = "before" | "after";

const WORD_INTERVAL_MS = 55;
const AUTO_SWITCH_DELAY_MS = 1800;

type Word = { text: string; brand: boolean; cite?: number };

function toWords(segments: Segment[]): Word[] {
  return segments.flatMap((segment) => {
    const parts = segment.text.split(" ");
    return parts.map((text, index) => ({
      text,
      brand: Boolean(segment.brand),
      // Attach the citation to the segment's last word only, so it renders once.
      cite: index === parts.length - 1 ? segment.cite : undefined,
    }));
  });
}

function toPlainText(answer: Answer): string {
  return answer.segments.map((segment) => segment.text).join(" ");
}

// Scripted illustration, not a live AI call; the UI says so explicitly.
export function AnswerSimulator({ locale }: { locale: Locale }) {
  const { answerSimulator: t, answerScenarios: scenarios } =
    getTranslations(locale);
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [mode, setMode] = useState<Mode>("before");
  const [visibleWords, setVisibleWords] = useState(0);
  // Switch to the "with GEO" answer once automatically, until the visitor takes over.
  const [userTookOver, setUserTookOver] = useState(false);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const scenario = scenarios[scenarioIndex];
  const answer = scenario[mode];
  const words = toWords(answer.segments);
  const finished = visibleWords >= words.length;

  // Start the typing animation only once the card is actually visible.
  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      {
        threshold: 0.4,
      },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || finished) return;

    // Respect reduced motion: show the whole answer at once.
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const timer = setTimeout(
      () =>
        setVisibleWords((count) => (reduceMotion ? words.length : count + 1)),
      reduceMotion ? 0 : WORD_INTERVAL_MS,
    );
    return () => clearTimeout(timer);
  }, [inView, finished, visibleWords, words.length]);

  useEffect(() => {
    if (userTookOver || !finished || mode !== "before") return;
    const timer = setTimeout(() => {
      setMode("after");
      setVisibleWords(0);
    }, AUTO_SWITCH_DELAY_MS);
    return () => clearTimeout(timer);
  }, [userTookOver, finished, mode]);

  function selectMode(nextMode: Mode) {
    setUserTookOver(true);
    if (nextMode === mode) return;
    setMode(nextMode);
    setVisibleWords(0);
  }

  function selectScenario(index: number) {
    setUserTookOver(true);
    if (index === scenarioIndex) return;
    setScenarioIndex(index);
    setVisibleWords(0);
  }

  return (
    <div ref={rootRef} className="border-2 border-ink bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink px-5 py-3">
        <span className="text-sm font-bold">{t.title}</span>
        <div
          role="group"
          aria-label={t.modes}
          className="flex border-2 border-ink text-sm"
        >
          <ModeButton
            active={mode === "before"}
            onClick={() => selectMode("before")}
          >
            {t.before}
          </ModeButton>
          <ModeButton
            active={mode === "after"}
            onClick={() => selectMode("after")}
          >
            {t.after}
          </ModeButton>
        </div>
      </div>

      <div className="space-y-5 px-5 py-5">
        <div className="ml-auto w-fit max-w-[90%] bg-ink px-4 py-2.5 text-[15px] leading-snug text-white">
          {scenario.question}
        </div>

        {/* Screen readers get the full answer at once; the typing effect is visual only. */}
        <p className="sr-only">
          {t.answer(mode === "after")} {toPlainText(answer)}
        </p>
        <div
          aria-hidden
          className="min-h-[9.5rem] text-[15px] leading-relaxed sm:min-h-[8rem]"
        >
          {words.slice(0, visibleWords).map((word, index) => (
            <span key={index}>
              <span
                className={
                  word.brand ? "font-extrabold text-accent" : undefined
                }
              >
                {word.text}
              </span>
              {word.cite !== undefined && (
                <sup className="ml-0.5 text-[10px] font-bold text-accent">
                  [{word.cite}]
                </sup>
              )}{" "}
            </span>
          ))}
          {!finished && (
            <span className="inline-block h-4 w-[2px] translate-y-0.5 animate-blink bg-ink" />
          )}
        </div>

        <div
          aria-hidden
          className={`flex flex-wrap gap-2 transition-opacity duration-500 ${finished ? "opacity-100" : "opacity-0"}`}
        >
          {answer.sources.map((source, index) => {
            const isBrand = mode === "after" && index === 0;
            return (
              <span
                key={source}
                className={`border px-2.5 py-1 text-xs ${
                  isBrand
                    ? "border-accent bg-accent font-bold text-white"
                    : "border-line text-muted"
                }`}
              >
                [{index + 1}] {source}
              </span>
            );
          })}
        </div>
      </div>

      <div className="border-t-2 border-ink bg-surface px-5 py-4">
        <p className="mb-2 text-sm font-bold">{t.tryAnother}</p>
        <div className="flex flex-wrap gap-2">
          {scenarios.map((item, index) => (
            <button
              key={item.question}
              type="button"
              onClick={() => selectScenario(index)}
              aria-pressed={index === scenarioIndex}
              className={`border px-3 py-1.5 text-left text-[13px] transition-colors ${
                index === scenarioIndex
                  ? "border-ink bg-ink text-white"
                  : "border-line bg-white text-ink-soft hover:border-ink"
              }`}
            >
              {item.question}
            </button>
          ))}
        </div>
        <p className="mt-3 text-[11px] text-muted">{t.disclaimer}</p>
      </div>
    </div>
  );
}

function ModeButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`px-3.5 py-1 font-bold transition-colors ${
        active ? "bg-ink text-white" : "text-muted hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}
