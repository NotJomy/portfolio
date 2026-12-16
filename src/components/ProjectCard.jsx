import { useRef } from 'react'
import gsap from 'gsap'
import { sections } from '../data/cv'
import { ArrowUpRightIcon, GitHubIcon } from './Icons'

export default function ProjectCard({
  name,
  href,
  team,
  description,
  bullets,
  tech,
  lang,
  mark,
}) {
  const cardRef = useRef(null)
  const copy = sections[lang]

  const handleMove = (event) => {
    const card = cardRef.current
    if (!card || event.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rect = card.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height

    card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
    card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)

    gsap.to(card, {
      rotateX: (0.5 - py) * 3.2,
      rotateY: (px - 0.5) * 3.2,
      transformPerspective: 1100,
      duration: 0.5,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  }

  const handleLeave = () => {
    const card = cardRef.current
    if (!card) return
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.7,
      ease: 'power3.out',
      overwrite: 'auto',
    })
  }

  return (
    <article
      ref={cardRef}
      className="project"
      data-reveal
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <div className="project__top">
        <span className="project__mark" aria-hidden="true">
          {mark}
        </span>
        <div className="project__heading">
          <div className="project__title-row">
            <h3 className="project__name">{name}</h3>
            {team && <span className="project__team">{copy.teamProject}</span>}
          </div>
          <p className="project__desc">{description[lang]}</p>
        </div>
        <a
          className="project__link"
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${copy.viewGithub} — ${name}`}
        >
          <GitHubIcon size={15} />
          <span>{copy.viewGithub}</span>
          <ArrowUpRightIcon size={14} />
        </a>
      </div>

      <ul className="project__bullets">
        {bullets[lang].map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>

      <ul className="chips">
        {tech.map((item) => (
          <li key={item} className="chip">
            {item}
          </li>
        ))}
      </ul>
    </article>
  )
}
