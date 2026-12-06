import { useEffect, useRef, useState } from 'react';

const STATEMENT_PARTS = [
  { text: 'Código bom resolve o problema técnico; ', accent: false },
  { text: 'escuta, clareza e compromisso', accent: true },
  { text: ' constroem a confiança de quem trabalha ao seu lado todos os dias.', accent: false },
];

const FULL_TEXT = STATEMENT_PARTS.map((part) => part.text).join('');
const TOTAL_CHARS = FULL_TEXT.length;

function renderTypedSegments(charCount) {
  let remaining = charCount;
  return STATEMENT_PARTS.map((part, idx) => {
    if (remaining <= 0) return null;
    const slice = part.text.slice(0, remaining);
    remaining -= slice.length;
    return (
      <span
        key={idx}
        className={part.accent ? 'yg-statement-accent' : undefined}
      >
        {slice}
      </span>
    );
  });
}

export default function WordHighlightStatement() {
  const sectionRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setStarted(true);
      setCharCount(TOTAL_CHARS);
      return undefined;
    }

    const node = sectionRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started || charCount >= TOTAL_CHARS) return undefined;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setCharCount(TOTAL_CHARS);
      return undefined;
    }

    const timer = window.setInterval(() => {
      setCharCount((prev) => {
        if (prev + 1 >= TOTAL_CHARS) {
          window.clearInterval(timer);
          return TOTAL_CHARS;
        }
        return prev + 1;
      });
    }, 26);

    return () => window.clearInterval(timer);
  }, [started]);

  return (
    <section
      ref={sectionRef}
      className="yg-statement-section"
      aria-label={FULL_TEXT}
    >
      <div className="yg-statement-stack">
        {/* Reserva a altura exata das linhas para não empurrar o layout enquanto digita */}
        <p className="mo-wh__text yg-statement-sizer" aria-hidden="true">
          {renderTypedSegments(TOTAL_CHARS)}
        </p>

        <p className="mo-wh__text yg-statement-live" aria-hidden="true">
          {renderTypedSegments(charCount)}
          <span className="yg-typing-cursor yg-statement-cursor" />
        </p>
      </div>
    </section>
  );
}
