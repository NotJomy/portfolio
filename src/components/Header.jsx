import { profile, sections } from '../data/cv'
import { GitHubIcon, MailIcon, PhoneIcon } from './Icons'
import LanguageSwitch from './LanguageSwitch'

export default function Header({ lang, onLangChange }) {
  const { name, role, contact } = profile

  return (
    <header className="header">
      <div className="header__top">
        <h1 className="header__name">{name}</h1>
        <LanguageSwitch
          lang={lang}
          onChange={onLangChange}
          label={sections[lang].languageSwitch}
        />
      </div>
      <p className="header__role">{role[lang]}</p>
      <ul className="contact">
        <li>
          <a className="contact__link" href={contact.phone.href}>
            <PhoneIcon />
            <span>{contact.phone.label}</span>
          </a>
        </li>
        <li>
          <a className="contact__link" href={contact.email.href}>
            <MailIcon />
            <span>{contact.email.label}</span>
          </a>
        </li>
        <li>
          <a
            className="contact__link"
            href={contact.github.href}
            target="_blank"
            rel="noreferrer"
          >
            <GitHubIcon />
            <span>{contact.github.label}</span>
          </a>
        </li>
      </ul>
    </header>
  )
}
