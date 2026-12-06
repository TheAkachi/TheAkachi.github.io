import { GITHUB_URL } from '../content.js';
import { projects } from '../projects.js';
import TechIcon from './TechIcon.jsx';

const SOFT_SKILLS = [
  {
    title: 'Comunicação clara e didática',
    detail: 'Facilidade para explicar ideias, alinhar expectativas com o time e traduzir temas técnicos sem complicar.',
  },
  {
    title: 'Escuta ativa e abertura a feedback',
    detail: 'Encaro code reviews, críticas construtivas e mentoria como o caminho mais rápido para amadurecer como dev.',
  },
  {
    title: 'Trabalho em equipe e empatia',
    detail: 'Vivência lidando com diferentes perfis, apoiando colegas e mantendo um ambiente leve e respeitoso.',
  },
  {
    title: 'Senso de dono e constância',
    detail: 'Organização com prazos, atenção aos detalhes e compromisso para investigar problemas até resolvê-los de verdade.',
  },
];

const HARD_SKILLS = [
  {
    title: 'Front-end & Experiência de Uso',
    detail: 'React, TypeScript, JavaScript (ES6+), HTML5, CSS3, PWAs offline-first, IndexedDB, responsividade e acessibilidade.',
  },
  {
    title: 'Back-end & Segurança',
    detail: 'Node.js, Server-Side Rendering (SSR), APIs HTTP/REST, autenticação segura (sessões HttpOnly, 2FA TOTP) e RBAC.',
  },
  {
    title: 'Banco de Dados & Análise',
    detail: 'PostgreSQL, SQL (modelagem relacional e migrações), além de tratamento e validação de dados com Excel e Power BI.',
  },
  {
    title: 'Ferramentas & Fluxo de Engenharia',
    detail: 'Git, GitHub, Docker, testes automatizados (node:test) e uso consciente de IA como apoio com revisão técnica.',
  },
];

function GitHubIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.67.42.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function OpenCaseIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export default function ProjectsSection({ selectedSlug, onSelect, onOpen }) {
  const activeIndex = Math.max(
    0,
    projects.findIndex((project) => project.slug === selectedSlug),
  );
  const activeProject = projects[activeIndex] ?? projects[0];
  const sideProjects = projects.filter((project) => project.slug !== activeProject.slug);

  function stepCarousel(delta) {
    const nextIndex = (activeIndex + delta + projects.length) % projects.length;
    onSelect(projects[nextIndex].slug);
  }

  return (
    <>
      {/* Seção de Hard e Soft Skills (substituindo "Como estou estudando") */}
      <section className="yg-section" id="skills" aria-labelledby="skills-heading">
        <div className="yg-section-header-center" data-reveal>
          <h2 id="skills-heading" className="yg-section-title">Soft &amp; Hard Skills</h2>
          <p className="yg-section-lead">
            Como me relaciono no dia a dia em equipe e as ferramentas técnicas que utilizo para tirar projetos do papel.
          </p>
        </div>

        <div className="yg-skills-grid">
          {/* Card 1: Soft Skills */}
          <article className="yg-skill-card yg-skill-card-soft" data-reveal style={{ '--reveal-delay': '60ms' }}>
            <div className="yg-study-card-top">
              <span className="yg-study-icon" aria-hidden="true">SS</span>
              <span className="yg-study-badge">Pessoas &amp; Atitude</span>
            </div>

            <h3 className="yg-study-title">Soft Skills — Como somo no time</h3>

            <ul className="yg-skill-list">
              {SOFT_SKILLS.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}:</strong> {item.detail}
                </li>
              ))}
            </ul>

            <div className="yg-study-tags" aria-label="Resumo de soft skills">
              <span>Comunicação</span>
              <span>Empatia</span>
              <span>Proatividade</span>
              <span>Adaptabilidade</span>
              <span>Organização</span>
            </div>
          </article>

          {/* Card 2: Hard Skills */}
          <article className="yg-skill-card yg-skill-card-hard" data-reveal style={{ '--reveal-delay': '140ms' }}>
            <div className="yg-study-card-top">
              <span className="yg-study-icon" aria-hidden="true">HS</span>
              <span className="yg-study-badge">Base Técnica Full Stack</span>
            </div>

            <h3 className="yg-study-title">Hard Skills — O que uso para construir</h3>

            <ul className="yg-skill-list">
              {HARD_SKILLS.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}:</strong> {item.detail}
                </li>
              ))}
            </ul>

            <div className="yg-study-tags" aria-label="Resumo de hard skills">
              {['Node.js', 'React', 'TypeScript', 'PostgreSQL', 'SQL', 'Docker', 'Git'].map((tech) => (
                <span key={tech} className="yg-tech-chip-with-icon">
                  <TechIcon name={tech} size={13} />
                  <b>{tech}</b>
                </span>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* Seção de Projetos Pessoais — Bento Grid Assimétrico */}
      <section className="yg-section" id="projetos" aria-labelledby="projects-heading">
        <div className="yg-section-header-center" data-reveal>
          <h2 id="projects-heading" className="yg-section-title">Projetos pessoais</h2>
          <p className="yg-section-lead">
            Tudo código aberto no{' '}
            <a
              className="yg-inline-highlight"
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              meu GitHub
            </a>
            <a
              className="yg-gh-pill"
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Perfil TheAkachi no GitHub"
            >
              <GitHubIcon />
              <span>@TheAkachi</span>
            </a>
          </p>
        </div>

        <div className="yg-projects-bento" data-reveal style={{ '--reveal-delay': '80ms' }}>
          {/* Card principal com carrossel deslizante */}
          <div className="yg-featured-carousel" aria-roledescription="carrossel" aria-label="Projeto em destaque">
            <div
              className="yg-carousel-track"
              style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
            >
              {projects.map((project) => (
                <div key={project.slug} className="yg-carousel-slide">
                  <img
                    src={`/images/projects/${project.slug}.webp`}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="yg-carousel-shade" aria-hidden="true" />
                </div>
              ))}
            </div>

            <div className="yg-carousel-dots" role="tablist" aria-label="Alternar projeto no carrossel">
              {projects.map((project, index) => (
                <button
                  key={project.slug}
                  type="button"
                  role="tab"
                  aria-selected={index === activeIndex}
                  aria-label={`Destacar ${project.title}`}
                  className={`yg-carousel-dot${index === activeIndex ? ' is-active' : ''}`}
                  onClick={() => onSelect(project.slug)}
                />
              ))}
            </div>

            <button
              type="button"
              className="yg-carousel-arrow yg-carousel-arrow-prev"
              onClick={() => stepCarousel(-1)}
              aria-label="Projeto anterior"
            >
              ‹
            </button>

            <button
              type="button"
              className="yg-carousel-arrow yg-carousel-arrow-next"
              onClick={() => stepCarousel(1)}
              aria-label="Próximo projeto"
            >
              ›
            </button>

            <div className="yg-carousel-content">
              <div className="yg-carousel-info">
                <div className="yg-carousel-meta">
                  <span>{activeProject.number}</span>
                  <span>·</span>
                  <span>{activeProject.category}</span>
                </div>
                <button
                  type="button"
                  className="yg-carousel-title-btn"
                  onClick={() => onOpen(activeProject.slug)}
                >
                  <span>{activeProject.title.toLowerCase()}</span>
                </button>
                <p className="yg-carousel-desc">{activeProject.description}</p>
              </div>

              <div className="yg-carousel-actions">
                {activeProject.repoUrl && (
                  <a
                    className="yg-round-action yg-round-action-ghost"
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Repositório GitHub de ${activeProject.title}`}
                    title="Repositório no GitHub"
                  >
                    <GitHubIcon />
                  </a>
                )}
                <button
                  type="button"
                  className="yg-round-action yg-round-action-solid"
                  onClick={() => onOpen(activeProject.slug)}
                  aria-label={`Abrir página detalhada de ${activeProject.title}`}
                  title="Ler case completo"
                >
                  <OpenCaseIcon />
                </button>
              </div>
            </div>
          </div>

          {/* Coluna direita: os outros 2 projetos empilhados, sempre visíveis */}
          <div className="yg-side-projects">
            {sideProjects.map((project) => (
              <article key={project.slug} className="yg-side-card yg-spotlight">
                <button
                  type="button"
                  className="yg-side-card-banner"
                  onClick={() => onOpen(project.slug)}
                  aria-label={`Abrir página do projeto ${project.title}`}
                >
                  <img
                    src={`/images/projects/${project.slug}.webp`}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </button>

                <div className="yg-side-card-body">
                  <div className="yg-side-card-head">
                    <button
                      type="button"
                      className="yg-side-card-title"
                      onClick={() => onOpen(project.slug)}
                    >
                      {project.title.toLowerCase()}
                    </button>

                    <div className="yg-side-card-links">
                      {project.repoUrl && (
                        <a
                          className="yg-side-card-icon-link"
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`GitHub de ${project.title}`}
                          title="GitHub"
                        >
                          <GitHubIcon />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="yg-side-card-desc">{project.subtitle} — {project.description}</p>

                  <div className="yg-side-card-footer">
                    <span>{project.technologies.slice(0, 3).join(' · ')}</span>
                    <button
                      type="button"
                      className="yg-side-card-open t-learn"
                      onClick={() => onOpen(project.slug)}
                    >
                      <span>ver case</span>
                      <span className="t-learn-chevron" aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                          <path className="t-learn-arm t-learn-arm-top" d="M6 4L10 8" />
                          <path className="t-learn-arm t-learn-arm-bot" d="M10 8L6 12" />
                        </svg>
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
