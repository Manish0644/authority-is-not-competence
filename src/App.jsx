import React, { useEffect, useRef, useState } from 'react';
import Article, { sectionLinks } from './Article.jsx';

function initialTheme() {
  try {
    return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function Header({ theme, onToggleTheme, progress }) {
  const dark = theme === 'dark';
  return (
    <>
      <div className="progress-track">
        <div id="progress" role="progressbar" aria-label="Reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} style={{ width: progress + '%' }} />
      </div>
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#top" aria-label="Back to top">
            <span className="mark">A<span>≠</span>C</span>
            <span className="brand">AUTHORITY<br />IS NOT COMPETENCE</span>
          </a>
          <div className="header-actions">
            <span className="reading-status">{progress}% read</span>
            <button type="button" className="icon-button" onClick={onToggleTheme} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title="Switch colour theme">
              <span id="themeIcon">{dark ? '☀' : '☾'}</span>{' '}
              <span className="button-text">{dark ? 'Light' : 'Dark'}</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

function Hero({ readTime }) {
  return (
    <section className="hero" aria-labelledby="essay-title">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow"><span /> AN INDEPENDENT PHILOSOPHICAL ESSAY</p>
          <h1 id="essay-title">Authority Is Not<br /><em>Competence.</em></h1>
          <p className="deck">A philosophical critique of corporate hierarchy and the right to govern technical talent.</p>
          <div className="hero-footer"><span>MERIT &amp; LEADERSHIP</span><span className="dot" /><span>{readTime} MIN READ</span></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-frame">
            <div className="art-circle outer" /><div className="art-circle inner" />
            <div className="art-axis x" /><div className="art-axis y" />
            <span className="equation">≠</span><span className="art-caption">AUTHORITY / COMPETENCE</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contents({ activeSection }) {
  return (
    <aside className="contents" aria-label="Essay navigation">
      <p className="label">IN THIS ESSAY</p>
      <nav id="contents">
        {sectionLinks.map(({ id, title }) => (
          <a key={id} href={'#' + id} className={activeSection === id ? 'active' : ''} aria-current={activeSection === id ? 'location' : undefined}>{title}</a>
        ))}
      </nav>
    </aside>
  );
}

export default function App() {
  const [theme, setTheme] = useState(initialTheme);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('policy');
  const [readTime, setReadTime] = useState(6);
  const articleRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch {}
  }, [theme]);

  useEffect(() => {
    const article = articleRef.current;
    if (!article) return;
    const sections = [...article.querySelectorAll('section')];
    const wordCount = sections.map(section => section.textContent.trim()).join(' ').split(/\s+/).length;
    setReadTime(Math.ceil(wordCount / 210));

    let frame = null;
    function update() {
      const bounds = article.getBoundingClientRect();
      const top = bounds.top + window.scrollY;
      const bottom = bounds.bottom + window.scrollY;
      const value = Math.max(0, Math.min(100, Math.round(100 * (window.scrollY - top + 95) / Math.max(1, bottom - top - window.innerHeight + 95))));
      setProgress(value);
      let current = sections[0]?.id || 'policy';
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 180) current = section.id;
      }
      setActiveSection(current);
      frame = null;
    }

    function queue() {
      if (frame === null) frame = requestAnimationFrame(update);
    }

    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    update();
    return () => {
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <Header theme={theme} onToggleTheme={() => setTheme(current => current === 'dark' ? 'light' : 'dark')} progress={progress} />
      <main id="top">
        <Hero readTime={readTime} />
        <div className="article-layout">
          <Contents activeSection={activeSection} />
          <Article articleRef={articleRef} />
        </div>
      </main>
      <footer className="footer"><span>Authority Is Not Competence</span><a href="#top">Back to top</a></footer>
    </>
  );
}
