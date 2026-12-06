import { useEffect, useRef, useState } from 'react';
import TechIcon from './TechIcon.jsx';

const TOC_ITEMS = [
  { id: 'sec-contexto', label: '1. O projeto' },
  { id: 'sec-funcionalidades', label: '2. Funcionalidades' },
  { id: 'sec-participacao', label: '3. Minha participação' },
  { id: 'sec-aprendizados', label: '4. Aprendizados' },
  { id: 'sec-escopo', label: '5. Escopo & transparência' },
];

export default function ProjectDetail({ project, nextProject, onBack, onOpenProject, onContact }) {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(TOC_ITEMS[0].id);
  const chipsRef = useRef(null);

  function handleChipShift(activeIdx, phase) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = chipsRef.current;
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
      el.style.setProperty('--scale-active', i === activeIdx ? '1.05' : '1');
    });
  }

  useEffect(() => {
    function updateProgress() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, scrollTop / maxScroll)));
    }

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [project?.slug]);

  useEffect(() => {
    if (!project) return undefined;
    setActiveSection(TOC_ITEMS[0].id);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-18% 0px -64% 0px', threshold: 0 },
    );

    TOC_ITEMS.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [project]);

  if (!project) {
    return (
      <div className="case-shell" id="pagina-projeto">
        <article className="case-article" aria-labelledby="not-found-title">
          <div className="case-breadcrumb">
            <button type="button" className="case-breadcrumb-back" onClick={onBack}>
              ← projetos
            </button>
            <span>/</span>
            <span className="case-breadcrumb-cat">não encontrado</span>
          </div>

          <h1 id="not-found-title" className="case-title">Projeto não encontrado</h1>
          <p className="case-subtitle">
            O endereço informado não corresponde a um case disponível no portfólio.
          </p>

          <div style={{ marginTop: 28 }}>
            <button type="button" className="yg-primary-pill-btn" onClick={onBack}>
              <span>Voltar aos projetos</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </article>
      </div>
    );
  }

  return (
    <>
      <div className="case-progress-track" aria-hidden="true">
        <div
          className="case-progress-bar"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <div className="case-shell" id="pagina-projeto">
        <article className="case-article" aria-labelledby="case-heading">
          <div className="case-breadcrumb">
            <button type="button" className="case-breadcrumb-back" onClick={onBack}>
              ← projetos
            </button>
            <span>/</span>
            <span className="case-breadcrumb-cat">{project.category.toLowerCase()}</span>
          </div>

          <h1 id="case-heading" className="case-title">
            {project.title}: {project.subtitle}
          </h1>

          <p className="case-subtitle">{project.description}</p>

          <div className="case-meta-row">
            <span>Case {project.number}</span>
            <span>·</span>
            <span>{project.architecture}</span>
          </div>

          {project.technologies.length > 0 && (
            <ul
              ref={chipsRef}
              className="case-tech-chips t-avatar-group"
              aria-label="Tecnologias utilizadas"
              onMouseLeave={() => handleChipShift(null, 'out')}
            >
              {project.technologies.map((tech, index) => (
                <li
                  key={tech}
                  className="yg-tech-chip-with-icon t-avatar"
                  onMouseEnter={() => handleChipShift(index, 'in')}
                >
                  <TechIcon name={tech} size={14} />
                  <span>{tech}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Moldura de pré-visualização com barra inferior estilo artigo do yudiganeko.com */}
          <figure className="case-media-frame">
            <div className="case-media-canvas">
              <img
                src={`/images/projects/${project.slug}.webp`}
                alt={`Interface do projeto ${project.title}`}
                decoding="async"
              />
            </div>
            <figcaption className="case-media-bar">
              <span className="case-media-arch">
                {project.title} — {project.architecture}
              </span>
              {project.repoUrl && (
                <a
                  className="case-repo-pill"
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>GitHub</span>
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (nova aba)</span>
                </a>
              )}
            </figcaption>
          </figure>

          <div className="case-prose">
            <section id="sec-contexto" className="case-section" aria-labelledby="h-contexto">
              <span className="case-section-index">01 · CONTEXTO</span>
              <h2 id="h-contexto" className="case-section-heading">1. O projeto</h2>
              <p>{project.context}</p>
            </section>

            <section id="sec-funcionalidades" className="case-section" aria-labelledby="h-funcionalidades">
              <span className="case-section-index">02 · EXPERIÊNCIA</span>
              <h2 id="h-funcionalidades" className="case-section-heading">2. Funcionalidades</h2>
              <ul className="case-feature-list">
                {project.features.map((feature, index) => (
                  <li key={feature}>
                    <span className="case-feature-num">{String(index + 1).padStart(2, '0')}</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="sec-participacao" className="case-section" aria-labelledby="h-participacao">
              <span className="case-section-index">03 · CONTRIBUIÇÃO</span>
              <h2 id="h-participacao" className="case-section-heading">3. Minha participação</h2>
              <p>{project.participation}</p>
            </section>

            <section id="sec-aprendizados" className="case-section" aria-labelledby="h-aprendizados">
              <span className="case-section-index">04 · PROCESSO</span>
              <h2 id="h-aprendizados" className="case-section-heading">4. Aprendizados</h2>
              <p>{project.learnings}</p>
            </section>

            {project.detailNote && (
              <section id="sec-escopo" className="case-section" aria-labelledby="h-escopo">
                <span className="case-section-index">05 · NOTA</span>
                <h2 id="h-escopo" className="case-section-heading">5. Escopo &amp; transparência</h2>
                <div className="case-note-box">{project.detailNote}</div>
              </section>
            )}
          </div>

          <footer className="case-footer-nav">
            <button type="button" className="case-breadcrumb-back" onClick={onBack}>
              ← todos os projetos
            </button>

            <div className="case-footer-actions">
              <a
                href="/#contato"
                className="yg-inline-highlight"
                onClick={(event) => {
                  event.preventDefault();
                  onContact();
                }}
              >
                entrar em contato
              </a>
              {nextProject && (
                <button
                  type="button"
                  className="case-next-btn"
                  onClick={() => onOpenProject(nextProject.slug)}
                >
                  próximo: {nextProject.title.toLowerCase()} →
                </button>
              )}
            </div>
          </footer>
        </article>

        {/* Sumário lateral direito fixo ("NESTA PÁGINA") */}
        <aside className="case-toc" aria-label="Sumário desta página">
          <span className="case-toc-label">Nesta página</span>
          <ul className="case-toc-list">
            {TOC_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`case-toc-link${activeSection === item.id ? ' is-active' : ''}`}
                  onClick={(event) => {
                    event.preventDefault();
                    document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}
