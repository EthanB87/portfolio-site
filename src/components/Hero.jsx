import RouteMap from './RouteMap'
import CallButton from './CallButton'

export default function Hero() {
  return (
    <header id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>Hand off the busywork.</h1>
          <p className="lede">
            I'm Ethan Brockman. I build automations and AI agents for businesses in Ontario. They
            answer enquiries, book jobs, chase invoices and keep records up to date, and you
            approve anything important.
          </p>
          <p className="lede">Every project starts with a free consultation.</p>
          <div className="actions">
            <a className="btn primary" href="#consult">
              Book a free consultation
            </a>
            <CallButton />
          </div>
        </div>
        <div className="map-board">
          <RouteMap />
        </div>
      </div>
    </header>
  )
}
