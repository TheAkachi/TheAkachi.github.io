import { useEffect, useRef, useState } from 'react';

// Baseado no momento editorial "word-highlight" da skill design-taste-frontend:
// cada palavra acende suavemente conforme o trecho cruza a tela na rolagem.
const STATEMENT_SEGMENTS = [
  { text: 'Código bom resolve o problema técnico;', accent: false },
  { text: 'escuta, clareza e compromisso', accent: true },
  { text: 'constroem a confiança de quem trabalha ao seu lado todos os dias.', accent: false },
];

const WORDS = STATEMENT_SEGMENTS.flatMap((segment) =>
  segment.text.split(' ').map((word) => ({ word, accent: segment.accent })),
);

export default function WordHighlightStatement() {
  const paragraphRef = useRef(null);
  const [litCount, setLitCount] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setLitCount(WORDS.length);
      return undefined;
    }

    let rafId = 0;

    function updateHighlight() {
      rafId = 0;
      const el = paragraphRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const start = vh * 0.84;
      const end = vh * 0.42;
      const raw = (start - rect.top) / Math.max(1, start - end + rect.height * 0.65);
      const t = Math.min(1, Math.max(0, raw));
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const nextCount = atBottom ? WORDS.length : Math.round(t * WORDS.length);
      setLitCount((prev) => (prev === nextCount ? prev : nextCount));
    }

    function onScrollOrResize() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateHighlight);
      }
    }

    updateHighlight();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  return (
    <section className="yg-statement-section" aria-label="Princípio de trabalho">
      <p ref={paragraphRef} className="mo-wh__text">
        {WORDS.map((item, idx) => {
          const isLit = idx < litCount;
          return (
            <span key={`${item.word}-${idx}`}>
              <span
                className={`mo-w${item.accent ? ' mo-w-accent' : ''}${isLit ? ' is-on' : ''}`}
              >
                {item.word}
              </span>
              {idx < WORDS.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </p>
    </section>
  );
}
