import { useState } from "react"
import { brief } from "../content"
import { Spark } from "./Spark"
import { YearRing } from "./YearRing"

const personas = [
  {
    id: "owner",
    label: "I run the practice",
    dek: "Front office, documentation, and revenue on one record. Flat per-clinician pricing, set up around your templates and EHR.",
  },
  {
    id: "clinician",
    label: "I sign the notes",
    dek: "Chart and the patient’s record — mood, diet, activity, vaccines — seen before you prescribe, cited in the note, written back to 70+ EHRs.",
  },
  {
    id: "system",
    label: "I evaluate for a group",
    dek: "Voice, ambient, revenue, and patient app on one record. Pilot small; compare evidence and writeback before committing.",
  },
] as const

type PersonaId = (typeof personas)[number]["id"]

export function Hero() {
  const [persona, setPersona] = useState<PersonaId>("clinician")
  const active = personas.find((item) => item.id === persona) ?? personas[1]

  return (
    <section className="hero hero--center" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-copy hero-copy--center">
          <p className="kicker" data-reveal>
            Healthcare, around the visit
          </p>
          <h1 id="hero-title" data-reveal data-d="1">
            See the year
            <em> before you prescribe.</em>
          </h1>
          <p className="lead" data-reveal data-d="2">
            levitas is the system for the front office, the note, the revenue
            cycle, and the patient between visits.
          </p>

          <div className="persona-picker" data-reveal data-d="3">
            <p className="persona-q" id="persona-q">
              Who&rsquo;s checking in?
            </p>
            <div className="persona-row" role="group" aria-labelledby="persona-q">
              {personas.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={item.id === persona ? "persona persona--active" : "persona"}
                  aria-pressed={item.id === persona}
                  onClick={() => setPersona(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="dek persona-dek" key={active.id}>
              {active.dek}
            </p>
          </div>

          <div className="hero-actions hero-actions--center" data-reveal data-d="4">
            <a className="btn" href="/pilot">
              Request a pilot
            </a>
            <a className="btn btn-ghost" href="/ambient">
              Explore Ambient
            </a>
          </div>
          <p className="hero-compare-link" data-reveal data-d="5">
            <a href="/compare">Compare scribes →</a>
          </p>
          <p className="trust-row" data-reveal data-d="5">
            70+ EHR writeback<span aria-hidden="true">·</span>HIPAA business associate
            agreement<span aria-hidden="true">·</span>SOC 2 program<span aria-hidden="true">·</span>
            $99 flat per clinician
          </p>
        </div>

        <div className="hero-scene" data-reveal data-d="4">
          <YearRing />
          <span className="hero-chip hero-chip--a" aria-hidden="true">Chart · in view</span>
          <span className="hero-chip hero-chip--b" aria-hidden="true">Every line cited</span>
          <span className="hero-chip hero-chip--c" aria-hidden="true">Signed · written back</span>
        </div>

        <aside className="brief-strip" data-reveal data-d="5" aria-label="Example brief a clinician sees before the visit">
          <header className="preview-top">
            <span>Before the visit — example brief</span>
            <span>Primary care · hypertension, type 2 diabetes</span>
          </header>
          <ul className="brief-strip-list">
            {brief.map((row, index) => (
              <li key={row.label}>
                <Spark points={row.points} accent={index === 0} />
                <strong>{row.label}</strong>
                <span>
                  {row.value} <em>{row.span}</em>
                </span>
                <b>{row.why}</b>
              </li>
            ))}
          </ul>
          <p className="preview-foot">
            Home readings, vaccines, diet, and activity sit in the same
            brief. Cited in the note the clinician signs.
          </p>
        </aside>
      </div>
    </section>
  )
}
