import { useCallback, useEffect, useRef, useState } from 'react';
import AboutSection from './components/AboutSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Hero from './components/Hero.jsx';
import ProjectDetail from './components/ProjectDetail.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import WordHighlightStatement from './components/WordHighlightStatement.jsx';
import { projects } from './projects.js';

function projectFromAddress() {
  return new URLSearchParams(window.location.search).get('projeto');
}

function runViewTransition(callback) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion && typeof document.startViewTransition === 'function') {
    document.startViewTransition(callback);
  } else {
    callback();
  }
}

export default function App() {
  const [projectSlug, setProjectSlug] = useState(projectFromAddress);
  const [selectedSlug, setSelectedSlug] = useState(projectFromAddress() ?? projects[0]?.slug);
  const [activeNav, setActiveNav] = useState(() => (projectFromAddress() ? 'projetos' : 'sobre'));
  const [hoveredNav, setHoveredNav] = useState(null);
  const navRef = useRef(null);
  const pillRef = useRef(null);
  const hasMountedPillRef = useRef(false);

  const openableProjects = projects.filter((project) => !project.isEmpty);
  const currentProject = projectSlug
    ? openableProjects.find((project) => project.slug === projectSlug) ?? null
    : null;
  const currentProjectIndex = currentProject
    ? openableProjects.findIndex((project) => project.slug === currentProject.slug)
    : -1;
  const nextProject = currentProjectIndex >= 0
    ? openableProjects[(currentProjectIndex + 1) % openableProjects.length]
    : null;

  const highlightedNav = hoveredNav ?? activeNav;
  const isProjectView = Boolean(projectSlug);

  // Move a pílula terracota continuamente entre os itens (padrão 16-tabs-sliding).
  const moveNavPill = useCallback((targetKey, animate) => {
    const bar = navRef.current;
    const pill = pillRef.current;
    if (!bar || !pill || !targetKey) return;
    const tab = bar.querySelector(`[data-nav="${targetKey}"]`);
    if (!tab) return;

    if (!animate) {
      const prev = pill.style.transition;
      pill.style.transition = 'none';
      pill.style.transform = `translateX(${tab.offsetLeft}px)`;
      pill.style.width = `${tab.offsetWidth}px`;
      pill.style.opacity = '1';
      void pill.offsetWidth;
      pill.style.transition = prev;
    } else {
      pill.style.transform = `translateX(${tab.offsetLeft}px)`;
      pill.style.width = `${tab.offsetWidth}px`;
      pill.style.opacity = '1';
    }
  }, []);

  useEffect(() => {
    const shouldAnimate = hasMountedPillRef.current;
    moveNavPill(highlightedNav, shouldAnimate);
    hasMountedPillRef.current = true;
  }, [highlightedNav, moveNavPill, isProjectView]);

  useEffect(() => {
    const bar = navRef.current;
    if (!bar) return undefined;

    const snapCurrent = () => moveNavPill(hoveredNav ?? activeNav, false);
    const resizeObserver = new ResizeObserver(snapCurrent);
    resizeObserver.observe(bar);
    window.addEventListener('resize', snapCurrent);
    document.fonts?.ready?.then(snapCurrent);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', snapCurrent);
    };
  }, [activeNav, hoveredNav, moveNavPill]);

  useEffect(() => {
    if (projectSlug) {
      document.title = currentProject
        ? `${currentProject.title} — Pedro Siqueira`
        : 'Projeto não encontrado — Pedro Siqueira';
    } else {
      document.title = 'Pedro Siqueira — Full Stack Developer';
    }
  }, [currentProject, projectSlug]);

  useEffect(() => {
    if (projectSlug || !window.location.hash) return undefined;
    const targetId = window.location.hash.slice(1);
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'instant' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [projectSlug]);

  useEffect(() => {
    function syncAddress() {
      const nextSlug = projectFromAddress();
      setProjectSlug(nextSlug);
      if (nextSlug) setSelectedSlug(nextSlug);
      else if (window.history.state?.selectedProject) setSelectedSlug(window.history.state.selectedProject);

      window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
        if (nextSlug) window.scrollTo({ top: 0, behavior: 'instant' });
        else if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
        else window.scrollTo({ top: 0, behavior: 'instant' });
      }));
    }

    window.addEventListener('popstate', syncAddress);
    return () => window.removeEventListener('popstate', syncAddress);
  }, []);

  useEffect(() => {
    if (projectSlug) {
      setActiveNav('projetos');
      return undefined;
    }

    const sectionToNav = {
      inicio: 'sobre',
      skills: 'sobre',
      projetos: 'projetos',
      trajetoria: 'trajetoria',
      contato: 'contato',
    };
    const sectionIds = Object.keys(sectionToNav);
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(sectionToNav[entry.target.id] ?? 'sobre');
          }
        });
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) sectionObserver.observe(element);
    });

    const revealNodes = Array.from(document.querySelectorAll('[data-reveal]'));
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      revealNodes.forEach((node) => node.classList.add('is-revealed'));
      return () => sectionObserver.disconnect();
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' },
    );

    revealNodes.forEach((node) => revealObserver.observe(node));

    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, [projectSlug]);

  function openProject(slug) {
    window.history.scrollRestoration = 'manual';
    const address = new URL(window.location.href);
    address.searchParams.set('projeto', slug);
    address.hash = '';
    window.history.pushState({ projectSlug: slug, selectedProject: slug }, '', `${address.pathname}${address.search}`);
    runViewTransition(() => {
      setSelectedSlug(slug);
      setProjectSlug(slug);
    });
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'instant' })));
  }

  function navigateToSection(sectionId) {
    window.history.scrollRestoration = 'manual';
    const address = new URL(window.location.href);
    address.searchParams.delete('projeto');
    address.hash = sectionId || '';
    window.history.pushState(
      { selectedProject: selectedSlug },
      '',
      `${address.pathname}${address.search}${address.hash}`,
    );

    if (isProjectView) {
      runViewTransition(() => {
        setProjectSlug(null);
      });
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (sectionId) document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
          else window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
    } else if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleSurfacePointerMove(event) {
    const surface = event.target.closest('.yg-spotlight');
    if (!surface) return;
    const rect = surface.getBoundingClientRect();
    surface.style.setProperty('--spot-x', `${(event.clientX - rect.left).toFixed(1)}px`);
    surface.style.setProperty('--spot-y', `${(event.clientY - rect.top).toFixed(1)}px`);
  }

  return (
    <>
      <a className="skip-link" href={isProjectView ? '#pagina-projeto' : '#inicio'}>
        Pular para o conteúdo
      </a>

      <a
        className="brand-mark"
        href="/"
        aria-label="Pedro Siqueira (Akachi) — início"
        onClick={(event) => {
          event.preventDefault();
          setActiveNav('sobre');
          navigateToSection('');
        }}
      >
        <span className="brand-mark-top">pedro</span>
        <span className="brand-mark-bottom">akachi</span>
      </a>

      {!isProjectView && (
        <a
          className="top-announcement-pill"
          href="/#contato"
          onClick={(event) => {
            event.preventDefault();
            setActiveNav('contato');
            navigateToSection('contato');
          }}
        >
          <span className="top-announcement-dot" aria-hidden="true" />
          <span>
            Disponível para estágio &amp; júnior Full Stack ·{' '}
            <span className="top-announcement-accent">conversar →</span>
          </span>
        </a>
      )}

      <nav
        ref={navRef}
        className="top-pill-nav t-tabs"
        aria-label="Navegação principal"
        onPointerLeave={() => setHoveredNav(null)}
      >
        <span ref={pillRef} className="t-tabs-pill" aria-hidden="true" />
        {[
          { key: 'sobre', label: 'sobre', target: 'inicio' },
          { key: 'projetos', label: 'projetos', target: 'projetos' },
          { key: 'trajetoria', label: 'trajetória', target: 'trajetoria' },
          { key: 'contato', label: 'contato', target: 'contato' },
        ].map((item) => (
          <a
            key={item.key}
            data-nav={item.key}
            href={`/#${item.target}`}
            aria-current={activeNav === item.key ? 'true' : undefined}
            className={`top-pill-link t-tab${highlightedNav === item.key ? ' is-highlighted' : ''}`}
            onPointerEnter={() => setHoveredNav(item.key)}
            onFocus={() => setHoveredNav(item.key)}
            onBlur={() => setHoveredNav(null)}
            onClick={(event) => {
              event.preventDefault();
              setActiveNav(item.key);
              navigateToSection(item.target);
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <main onPointerMove={handleSurfacePointerMove}>
        {isProjectView ? (
          <ProjectDetail
            project={currentProject}
            nextProject={nextProject}
            onBack={() => navigateToSection('projetos')}
            onOpenProject={openProject}
            onContact={() => navigateToSection('contato')}
          />
        ) : (
          <div className="home-shell">
            <Hero
              onContact={() => navigateToSection('contato')}
              onExploreProjects={() => navigateToSection('projetos')}
            />
            <ProjectsSection
              selectedSlug={selectedSlug}
              onSelect={setSelectedSlug}
              onOpen={openProject}
            />
            <WordHighlightStatement />
            <AboutSection />
            <ContactSection />
          </div>
        )}
      </main>
    </>
  );
}
