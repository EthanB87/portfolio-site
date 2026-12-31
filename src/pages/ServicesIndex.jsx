import { WEBSITE_FEATURES } from '../data'
import PageShell from '../components/PageShell'
import PageHero from '../components/PageHero'
import Lines from '../components/Lines'
import ConsultSection from '../components/ConsultSection'

export default function ServicesIndex() {
  return (
    <PageShell current="services">
      <PageHero
        title="What I can take off your plate."
        actions={
          <a className="btn primary" href="#consult">
            Book a free consultation
          </a>
        }
      >
        <p>
          My main work is automating repetitive jobs for businesses in Ontario. I also build websites
          and help you get found when people ask AI who to call. Not sure what you need? That's what
          the free consultation is for.
        </p>
      </PageHero>

      <section className="services" aria-label="Services">
        <div className="wrap">
          <Lines Heading="h2">
            {(l) =>
              l.key === 'websites' && (
                <ul className="ticks">
                  {WEBSITE_FEATURES.map((f) => (
                    <li key={f.title}>
                      <b>{f.title}.</b> {f.body}
                    </li>
                  ))}
                </ul>
              )
            }
          </Lines>
        </div>
      </section>

      <ConsultSection />
    </PageShell>
  )
}
