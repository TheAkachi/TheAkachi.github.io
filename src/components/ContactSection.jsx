import { useEffect, useRef, useState } from 'react';
import {
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  GITHUB_URL,
  LINKEDIN_URL,
  RESUME_FILENAME,
  RESUME_URL,
} from '../content.js';
import TechIcon from './TechIcon.jsx';

// Text morph (33-text-morph de transitions.dev): mantém o prefixo comum "copia"
// fixo e faz cross-blur apenas no sufixo "r" <-> "do".
function morphLabel(el, next) {
  if (!el) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = next;
    el.dataset.text = next;
    return;
  }

  const prev = el.dataset.text ?? el.textContent ?? '';
  if (prev === next) return;
  el.dataset.text = next;
  window.clearTimeout(el._morphTimer);

  let a = 0;
  while (a < prev.length && a < next.length && prev[a] === next[a]) a += 1;
  let b = 0;
  while (
    b < prev.length - a &&
    b < next.length - a &&
    prev[prev.length - 1 - b] === next[next.length - 1 - b]
  ) {
    b += 1;
  }

  const swap = document.createElement('span');
  swap.className = 't-morph-swap';
  const out = document.createElement('span');
  out.className = 't-morph-old';
  out.setAttribute('aria-hidden', 'true');
  out.textContent = prev.slice(a, prev.length - b);
  const inn = document.createElement('span');
  inn.className = 't-morph-new';
  inn.textContent = next.slice(a, next.length - b);
  swap.append(out, inn);

  el.textContent = '';
  el.append(next.slice(0, a), swap, next.slice(next.length - b));

  swap.style.width = `${out.getBoundingClientRect().width}px`;
  void swap.offsetWidth;
  swap.classList.add('is-morphing');
  swap.style.width = `${inn.getBoundingClientRect().width}px`;

  el._morphTimer = window.setTimeout(() => {
    el.textContent = next;
  }, 290);
}

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const labelRef = useRef(null);
  const checkRef = useRef(null);

  useEffect(() => {
    morphLabel(labelRef.current, copied ? 'copiado' : 'copiar');
    if (checkRef.current) {
      if (copied) {
        checkRef.current.setAttribute('data-state', 'out');
        void checkRef.current.offsetWidth;
        checkRef.current.setAttribute('data-state', 'in');
      } else {
        checkRef.current.setAttribute('data-state', 'out');
      }
    }
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopyEmail() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        setCopied(true);
        return;
      }
    } catch {
      // Fallback caso a API de área de transferência não esteja disponível.
    }

    const helper = document.createElement('textarea');
    helper.value = CONTACT_EMAIL;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    try {
      document.execCommand('copy');
      setCopied(true);
    } finally {
      document.body.removeChild(helper);
    }
  }

  return (
    <section className="yg-contact-section" id="contato" aria-labelledby="contact-heading" data-reveal>
      <div className="yg-contact-box">
        <div>
          <h2 id="contact-heading" className="yg-left-heading" style={{ marginBottom: 0 }}>
            Vamos conversar:
          </h2>
          <p className="yg-contact-lead">
            Aberto a oportunidades de estágio e posições júnior em desenvolvimento Full Stack, além de trocas sobre projetos e tecnologia.
          </p>
          <div className="yg-contact-actions">
            <a
              className="yg-primary-pill-btn"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Conversar no LinkedIn</span>
              <span className="yg-btn-arrow-diag" aria-hidden="true">↗</span>
              <span className="sr-only"> (nova aba)</span>
            </a>

            <a
              className="yg-secondary-pill-btn"
              href={RESUME_URL}
              download={RESUME_FILENAME}
            >
              <span>Baixar currículo (PDF)</span>
              <span className="yg-btn-arrow-down" aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <ul className="yg-contact-list" aria-label="Canais de contato">
          <li className="yg-contact-item yg-spotlight">
            <span className="yg-contact-brand-tile" aria-hidden="true">
              <TechIcon name="LinkedIn" size={17} />
            </span>
            <a
              className="yg-contact-link"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="yg-contact-label">LinkedIn · canal principal</span>
              <span className="yg-contact-value">linkedin.com/in/pedro-akachi</span>
            </a>
            <span className="yg-contact-arrow" aria-hidden="true">↗</span>
          </li>

          <li className="yg-contact-item yg-spotlight">
            <span className="yg-contact-brand-tile yg-contact-mail-tile" aria-hidden="true">
              @
            </span>
            <a className="yg-contact-link" href={CONTACT_EMAIL_HREF}>
              <span className="yg-contact-label">E-mail</span>
              <span className="yg-contact-value">{CONTACT_EMAIL}</span>
            </a>
            <button
              type="button"
              className={`yg-copy-pill${copied ? ' is-copied' : ''}`}
              onClick={handleCopyEmail}
              aria-label={copied ? 'E-mail copiado para a área de transferência' : 'Copiar endereço de e-mail'}
            >
              <span ref={labelRef} className="t-morph" data-text="copiar">copiar</span>
              <span
                ref={checkRef}
                className="t-success-check yg-copy-check"
                data-state="out"
                aria-hidden="true"
              >
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3.2 8.4L6.4 11.6L12.8 4.8"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? 'Endereço de e-mail copiado.' : ''}
            </span>
          </li>

          <li className="yg-contact-item yg-spotlight">
            <span className="yg-contact-brand-tile" aria-hidden="true">
              <TechIcon name="GitHub" size={17} />
            </span>
            <a
              className="yg-contact-link"
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="yg-contact-label">GitHub</span>
              <span className="yg-contact-value">github.com/TheAkachi</span>
            </a>
            <span className="yg-contact-arrow" aria-hidden="true">↗</span>
          </li>
        </ul>
      </div>

      <footer className="yg-footer">
        Criado por Pedro Siqueira (Akachi) usando React e Vite. © Todos os direitos reservados.
      </footer>
    </section>
  );
}
