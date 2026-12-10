import { useEffect, useState } from 'react'
import { content } from './content.js'
import Waitlist from './components/Waitlist.jsx'
import runningWinter from './assets/running-winter.svg'
import './App.css'

const THEME_STORAGE_KEY = 'theme'
const SNOWFLAKE_COUNT = 42
const SNOWFLAKES = Array.from(
  { length: SNOWFLAKE_COUNT },
  (_, index) => ({
    left: (index * 47 + 7) % 100,
    size: 4 + (index % 5) * 2,
    duration: 10 + (index % 8) * 1.2,
    delay: -((index * 0.63) % 14),
    opacity: 0.35 + (index % 4) * 0.14,
    driftStart: ((index % 7) - 3) * 8,
    driftMid: ((index % 9) - 4) * 12,
    driftEnd: ((index % 5) - 2) * 20,
  }),
)

function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY)
    if (savedTheme === 'dark' || savedTheme === 'light') {
      return savedTheme
    }
  } catch {
    // Storage can be unavailable in private browsing or restricted contexts.
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function Icon({ name }) {
  const icons = {
    bulb: (
      <path d="M9 18h6M10 22h4M8.2 14.6A7 7 0 1 1 15.8 14.6c-.8.7-1.2 1.5-1.3 2.4h-5c-.1-.9-.5-1.7-1.3-2.4Z" />
    ),
    school: (
      <path d="m3 10 9-5 9 5-9 5-9-5Zm4 2.5V17c0 1.7 2.2 3 5 3s5-1.3 5-3v-4.5M21 10v6" />
    ),
    clock: (
      <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-14v5l3 2" />
    ),
  }

  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  )
}

function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {SNOWFLAKES.map((flake, index) => (
        <span
          className="snowflake"
          key={index}
          style={{
            '--snow-left': `${flake.left}%`,
            '--snow-size': `${flake.size}px`,
            '--snow-duration': `${flake.duration}s`,
            '--snow-delay': `${flake.delay}s`,
            '--snow-opacity': flake.opacity,
            '--snow-drift-start': `${flake.driftStart}px`,
            '--snow-drift-mid': `${flake.driftMid}px`,
            '--snow-drift-end': `${flake.driftEnd}px`,
          }}
        />
      ))}
    </div>
  )
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const isDark = theme === 'dark'

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Keep the in-memory theme when storage is unavailable.
    }
  }, [theme])

  function toggleTheme() {
    setTheme((currentTheme) =>
      currentTheme === 'dark' ? 'light' : 'dark',
    )
  }

  return (
    <div className="site-shell">
      <Snowfall />
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top">
            {content.serviceName}
          </a>
          <div className="header-actions">
            <nav aria-label={content.header.navLabel}>
              <ul className="nav-links">
                {content.header.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <button
              className="theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark
                  ? content.header.themeToggle.light
                  : content.header.themeToggle.dark
              }
              aria-pressed={isDark}
            >
              <span aria-hidden="true">{isDark ? '☀' : '☾'}</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section" id="top">
          <div className="hero-copy">
            <p className="eyebrow">{content.hero.eyebrow}</p>
            <h1>{content.hero.title}</h1>
            <p className="hero-description">{content.hero.description}</p>
            <a className="button button-primary" href={content.hero.ctaHref}>
              {content.hero.cta}
              <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <img
              className="running-figure"
              src={runningWinter}
              alt=""
            />
            <div className="hero-note hero-note-top">
              <span className="note-dot" />
              <span />
            </div>
            <div className="hero-note hero-note-bottom">
              <span className="note-dot" />
              <span />
            </div>
          </div>
        </section>

        <section className="section section-services" id={content.services.id}>
          <div className="section-heading">
            <p className="eyebrow">{content.header.links[0].label}</p>
            <h2>{content.services.title}</h2>
            <p>{content.services.description}</p>
          </div>
          <div className="service-grid">
            {content.services.items.map((item) => (
              <article className="service-card" key={item.title}>
                <div className="service-icon">
                  <Icon name={item.icon} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="section section-how"
          id={content.howItWorks.id}
        >
          <div className="section-heading">
            <p className="eyebrow">{content.header.links[1].label}</p>
            <h2>{content.howItWorks.title}</h2>
            <p>{content.howItWorks.description}</p>
          </div>
          <ol className="steps-list">
            {content.howItWorks.steps.map((step, index) => (
              <li key={step.title}>
                <span className="step-number">{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section final-section" id={content.finalCta.id}>
          <h2>{content.finalCta.title}</h2>
          <p>{content.finalCta.description}</p>
          <a className="button button-primary" href={content.finalCta.ctaHref}>
            {content.finalCta.cta}
            <span aria-hidden="true">→</span>
          </a>
        </section>

        <Waitlist />
      </main>

      <footer>
        <p>{content.footer.copyright}</p>
      </footer>
    </div>
  )
}

export default App
