import { WorkflowVideos } from "../components/WorkflowVideos"
import { CONTACT_EMAIL } from "../content"
import { portalVideos } from "../workflow-videos"
import { CORTEX_MARK_URL, CORTEX_PATH, CORTEX_PATIENT_URL, CORTEX_WORKFLOWS_PATH } from "./content"
import "./cortex-patient-portal.css"

const visitFeatures = [
  {
    title: "Request an appointment",
    description:
      "Review available times when your practice offers online scheduling. See which requests are pending and which visits are confirmed.",
  },
  {
    title: "Prepare for your visit",
    description:
      "Complete intake and screening forms from your practice. Follow your care team’s check-in instructions before you arrive.",
  },
  {
    title: "Follow your care plan",
    description:
      "Review instructions and action items your care team has shared, so you have a place to check what comes next.",
  },
  {
    title: "Message your care team",
    description:
      "Start or return to a conversation in your portal inbox. On a phone, open one thread at a time and return to the inbox when you’re done.",
  },
]

const recordSections = [
  ["Lab results", "Open reports and the measurements they include."],
  ["Medications and vaccines", "Review the medication and immunization history available to you."],
  ["Vitals and submitted forms", "Find recorded measurements and questionnaire responses."],
  ["Record download", "Save a copy of the available health record in FHIR format."],
]

export function CortexPatientPortal() {
  return (
    <div className="wrap doc-wrap cortex-portal-page">
      <section className="cortex-portal-hero" aria-labelledby="cortex-portal-title">
        <div className="cortex-portal-intro">
          <a className="cortex-portal-brand" href={CORTEX_PATH}>
            <img src={CORTEX_MARK_URL} alt="" width="34" height="34" />
            Cortex EHR
          </a>
          <h1 id="cortex-portal-title">Cortex Patient Portal</h1>
          <p className="lead">
            See your upcoming visits, find the health information your practice shares, and
            keep in touch with your care team.
          </p>
          <div className="hero-actions">
            <a className="btn" href={CORTEX_PATIENT_URL}>
              Open patient portal <span aria-hidden="true">↗</span>
            </a>
            <a className="btn btn-ghost" href="#portal-videos">
              Watch walkthroughs
            </a>
            <a className="btn btn-ghost" href="#portal-access">
              How to get access
            </a>
          </div>
        </div>
        <figure className="cortex-portal-preview">
          <div className="cortex-portal-preview-stage">
            <div className="cortex-portal-desktop">
              <img
                src="/cortex/portal-home.webp"
                width="1440"
                height="840"
                alt="Cortex Patient Portal overview with a confirmed appointment, health record, messages, and care plan."
                fetchPriority="high"
              />
            </div>
            <div className="cortex-portal-phone">
              <img
                src="/cortex/portal-mobile.webp"
                width="390"
                height="615"
                alt="Cortex Patient Portal on a phone, showing health record sections."
              />
            </div>
          </div>
          <figcaption>Product preview with sample data</figcaption>
        </figure>
      </section>

      <WorkflowVideos id="portal-videos" title="Cortex Patient Portal walkthroughs" videos={portalVideos} />

      <section className="cortex-portal-journey" aria-labelledby="cortex-portal-journey-title">
        <div className="cortex-portal-section-intro">
          <h2 id="cortex-portal-journey-title">Before and after your visit</h2>
          <p>
            The portal brings together what you need to prepare for an appointment and follow up with
            your practice afterward.
          </p>
        </div>
        <ul className="cortex-portal-journey-list">
          {visitFeatures.map(({ title, description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="cortex-portal-record" aria-labelledby="cortex-portal-record-title">
        <div className="cortex-portal-section-intro">
          <h2 id="cortex-portal-record-title">Find your health information</h2>
          <p>
            Browse the information shared with your account. If your practice authorizes you to
            help someone with their care, it can grant access to that person’s shared records.
          </p>
        </div>
        <dl className="cortex-portal-record-list">
          {recordSections.map(([title, description]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="portal-access" className="cortex-portal-access" aria-labelledby="cortex-portal-access-title">
        <div>
          <h2 id="cortex-portal-access-title">Get access through your practice</h2>
          <ol>
            <li>Ask your care team for a Cortex Patient Portal invitation.</li>
            <li>Follow the invitation and sign in with the email address your practice invited.</li>
            <li>Ask your practice if you need access to someone else’s record.</li>
          </ol>
        </div>
        <div className="cortex-portal-access-actions">
          <a className="btn" href={CORTEX_PATIENT_URL}>
            Open patient portal <span aria-hidden="true">↗</span>
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`}>Get help with sign-in</a>
        </div>
      </section>

      <p className="cortex-portal-practice-link">
        <span>For clinic teams</span>
        <a href={CORTEX_WORKFLOWS_PATH}>Explore clinician and practice workflows</a>
      </p>
    </div>
  )
}
