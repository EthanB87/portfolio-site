import { LINES } from '../data'
import LineTag from './LineTag'
import Stations from './Stations'

function Line({ line: l, Heading, children }) {
  return (
    <article
      id={l.key === 'websites' ? 'websites' : undefined}
      className={`line-block line-${l.color}${l.lead ? ' lead' : ''}`}
    >
      <div className="line-copy">
        <LineTag color={l.color}>{l.line}</LineTag>
        <Heading className="line-title">{l.title}</Heading>
        <p>{l.short}</p>
        {children?.(l)}
        <p className="line-price">{l.price}</p>
        <a className={l.lead ? 'btn primary' : 'text-link'} href={l.href}>
          {l.linkLabel}
        </a>
      </div>
      <Stations color={l.color} stops={l.stops} />
    </article>
  )
}

// The services as lines: the main one first, then the supporting ones.
// Used on the home page and /services.
export default function Lines({ Heading = 'h3', children }) {
  return (
    <div className="lines">
      {LINES.filter((l) => l.lead).map((l) => (
        <Line key={l.key} line={l} Heading={Heading}>
          {children}
        </Line>
      ))}
      <p className="lines-also">Also available</p>
      {LINES.filter((l) => !l.lead).map((l) => (
        <Line key={l.key} line={l} Heading={Heading}>
          {children}
        </Line>
      ))}
    </div>
  )
}
