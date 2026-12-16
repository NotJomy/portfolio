import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import Backdrop from './components/Backdrop'
import Header from './components/Header'
import ProjectCard from './components/ProjectCard'
import Section from './components/Section'
import SkillGroup from './components/SkillGroup'
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  FolderIcon,
  GitHubIcon,
  GlobeIcon,
  GraduationIcon,
  LayersIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  PlaneIcon,
  ScissorsIcon,
  SparkIcon,
  UserIcon,
} from './components/Icons'
import {
  education,
  languages,
  profile,
  projects,
  sections,
  skillGroups,
} from './data/cv'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

const STORAGE_KEY = 'cv-lang'
const SUPPORTED = new Set(['es', 'en'])
const PROJECT_MARKS = [<PlaneIcon size={24} />, <ScissorsIcon size={24} />]

function readInitialLang() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (SUPPORTED.has(fromUrl)) return fromUrl

  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (SUPPORTED.has(stored)) return stored
  } catch {
    // Storage can be unavailable (private mode); fall back to Spanish.
  }

  return 'es'
}

export default function App() {
  const [lang, setLang] = useState(readInitialLang)
  const copy = sections[lang]
  const [degree, certificate] = education
  const rootRef = useRef(null)
  const firstRender = useRef(true)

  // Idioma: documento, almacenamiento, URL y meta descripción.
  useLayoutEffect(() => {
    document.documentElement.lang = lang

    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Ignore storage failures; the switch still works for this visit.
    }

    const url = new URL(window.location.href)
    if (lang === 'es') {
      url.searchParams.delete('lang')
    } else {
      url.searchParams.set('lang', lang)
    }
    window.history.replaceState(null, '', url)

    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', copy.description)
  }, [lang, copy.description])

  // Movimiento: intro del hero, revelados al hacer scroll, marquesina y
  // navegación activa. Todo respeta prefers-reduced-motion.
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const onClick = (event) => {
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null
      if (!link || !root.contains(link)) return
      // El enlace de salto usa la navegación nativa para mover el foco.
      if (link.classList.contains('skip-link')) return

      const href = link.getAttribute('href')
      if (!href || href === '#') return

      const target = root.querySelector(href)
      if (!target) return

      event.preventDefault()
      const offset = (root.querySelector('.topbar')?.offsetHeight ?? 88) + 14
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset)

      if (reduceQuery.matches) {
        window.scrollTo(0, top)
      } else {
        gsap.to(window, {
          scrollTo: { y: top, autoKill: true },
          duration: 0.95,
          ease: 'power3.inOut',
        })
      }
      window.history.replaceState(null, '', href)
    }

    root.addEventListener('click', onClick)

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -24',
        end: 'max',
        onToggle: (self) => {
          root.querySelector('.topbar')?.classList.toggle('is-scrolled', self.isActive)
        },
      })

      const links = gsap.utils.toArray('.topnav__link')
      const setActive = (id) => {
        links.forEach((link) => {
          const active = link.getAttribute('href') === `#${id}`
          link.classList.toggle('is-active', active)
          if (active) link.setAttribute('aria-current', 'true')
          else link.removeAttribute('aria-current')
        })
      }

      gsap.utils.toArray('main section[id], footer[id]').forEach((section) => {
        ScrollTrigger.create({
          trigger: section,
          start: 'top 40%',
          end: 'bottom 40%',
          onToggle: (self) => {
            if (self.isActive) {
              // El hero y el pie no tienen enlace propio en la navegación.
              const linked = links.some((link) => link.getAttribute('href') === `#${section.id}`)
              setActive(linked ? section.id : null)
            } else if (links.some((link) => link.classList.contains('is-active') && link.getAttribute('href') === `#${section.id}`)) {
              setActive(null)
            }
          },
        })
      })
    }, root)

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.scroll-progress__bar',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'max',
            scrub: 0.3,
          },
        },
      )

      const card = root.querySelector('[data-hero="card"]')
      const floatTween = gsap.to(card, {
        y: -9,
        duration: 3.8,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        paused: true,
      })

      const intro = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => floatTween.play(),
      })

      intro
        .from('[data-hero="status"]', { y: 16, opacity: 0, duration: 0.5 })
        .from(
          '[data-hero="line"]',
          { yPercent: 118, duration: 0.95, stagger: 0.1, ease: 'power4.out' },
          '-=0.2',
        )
        .from(
          '[data-hero="fade"]',
          { y: 18, opacity: 0, duration: 0.6, stagger: 0.07 },
          '-=0.55',
        )
        .from(
          '[data-hero="card"]',
          { y: 34, opacity: 0, scale: 0.96, duration: 0.85 },
          '-=0.75',
        )
        .from(
          '[data-hero="card-item"]',
          { y: 12, opacity: 0, duration: 0.45, stagger: 0.06 },
          '-=0.5',
        )

      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })

      gsap.utils.toArray('.chips').forEach((list) => {
        gsap.from(list.children, {
          y: 10,
          opacity: 0,
          duration: 0.4,
          stagger: 0.035,
          ease: 'power2.out',
          scrollTrigger: { trigger: list, start: 'top 95%', once: true },
        })
      })
    })

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh())
    }
    const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh())

    return () => {
      cancelAnimationFrame(refreshFrame)
      root.removeEventListener('click', onClick)
      mm.revert()
      ctx.revert()
    }
  }, [])

  // Al cambiar de idioma, un fundido corto del contenido y recálculo de triggers.
  useLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return undefined
    }

    const main = rootRef.current?.querySelector('main')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let tween

    if (main && !reduce) {
      tween = gsap.fromTo(
        main,
        { opacity: 0.35, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
          onComplete: () => ScrollTrigger.refresh(),
        },
      )
    } else {
      ScrollTrigger.refresh()
    }

    return () => {
      tween?.kill()
    }
  }, [lang])

  return (
    <div className="app" ref={rootRef}>
      <a className="skip-link" href="#contenido">
        {copy.skipToContent}
      </a>
      <Backdrop />
      <div className="backdrop-veil" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true">
        <div className="scroll-progress__bar" />
      </div>

      <div className="shell">
        <Header lang={lang} onLangChange={setLang} />

        <main id="contenido" tabIndex={-1}>
          <section className="hero" id="inicio" aria-label={profile.name}>
            <div className="hero__copy">
              <p className="hero__status" data-hero="status">
                <span className="status-dot" aria-hidden="true" />
                {copy.status}
              </p>

              <h1 className="hero__title">
                <span className="hero__line">
                  <span data-hero="line">Jonathan</span>
                </span>
                <span className="hero__line hero__line--accent">
                  <span data-hero="line">Gaviria Ocampo</span>
                </span>
              </h1>

              <p className="hero__role" data-hero="fade">
                {profile.role[lang]}
              </p>

              <p className="hero__focus" data-hero="fade">
                {profile.focus[lang]}
              </p>

              <div className="hero__actions" data-hero="fade">
                <a className="btn btn--primary" href={profile.contact.email.href}>
                  <MailIcon size={17} />
                  <span>{copy.heroCtaPrimary}</span>
                  <ArrowRightIcon size={17} />
                </a>
                <a className="btn btn--ghost" href="#proyectos">
                  <span>{copy.heroCtaSecondary}</span>
                  <ArrowDownIcon size={17} />
                </a>
              </div>

              <ul className="hero__contact" data-hero="fade">
                <li>
                  <a className="contact-link" href={profile.contact.phone.href}>
                    <PhoneIcon size={16} />
                    <span>{profile.contact.phone.label}</span>
                  </a>
                </li>
                <li>
                  <a
                    className="contact-link"
                    href={profile.contact.github.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <GitHubIcon size={16} />
                    <span>{profile.contact.github.label}</span>
                  </a>
                </li>
              </ul>
            </div>

            <aside className="hero-card" data-hero="card" aria-label={copy.cardLabel}>
              <div className="hero-card__glow" aria-hidden="true" />

              <div className="hero-card__top" data-hero="card-item">
                <span className="hero-card__mark" aria-hidden="true">
                  JG
                </span>
                <div>
                  <p className="hero-card__school">{degree.institution}</p>
                  <p className="hero-card__program">{degree.program[lang]}</p>
                </div>
              </div>

              <div className="hero-card__highlight" data-hero="card-item">
                <span className="hero-card__spark" aria-hidden="true">
                  <SparkIcon size={18} />
                </span>
                <div>
                  <p className="hero-card__semester">{degree.status[lang]}</p>
                  <p className="hero-card__period">{degree.period[lang]}</p>
                </div>
              </div>

              <ul className="hero-card__meta">
                <li data-hero="card-item">
                  <PinIcon size={16} />
                  <span>{degree.location}</span>
                </li>
                <li data-hero="card-item">
                  <GraduationIcon size={16} />
                  <span>
                    {certificate.institution} · {certificate.program[lang]} ·{' '}
                    {certificate.period[lang]}
                  </span>
                </li>
                <li data-hero="card-item">
                  <GlobeIcon size={16} />
                  <span>
                    {copy.cardLanguagesLabel}:{' '}
                    {languages
                      .map((language) => `${language.name[lang]} · ${language.level[lang]}`)
                      .join(' / ')}
                  </span>
                </li>
              </ul>
            </aside>
          </section>

          <Section id="perfil" title={copy.profile} icon={<UserIcon size={22} />}>
            <div className="profile">
              <p className="profile__text" data-reveal>
                {profile.summary[lang]}
              </p>
              <div className="profile__languages" data-reveal>
                <h3 className="profile__label">{copy.languages}</h3>
                <ul className="langs">
                  {languages.map((language) => (
                    <li key={language.name.es} className="lang-card">
                      <span className="lang-card__icon" aria-hidden="true">
                        <GlobeIcon size={20} />
                      </span>
                      <span className="lang-card__name">{language.name[lang]}</span>
                      <span className="lang-card__level">{language.level[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Section>

          <Section id="educacion" title={copy.education} icon={<GraduationIcon size={22} />}>
            <div className="edu-list">
              {education.map((entry) => (
                <article key={entry.id} className="edu" data-reveal>
                  <span className="edu__mark" aria-hidden="true">
                    <GraduationIcon size={24} />
                  </span>
                  <div className="edu__main">
                    <h3 className="edu__institution">{entry.institution}</h3>
                    <p className="edu__program">{entry.program[lang]}</p>
                    {entry.detail && (
                      <p className="edu__detail">{entry.detail[lang]}</p>
                    )}
                  </div>
                  <div className="edu__meta">
                    <span className="edu__period">{entry.period[lang]}</span>
                    <span>{entry.location}</span>
                    {entry.status && (
                      <span className="badge">{entry.status[lang]}</span>
                    )}
                    {entry.badge && <span className="badge">{entry.badge[lang]}</span>}
                  </div>
                </article>
              ))}
            </div>
          </Section>

          <Section id="proyectos" title={copy.projects} icon={<FolderIcon size={22} />}>
            <div className="projects">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.name}
                  {...project}
                  lang={lang}
                  mark={PROJECT_MARKS[index]}
                />
              ))}
            </div>
          </Section>

          <Section id="habilidades" title={copy.skills} icon={<LayersIcon size={22} />}>
            <div className="skills">
              {skillGroups.map((group) => (
                <SkillGroup key={group.label.es} {...group} lang={lang} />
              ))}
            </div>
          </Section>
        </main>

        <footer className="footer" id="contacto">
          <div className="footer__cta" data-reveal>
            <h2 className="footer__title">
              {copy.footerTitle.replace(/\?$/, '')}
              <span>?</span>
            </h2>
            <p className="footer__sub">{copy.footerSub}</p>
            <div className="footer__actions">
              <a className="btn btn--primary" href={profile.contact.email.href}>
                <MailIcon size={17} />
                <span>{profile.contact.email.label}</span>
                <ArrowRightIcon size={17} />
              </a>
              <a
                className="btn btn--ghost"
                href={profile.contact.github.href}
                target="_blank"
                rel="noreferrer"
              >
                <GitHubIcon size={17} />
                <span>{profile.contact.github.label}</span>
              </a>
            </div>
          </div>

          <div className="footer__bottom">
            <p>
              © {new Date().getFullYear()} {profile.name}
            </p>
            <p>{copy.footerNote}</p>
            <a className="footer__top" href="#inicio">
              <span>{copy.backToTop}</span>
              <ArrowUpIcon size={15} />
            </a>
          </div>
        </footer>
      </div>
    </div>
  )
}
