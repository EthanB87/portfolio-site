import { AUTOMATION } from '../data'
import PageShell from '../components/PageShell'
import PageHero from '../components/PageHero'
import Stations from '../components/Stations'
import Handoffs from '../components/Handoffs'
import AgentExample from '../components/AgentExample'
import Faq from '../components/Faq'
import ConsultSection from '../components/ConsultSection'

export default function AiAutomation() {
  return (
    <PageShell current="services">
      <PageHero
        color="charcoal"
        line="Automate"
        title="Business automation that does the busywork."
        actions={
          <>
            <a className="btn primary" href="#consult">
              Book a free consultation
            </a>
            <a className="btn" href="#example">
              See an example
            </a>
          </>
        }
      >
        <p>
          I build automations and AI agents that handle the repetitive work in your business, from
          the first enquiry to the final invoice. You approve anything important, and you get a
          fixed price before any work starts.
        </p>
      </PageHero>

      <section id="hand-off">
        <div className="wrap">
          <h2>What you can hand off</h2>
          <p className="lede">Some common places to start. If a task repeats, it's worth asking about.</p>
          <Handoffs />
        </div>
      </section>

      <section id="example" className="tinted">
        <div className="wrap split">
          <div>
            <h2>What an AI agent does</h2>
            <div className="prose agent-intro">
              {AUTOMATION.agent.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <AgentExample />
        </div>
      </section>

      <section id="what-i-do">
        <div className="wrap">
          <h2>What I do</h2>
          <div className="offers">
            {AUTOMATION.offers.map((o) => (
              <div key={o.title} className="offer">
                <h3>{o.title}</h3>
                <p>{o.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="who" className="tinted">
        <div className="wrap split">
          <h2>Who it's for</h2>
          <ul className="ticks big">
            {AUTOMATION.who.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="how">
        <div className="wrap">
          <h2>How it works</h2>
          <Stations color="charcoal" stops={AUTOMATION.steps} />
        </div>
      </section>

      <Faq items={AUTOMATION.faq} />

      <ConsultSection intro="Tell me which tasks keep eating your week. A few lines is enough. There's no cost and no obligation, and you'll get a fixed price before any work starts." />
    </PageShell>
  )
}
