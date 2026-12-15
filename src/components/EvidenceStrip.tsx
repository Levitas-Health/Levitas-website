import { corpusSources } from "../content"

export function EvidenceStrip() {
  return (
    <section id="evidence" className="ambient-deep" aria-labelledby="evidence-title">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">Evidence, in the open</p>
          <h2 id="evidence-title">
            Behind the note, <em>a clinical evidence engine.</em>
          </h2>
          <p>
            The copilot answers from public medical sources — linked below — and cites
            them at the point of use.
          </p>
        </header>

        <div className="source-logos source-logos--small" data-reveal aria-label="Clinical evidence sources">
          {corpusSources.map((source) => (
            <a
              key={source.name}
              href={source.link}
              target="_blank"
              rel="noreferrer"
              aria-label={source.name}
              title={source.name}
            >
              <img src={source.logo} alt={source.name} loading="lazy" />
            </a>
          ))}
        </div>

        <p className="hero-actions" data-reveal>
          <a className="btn btn-ghost" href="/evidence">
            How the evidence engine works
          </a>
        </p>
      </div>
    </section>
  )
}
