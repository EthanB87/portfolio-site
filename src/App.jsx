import PageShell from './components/PageShell'
import Hero from './components/Hero'
import Handoffs from './components/Handoffs'
import About from './components/About'
import Lines from './components/Lines'
import Work from './components/Work'
import ConsultSection from './components/ConsultSection'

export default function App() {
  return (
    <PageShell current="home">
      <Hero />
      <section id="hand-off" className="tinted">
        <div className="wrap">
          <h2>What you can hand off</h2>
          <p className="lede">Everyday work an automation or AI agent can take on for you.</p>
          <Handoffs />
        </div>
      </section>
      <section id="services" className="services">
        <div className="wrap">
          <h2>Start with the work that slows you down</h2>
          <p className="lede">Automation is my main line of work. It starts with a free consultation.</p>
          <Lines />
        </div>
      </section>
      <Work />
      <About />
      <ConsultSection />
    </PageShell>
  )
}
