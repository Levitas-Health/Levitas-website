import { WorkflowShowcase } from "../components/WorkflowShowcase"
import { WorkflowVideos } from "../components/WorkflowVideos"
import { CONTACT_EMAIL } from "../content"
import { portalVideos, selectWorkflowVideos } from "../workflow-videos"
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
      "Complete intake and screening forms from your practice. If your practice supports a connected health app, review its information before sending your check-in.",
  },
]

const careFeatures = [
  {
    title: "Message your care team",
    description:
      "Start a secure conversation, reply to an existing thread, or revisit a completed discussion.",
  },
  {
    title: "Follow your care plan",
    description:
      "Review instructions and action items your care team has shared, so you have a place to check what comes next.",
  },
  {
    title: "Ask about a medication renewal",
    description:
      "Open a medication in your record and send a renewal question for your care team to review.",
  },
]

const recordSections = [
  ["Lab results", "Open reports and the measurements they include."],
  ["Medications and vaccines", "Review the medication and immunization history available to you."],
  ["Vitals and submitted forms", "Find recorded measurements and questionnaire responses."],
  ["Record download", "Save a copy of the available health record in FHIR format."],
  ["SMART Health Links", "Create a time-limited link to share records available to you."],
  ["Representative access", "If your practice authorizes you, view shared records for someone you help care for."],
]

const libraryHref = "#portal-videos"
const visitDemos = selectWorkflowVideos(
  portalVideos,
  "cortex-portal-visits",
  "cortex-portal-appointment-retry",
  "cortex-portal-smart-check-in",
)
const careDemos = selectWorkflowVideos(
  portalVideos,
  "cortex-portal-care",
  "cortex-portal-inbox-reply",
  "cortex-portal-renewal-message",
)
const recordDemos = selectWorkflowVideos(
  portalVideos,
  "cortex-portal-records",
  "cortex-portal-smart-link",
  "cortex-portal-representative",
)
const accessDemos = selectWorkflowVideos(portalVideos, "cortex-portal-access", "cortex-portal-account")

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
            <a className="btn btn-ghost" href="#portal-visit-demos">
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

      <section className="cortex-portal-journey" aria-labelledby="cortex-portal-journey-title">
        <div>
          <div className="cortex-portal-section-intro">
            <h2 id="cortex-portal-journey-title">Plan and prepare for your visit</h2>
            <p>See upcoming appointments and send the forms your care team needs before you arrive.</p>
          </div>
          <ul className="cortex-portal-journey-list">
            {visitFeatures.map(({ title, description }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
        <WorkflowShowcase id="portal-visit-demos" libraryHref={libraryHref} videos={visitDemos} />
      </section>

      <section className="cortex-portal-journey" aria-labelledby="cortex-portal-care-title">
        <div>
          <div className="cortex-portal-section-intro">
            <h2 id="cortex-portal-care-title">Stay in touch between visits</h2>
            <p>Keep questions and follow-up instructions with your care team in one place.</p>
          </div>
          <ul className="cortex-portal-journey-list">
            {careFeatures.map(({ title, description }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
        <WorkflowShowcase id="portal-care-demos" libraryHref={libraryHref} videos={careDemos} />
      </section>

      <section className="cortex-portal-record" aria-labelledby="cortex-portal-record-title">
        <div>
          <div className="cortex-portal-section-intro">
            <h2 id="cortex-portal-record-title">Review and share your health record</h2>
            <p>Find results, medications, and forms your practice has shared with your account.</p>
          </div>
          <dl className="cortex-portal-record-list">
            {recordSections.map(([title, description]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </div>
        <WorkflowShowcase id="portal-record-demos" libraryHref={libraryHref} videos={recordDemos} />
      </section>

      <section id="portal-access" className="cortex-portal-access-section" aria-labelledby="cortex-portal-access-title">
        <div className="cortex-portal-access">
          <div>
            <h2 id="cortex-portal-access-title">Get access through your practice</h2>
            <ol>
              <li>Ask your care team for a Cortex Patient Portal invitation.</li>
              <li>Follow the invitation and sign in with the email address that received it.</li>
              <li>Use Account settings to review your profile, care team, and insurance coverage.</li>
            </ol>
          </div>
          <div className="cortex-portal-access-actions">
            <a className="btn" href={CORTEX_PATIENT_URL}>
              Open patient portal <span aria-hidden="true">↗</span>
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`}>Get help with sign-in</a>
          </div>
        </div>
        <WorkflowShowcase id="portal-access-demos" libraryHref={libraryHref} videos={accessDemos} />
      </section>

      <WorkflowVideos id="portal-videos" title="Cortex Patient Portal walkthroughs" videos={portalVideos} />

      <p className="cortex-portal-practice-link">
        <span>For clinic teams</span>
        <a href={CORTEX_WORKFLOWS_PATH}>Explore clinician and practice workflows</a>
      </p>
    </div>
  )
}
