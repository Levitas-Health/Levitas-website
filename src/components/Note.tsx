import { useState } from "react"
import { AMBIENT_MARK_URL, AMBIENT_URL } from "../content"
import { ambientVideos, selectWorkflowVideos } from "../workflow-videos"
import { WorkflowShowcase } from "./WorkflowShowcase"

const sections = ["history", "htn", "dm", "mood", "prevention"] as const
const noteReviewDemos = selectWorkflowVideos(ambientVideos, "ambient-review")

type SectionId = (typeof sections)[number]

export function Note() {
  const [approved, setApproved] = useState<Partial<Record<SectionId, boolean>>>({})
  const allApproved = sections.every((id) => approved[id])

  function toggle(id: SectionId) {
    setApproved((current) => ({ ...current, [id]: !current[id] }))
  }

  return (
    <section id="note" className="note-section" aria-labelledby="note-title">
      <div className="wrap note-grid">
        <div className="note-intro" data-reveal>
          <p className="product-logo-label product-logo-label--name">
            <img src={AMBIENT_MARK_URL} alt="" width="36" height="36" />
            Levitas Ambient
          </p>
          <h2 id="note-title">The page they actually sign.</h2>
          <p>
            The draft follows the practice's template. The year shows up in
            the note, beside the sentence it supports, with linked evidence.
            The clinician verifies and approves each section, then signs.
            levitas writes the result back to the EHR.
          </p>
          <p className="hero-actions">
            <a className="btn" href={AMBIENT_URL}>
              Open the ambient solution
            </a>
          </p>
          <WorkflowShowcase id="home-ambient-demo" videos={noteReviewDemos} libraryHref="/ambient#ambient-videos" />
          <ul className="ambient-points">
            <li>
              <strong>Linked evidence.</strong>
              A line that uses the chart or the year links to the entry, lab,
              or record entry it came from.
            </li>
            <li>
              <strong>Section approval.</strong>
              The clinician verifies and approves each section of the template.
              The note is ready to sign once those sections are approved.
            </li>
            <li>
              <strong>Unlimited custom templates.</strong>
              A practice can keep as many templates as it uses. levitas
              drafts into that structure, section by section.
            </li>
          </ul>
          <div className="copilot">
            <p className="kicker">Copilot · example</p>
            <blockquote>
              <p>How has his sleep changed since we started sertraline?</p>
              <footer>
                Down about 40 minutes a night over five weeks. Cited to the
                sleep record and the medication start in the chart.
              </footer>
            </blockquote>
            <blockquote>
              <p>Summarize her last year.</p>
              <footer>
                Conditions, medications, labs, and device trends — each line
                tied to a chart entry or a reading.
              </footer>
            </blockquote>
          </div>
        </div>

        <article className="paper" data-reveal data-d="1" aria-label="Example progress note">
          <header className="paper-top">
            <span>Example · custom template</span>
            <span>Primary care</span>
          </header>
          <h3>Progress note</h3>
          <p className="paper-kicker">Follow-up · blood pressure and mood</p>

          <section className="note-block">
            <div className="note-block-head">
              <h4>History</h4>
              <Approve id="history" approved={approved.history} onToggle={toggle} />
            </div>
            <p>
              Here for follow-up. Sleep has been lighter since the dose change.
              Taking amlodipine as prescribed. Walking less on short-sleep weeks.
            </p>
          </section>

          <section className="note-block">
            <div className="note-block-head">
              <h4>Hypertension</h4>
              <Approve id="htn" approved={approved.htn} onToggle={toggle} />
            </div>
            <p>
              Blood pressure averaging 128/78 at the last two visits, down from
              146/92 last quarter. Continue current dose. Recheck in 4 weeks.
            </p>
            <p className="cite">Office readings · Chart: amlodipine started 12 Mar</p>
          </section>

          <section className="note-block">
            <div className="note-block-head">
              <h4>Type 2 diabetes</h4>
              <Approve id="dm" approved={approved.dm} onToggle={toggle} />
            </div>
            <p>
              Fasting glucose trending down since the last visit. Diet log
              shows fewer late meals. Continue current plan.
            </p>
            <p className="cite">Lab results · Patient app, diet</p>
          </section>

          <section className="note-block">
            <div className="note-block-head">
              <h4>Mood</h4>
              <Approve id="mood" approved={approved.mood} onToggle={toggle} />
            </div>
            <p>
              Weekday anxiety scores higher. Sleep down about 40 minutes a
              night since sertraline was started. Discussed timing of the dose.
              Patient will keep the daily log.
            </p>
            <p className="cite">Patient log · Chart: sertraline</p>
          </section>

          <section className="note-block">
            <div className="note-block-head">
              <h4>Prevention</h4>
              <Approve id="prevention" approved={approved.prevention} onToggle={toggle} />
            </div>
            <p>
              Vaccines current. Activity and calories reviewed with the patient
              and tied to the weeks sleep was short.
            </p>
            <p className="cite">Patient app · daily log</p>
          </section>

          <footer className="sign">
            <span>
              {allApproved
                ? "All sections approved"
                : `${sections.filter((id) => approved[id]).length} of ${sections.length} approved`}
            </span>
            <span className="sign-line" aria-hidden="true" />
            <button type="button" className="btn sign-btn" disabled={!allApproved}>
              {allApproved ? "Ready to sign" : "Sign"}
            </button>
          </footer>
        </article>
      </div>
    </section>
  )
}

function Approve({
  id,
  approved,
  onToggle,
}: {
  id: SectionId
  approved: boolean | undefined
  onToggle: (id: SectionId) => void
}) {
  return (
    <button
      type="button"
      className={approved ? "approve on" : "approve"}
      aria-pressed={Boolean(approved)}
      onClick={() => onToggle(id)}
    >
      {approved ? "✓ Approved" : "Verify"}
    </button>
  )
}
