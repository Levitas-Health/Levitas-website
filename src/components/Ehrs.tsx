const systems = [
  "athena",
  "eCW",
  "AdvancedMD",
  "Kareo",
  "Kipu",
  "Elation",
  "Epic",
  "MEDITECH Expanse",
  "ModMed",
  "Cerner",
  "TherapyNotes",
  "WebPT",
  "Practice Fusion",
  "DrChrono",
  "Prognosis",
  "Phoenix",
  "Onco",
  "iKnowMed",
]

export function Ehrs() {
  return (
    <section id="ehrs" className="ehrs" aria-labelledby="ehr-title">
      <div className="wrap" data-reveal>
        <p className="kicker">Integrations</p>
        <div className="ehr-stat">
          <span>70+</span>
          <h2 id="ehr-title">EHRs. The note goes back to the chart they already sign.</h2>
        </div>
        <p className="ehr-lead">
          Practices stay on the record system they run — including legacy systems that
          never published a clean API.
        </p>
        <p className="hero-actions">
          <a className="btn btn-ghost" href="/ehrs">
            See how integration works
          </a>
        </p>
      </div>
      <p className="wrap ehr-include">Including</p>
      <div className="ehr-banner" aria-label="EHRs in the integration set">
        <div className="ehr-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {systems.map((name) => (
                <li key={`${copy}-${name}`}>{name}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
