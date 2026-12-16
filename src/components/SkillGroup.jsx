export default function SkillGroup({ label, items, lang }) {
  return (
    <div className="skill-group" data-reveal>
      <h3 className="skill-group__label">{label[lang]}</h3>
      <ul className="chips">
        {items.map((item) => {
          const text = typeof item === 'string' ? item : item[lang]
          return (
            <li key={text} className="chip">
              {text}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
