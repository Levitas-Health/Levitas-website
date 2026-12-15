import { corpusSources } from "../content"

/* Product-style visuals built from type and CSS — crisp at any size,
   no stock imagery. Each scene is the hero visual for its page. */

export function VoiceScene() {
  return (
    <div className="scene-card" role="img" aria-label="Example voice agent call: appointment booked and refill routed to the practice, written to the chart">
      <p className="scene-head">
        <span className="live-dot" aria-hidden="true" />
        Practice line · answered
      </p>
      <div className="wave" aria-hidden="true">
        {[0.5, 0.8, 0.35, 1, 0.6, 0.9, 0.45, 0.75, 0.55, 0.95, 0.4, 0.7, 0.85, 0.5, 0.65, 0.8, 0.45, 0.6].map(
          (h, i) => (
            <i key={i} style={{ transform: `scaleY(${h})`, animationDelay: `${i * 90}ms` }} />
          ),
        )}
      </div>
      <ul className="scene-rows">
        <li>
          <span>Appointment booked</span>
          <span className="cite">Tue 9:40 AM · chart</span>
        </li>
        <li>
          <span>Refill routed to practice inbox</span>
          <span className="cite">amlodipine</span>
        </li>
        <li>
          <span>After-hours message summarised</span>
          <span className="cite">written to chart</span>
        </li>
      </ul>
      <p className="scene-foot">Heard once. Booked, routed, and remembered in the record.</p>
    </div>
  )
}

export function RevenueScene() {
  const steps = [
    { label: "Note signed by the clinician", state: "done", tag: "encounter" },
    { label: "Coding context attached", state: "done", tag: "from the note" },
    { label: "Claim submitted", state: "done", tag: "clean claim" },
    { label: "Payment tracked to the account", state: "next", tag: "payer dependent" },
  ]
  return (
    <div className="scene-card" role="img" aria-label="Example revenue cycle: signed note, coding context attached, claim submitted, payment tracked">
      <p className="scene-head">
        <span className="live-dot" aria-hidden="true" />
        One encounter · signed to settled
      </p>
      <ol className="claim-steps">
        {steps.map((step) => (
          <li key={step.label} className={step.state === "next" ? "is-next" : "is-done"}>
            <span>{step.label}</span>
            <span className="cite">{step.tag}</span>
          </li>
        ))}
      </ol>
      <div className="claim-bar" aria-hidden="true">
        <i />
      </div>
      <p className="scene-foot">Getting paid starts at the signed note — coding carried through from the same encounter.</p>
    </div>
  )
}

export function EvidenceScene() {
  return (
    <div className="scene-card" role="img" aria-label="Example cited copilot answer: drug label pinned, indication answered from the label, sources linked">
      <p className="scene-head">
        <span className="live-dot" aria-hidden="true" />
        Copilot · label pinned
      </p>
      <p className="scene-q">Can I prescribe it for influenza?</p>
      <p className="scene-a">
        Labeled for treatment of acute, uncomplicated influenza A and B in patients
        symptomatic for no more than 48 hours. <span className="cite">1</span>
      </p>
      <p className="scene-a">
        Outside the labeled use? It says so — <span className="cite">2</span>
      </p>
      <div className="scene-sources">
        {corpusSources.slice(0, 3).map((source) => (
          <span key={source.name} className="cite">
            {source.name}
          </span>
        ))}
      </div>
      <p className="scene-foot">Exact-version labels stay pinned. “Can I use this for X?” uses the indications.</p>
    </div>
  )
}

const ehrTiles = ["Epic", "athena", "Cerner", "eCW", "Elation", "MEDITECH", "ModMed", "Practice Fusion"]

export function EhrsScene() {
  return (
    <div className="scene-card" role="img" aria-label="levitas connected to 70 or more EHRs, including Epic, athena, Cerner, eCW, Elation, MEDITECH, ModMed and Practice Fusion">
      <p className="scene-head">
        <span className="live-dot" aria-hidden="true" />
        levitas · connected
      </p>
      <div className="ehr-tiles">
        {ehrTiles.map((name) => (
          <span key={name}>{name}</span>
        ))}
        <span className="ehr-tiles-more">+ 62 more systems</span>
      </div>
      <ul className="scene-rows">
        <li>
          <span>Reads — meds, labs, prior notes</span>
          <span className="cite">chart</span>
        </li>
        <li>
          <span>Writes — the signed note back</span>
          <span className="cite">in your template</span>
        </li>
      </ul>
      <p className="scene-foot">One connection carries the note, voice, and revenue cycle.</p>
    </div>
  )
}
