import { useEffect, useState } from 'react'
import Header from './components/Header'
import ProjectCard from './components/ProjectCard'
import Section from './components/Section'
import SkillGroup from './components/SkillGroup'
import {
  education,
  interests,
  languages,
  profile,
  projects,
  sections,
  skillGroups,
} from './data/cv'

const STORAGE_KEY = 'cv-lang'
const SUPPORTED = new Set(['es', 'en'])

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

  useEffect(() => {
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

  return (
    <div className="page">
      <Header lang={lang} onLangChange={setLang} />

      <main>
        <Section title={copy.profile}>
          <p className="profile">{profile.summary[lang]}</p>
        </Section>

        <Section title={copy.education}>
          <article className="card education">
            <div className="education__main">
              <h3 className="education__institution">{education.institution}</h3>
              <p className="education__program">{education.program[lang]}</p>
            </div>
            <div className="education__meta">
              <span className="education__period">{education.period[lang]}</span>
              <span>{education.location}</span>
              <span className="badge">{education.semester[lang]}</span>
            </div>
          </article>
        </Section>

        <Section title={copy.projects}>
          <div className="projects">
            {projects.map((project) => (
              <ProjectCard key={project.name} {...project} lang={lang} />
            ))}
          </div>
        </Section>

        <Section title={copy.skills}>
          <div className="skills">
            {skillGroups.map((group) => (
              <SkillGroup key={group.label.es} {...group} lang={lang} />
            ))}
          </div>
        </Section>

        <Section title={copy.interests}>
          <ul className="chips">
            {interests[lang].map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
        </Section>

        <Section title={copy.languages}>
          <ul className="languages">
            {languages.map((language) => (
              <li key={language.name.es} className="language">
                <span className="language__name">{language.name[lang]}</span>
                <span className="language__level">{language.level}</span>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
      </footer>
    </div>
  )
}
