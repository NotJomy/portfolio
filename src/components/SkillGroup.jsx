export default function SkillGroup({ label, items, lang }) {
  return (
    <div className="skill-group" data-reveal>
      <h3 className="skill-group__label">{label[lang]}</h3>
      <ul className="chips">
        {items.map((item) => (
          <li key={item} className="chip">
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
