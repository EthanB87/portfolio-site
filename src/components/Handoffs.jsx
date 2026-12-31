import { AUTOMATION } from '../data'

// Everyday work a business can hand to an automation or AI agent. Used on the home page
// and the automation page.
export default function Handoffs() {
  return (
    <div className="offers handoffs">
      {AUTOMATION.handoffs.map((h) => (
        <div key={h.title} className="offer">
          <h3>{h.title}</h3>
          <p>{h.body}</p>
        </div>
      ))}
    </div>
  )
}
