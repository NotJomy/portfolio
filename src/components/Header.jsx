import { profile, sections } from '../data/cv'
import { DownloadIcon } from './Icons'
import LanguageSwitch from './LanguageSwitch'

const NAV = [
  ['profile', 'perfil'],
  ['education', 'educacion'],
  ['projects', 'proyectos'],
  ['skills', 'habilidades'],
  ['interests', 'intereses'],
  ['languages', 'idiomas'],
]

export default function Header({ lang, onLangChange }) {
  const copy = sections[lang]
  const { name, role } = profile

  return (
    <header className="topbar">
      <div className="topbar__inner">
        <a className="brand" href="#inicio" aria-label={`${name} — ${copy.backToTop}`}>
          <span className="brand__mark" aria-hidden="true">
            JG
          </span>
          <span className="brand__text">
            <span className="brand__name">{name}</span>
            <span className="brand__role">{role[lang]}</span>
          </span>
        </a>

        <nav className="topnav" aria-label={copy.menuLabel}>
          {NAV.map(([key, id]) => (
            <a key={id} className="topnav__link" href={`#${id}`} data-nav={id}>
              {copy.nav[key]}
            </a>
          ))}
        </nav>

        <div className="topbar__actions">
          <LanguageSwitch
            lang={lang}
            onChange={onLangChange}
            label={copy.languageSwitch}
          />
          <button
            type="button"
            className="btn btn--pill"
            onClick={() => window.print()}
            aria-label={copy.printAria}
          >
            <DownloadIcon size={16} />
            <span className="btn__label">{copy.downloadPdf}</span>
          </button>
        </div>
      </div>
    </header>
  )
}
