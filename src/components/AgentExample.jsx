import { AUTOMATION } from '../data'
import Stations from './Stations'

// A clearly labelled, made-up walkthrough of an AI agent at work. Not a real client.
export default function AgentExample() {
  const e = AUTOMATION.example
  return (
    <figure className="report">
      <figcaption className="report-label">
        <strong>Example.</strong> This business is made up, to show how an agent could work. Yours
        would be built around how you do things.
      </figcaption>
      <div className="report-body">
        <h3>{e.title}</h3>
        <Stations color="charcoal" stops={e.steps} Heading="h4" vertical />
      </div>
    </figure>
  )
}
