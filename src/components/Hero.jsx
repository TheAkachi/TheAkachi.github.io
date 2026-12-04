import { useEffect, useRef, useState } from 'react';
import { CONTACT_EMAIL_HREF, GITHUB_URL, LINKEDIN_URL, PROFILE_PHOTO_SRC } from '../content.js';

const FULL_TYPED_NAME = 'Pedro Siqueira :)';
const MAX_TILT_DEG = 12;

const FUNCTIONAL_TRAITS = [
  'Resolução de problemas',
  'Pensamento crítico',
  'Autonomia',
  'Autodidata',
  'Inglês técnico',
];

export default function Hero({ onContact, onExploreProjects }) {
  const [typedText, setTypedText] = useState('');
  const [heroReady, setHeroReady] = useState(false);
  const tiltWrapRef = useRef(null);
  const tiltCardRef = useRef(null);
  const pillsRef = useRef(null);

  // Efeito "comb" em onda nas pílulas (11-avatar-group-hover de transitions.dev)
  function handlePillGroupShift(activeIdx, phase) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = pillsRef.current;
    if (!root) return;
    const tf =
      phase === 'out'
        ? 'cubic-bezier(0.34, 2.4, 0.64, 1)'
        : 'cubic-bezier(0.22, 1, 0.36, 1)';

    root.querySelectorAll('.t-avatar').forEach((el, i) => {
      el.style.transitionTimingFunction = tf;
      if (activeIdx == null) {
        el.style.setProperty('--shift', '0px');
        el.style.setProperty('--scale-active', '1');
        return;
      }
      const d = Math.abs(i - activeIdx);
      el.style.setProperty('--shift', `${(-4 * Math.pow(0.45, d)).toFixed(2)}px`);
      el.style.setProperty('--scale-active', i === activeIdx ? '1.04' : '1');
    });
  }

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setTypedText(FULL_TYPED_NAME);
      setHeroReady(true);
      return undefined;
    }

    const frame = window.requestAnimationFrame(() => setHeroReady(true));

    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setTypedText(FULL_TYPED_NAME.slice(0, index));
      if (index >= FULL_TYPED_NAME.length) {
        window.clearInterval(interval);
      }
    }, 62);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(interval);
    };
  }, []);

  // Segue o padrão de transitions.dev (19-card-tilt): rastreia o ponteiro no wrapper plano externo
  // para evitar que as bordas rotacionadas escapem do cursor.
  function handleTiltMove(event) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const wrap = tiltWrapRef.current;
    const card = tiltCardRef.current;
    if (!wrap || !card) return;

    const rect = wrap.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

    wrap.classList.add('is-hover');
    card.classList.add('is-tilting');
    card.style.setProperty('--tilt-ry', `${((px - 0.5) * MAX_TILT_DEG).toFixed(2)}deg`);
    card.style.setProperty('--tilt-rx', `${((0.5 - py) * MAX_TILT_DEG).toFixed(2)}deg`);
  }

  function resetTilt() {
    const wrap = tiltWrapRef.current;
    const card = tiltCardRef.current;
    if (!wrap || !card) return;
    wrap.classList.remove('is-hover');
    card.classList.remove('is-tilting');
    card.style.setProperty('--tilt-rx', '0deg');
    card.style.setProperty('--tilt-ry', '0deg');
  }

  function handlePointerDown(event) {
    if (event.pointerType !== 'mouse' && tiltWrapRef.current) {
      try {
        tiltWrapRef.current.setPointerCapture(event.pointerId);
      } catch {
        // Ignora caso captura de ponteiro não esteja disponível.
      }
    }
  }

  function handlePointerLeave(event) {
    if (event.pointerType === 'mouse') resetTilt();
  }

  return (
    <section className="yg-hero" id="inicio" aria-labelledby="hero-name" tabIndex={-1}>
      <div className="yg-hero-inner">
        {/* Coluna esquerda: foto com tilt 3D, brilho suave e badge de boas-vindas no hover */}
        <div className="yg-hero-left">
          <div
            ref={tiltWrapRef}
            className="t-tilt yg-portrait-shell"
            onPointerDown={handlePointerDown}
            onPointerMove={handleTiltMove}
            onPointerUp={resetTilt}
            onPointerCancel={resetTilt}
            onPointerLeave={handlePointerLeave}
          >
            <div ref={tiltCardRef} className="t-tilt-card yg-portrait-card">
              {PROFILE_PHOTO_SRC ? (
                <img
                  className="yg-portrait-photo"
                  src={PROFILE_PHOTO_SRC}
                  alt="Pedro Siqueira sorrindo"
                  fetchPriority="high"
                />
              ) : (
                <div className="yg-identity-card" aria-hidden="true">
                  <div className="yg-identity-center">
                    <div className="yg-identity-monogram">PS</div>
                    <span className="yg-identity-handle">Pedro Siqueira</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="yg-hero-caption">
            <p className="yg-hero-greeting">Oi! Eu sou o</p>
            <h1 id="hero-name" className="yg-hero-name" aria-label="Pedro Siqueira">
              <span>{typedText || '\u00A0'}</span>
              <span className="yg-typing-cursor" aria-hidden="true" />
            </h1>
            <p className="yg-hero-role">full stack dev · ADS na FAETERJ-RIO</p>
          </div>
        </div>

        {/* Coluna direita: Sobre mim conciso com entrada escalonada suave */}
        <div className={`yg-hero-right yg-hero-about t-stagger${heroReady ? ' is-shown' : ''}`}>
          <span className="yg-hero-eyebrow t-stagger-line t-stagger-line--1">Sobre mim</span>

          <p className="yg-hero-bio t-stagger-line t-stagger-line--2">
            Gosto de <strong>trabalhar perto de pessoas</strong> e transformar problemas confusos em soluções simples — para mim,{' '}
            <span className="yg-text-accent">comunicação, empatia e responsabilidade</span> valem tanto quanto o código.
          </p>

          <p className="yg-hero-bio t-stagger-line t-stagger-line--3">
            Curso <strong>ADS na FAETERJ-RIO</strong> e busco uma{' '}
            <a
              href="/#contato"
              className="yg-inline-highlight"
              onClick={(event) => {
                event.preventDefault();
                onContact();
              }}
            >
              vaga de estágio ou júnior
            </a>{' '}
            para aprender com o time e somar desde o primeiro dia.
          </p>

          <ul
            ref={pillsRef}
            className="yg-human-pills t-avatar-group t-stagger-line t-stagger-line--4"
            aria-label="Características práticas e disponibilidade"
            onMouseLeave={() => handlePillGroupShift(null, 'out')}
          >
            {FUNCTIONAL_TRAITS.map((trait, index) => (
              <li
                key={trait}
                className="t-avatar"
                onMouseEnter={() => handlePillGroupShift(index, 'in')}
              >
                {trait}
              </li>
            ))}
          </ul>

          <div className="yg-hero-actions-row t-stagger-line t-stagger-line--5">
            <a
              className="yg-primary-pill-btn"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Vamos conversar no LinkedIn</span>
              <span className="yg-btn-arrow-diag" aria-hidden="true">↗</span>
              <span className="sr-only"> (nova aba)</span>
            </a>

            <button
              type="button"
              className="yg-secondary-pill-btn"
              onClick={onExploreProjects}
            >
              <span>Ver projetos</span>
              <span className="yg-btn-arrow-down" aria-hidden="true">↓</span>
            </button>
          </div>

          <p className="yg-hero-socials t-stagger-line t-stagger-line--6">
            Também estou no{' '}
            <a
              className="yg-social-inline"
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>{' '}
            e disponível por{' '}
            <a className="yg-social-inline" href={CONTACT_EMAIL_HREF}>
              E-mail
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
