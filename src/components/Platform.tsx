import { chapters, flow } from "../content"

const teasers: Record<string, string> = {
  voice: "The practice line, answered — booked, routed, remembered.",
  ambient: "The note, with linked evidence and a cited copilot.",
  revenue: "Coding context carried from the signed note.",
  care: "Mood, medications, prevention — the year between visits.",
}

export function Platform() {
  return (
    <section id="platform" className="platform" aria-labelledby="platform-title">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">The platform</p>
          <h2 id="platform-title">One company. Four rooms of the practice.</h2>
          <p>
            Front office, documentation, back office, and patient care share
            one record. Meet each room on the platform page.
          </p>
        </header>

        <div className="teaser-grid">
          {chapters.map((chapter, index) => (
            <a
              className="feature-card platform-card"
              key={chapter.id}
              href={chapter.id === "ambient" ? "/ambient" : chapter.id === "care" ? "/patients" : chapter.id === "voice" ? "/voice" : "/revenue"}
              data-reveal
              data-d={index + 1}
            >
              <p className="tool-where">
                {chapter.n} · {chapter.kicker}
              </p>
              <h3>{chapter.title}</h3>
              <p>{teasers[chapter.id]}</p>
              <span className="card-link">Explore →</span>
            </a>
          ))}
        </div>

        <ol className="flow" aria-label="How a patient moves through levitas">
          {flow.map((step, index) => (
            <li key={step} data-reveal data-d={index}>
              <span>0{index + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
