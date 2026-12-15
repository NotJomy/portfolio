export default function ProjectCard({ name, description, bullets, tech, lang }) {
  return (
    <article className="card project">
      <h3 className="project__name">{name}</h3>
      <p className="project__description">{description[lang]}</p>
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
