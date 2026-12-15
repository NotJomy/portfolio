import { SparkIcon } from './Icons'

export default function Marquee({ items }) {
  return (
    <div className="marquee" data-marquee>
      <div className="marquee__track">
        <ul className="marquee__group">
          {items.map((item) => (
            <li key={item} className="marquee__item">
              <SparkIcon size={16} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <ul className="marquee__group" aria-hidden="true">
          {items.map((item) => (
            <li key={item} className="marquee__item">
              <SparkIcon size={16} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
