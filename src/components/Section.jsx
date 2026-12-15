export default function Section({ id, title, icon, children, className = '' }) {
  return (
    <section
      className={`section ${className}`.trim()}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="section__head" data-reveal>
        <span className="section__icon" aria-hidden="true">
          {icon}
        </span>
        <h2 className="section__title" id={`${id}-title`}>
          {title}
        </h2>
      </div>
      <div className="section__body">{children}</div>
    </section>
  )
}
