import { WorkflowShowcase } from "../components/WorkflowShowcase"
import { WorkflowVideos } from "../components/WorkflowVideos"
import { adminVideos, providerVideos, selectWorkflowVideos } from "../workflow-videos"
import { CORTEX_ADMIN_URL, CORTEX_DEMO_URL, CORTEX_MARK_URL, CORTEX_PATH, CORTEX_PORTAL_PATH, CORTEX_PROVIDER_URL } from "./content"
import "./cortex-workflows.css"

const phases = [
  {
    id: "prepare",
    label: "Intake and scheduling",
    heading: "Prepare before the visit starts.",
    description: "Give the front desk and care team the same patient and appointment context.",
    videos: selectWorkflowVideos(
      providerVideos,
      "cortex-provider-registration",
      "cortex-provider-duplicate-review",
    ),
    points: [
      {
        title: "Register patients and catch possible duplicates",
        detail: "Capture demographics and contact information. Search by name or medical record number and review possible matches before opening a new chart.",
      },
      {
        title: "Manage visits from a calendar or agenda",
        detail: "Set clinician availability and manage appointments. Open a visit from the schedule so staff can move from booking and check-in into the encounter.",
      },
      {
        title: "Collect structured intake",
        detail: "Use intake questionnaires for clinical history and consent. When enabled by the practice, patients can complete forms and prepare for check-in from the portal.",
      },
    ],
  },
  {
    id: "chart",
    label: "Charting and documentation",
    heading: "Document with the chart in view.",
    description: "Work in a patient chart that keeps the encounter connected to the rest of the record.",
    videos: selectWorkflowVideos(
      providerVideos,
      "cortex-provider-visit",
      "cortex-provider-addendum",
      "cortex-provider-records",
    ),
    points: [
      {
        title: "Review prior care",
        detail: "Find past visits, problems, allergies, medications, and documents. Record medication history and keep reported use alongside prescription orders.",
      },
      {
        title: "Capture findings in the encounter",
        detail: "Enter visit vitals and document the assessment and plan with the correct patient and encounter attached.",
      },
      {
        title: "Review, sign, and lock the note",
        detail: "Cortex records the signer and exact note version. Clinicians can reopen that signed version from the visit history and document an addendum when needed.",
      },
    ],
  },
  {
    id: "follow-up",
    label: "Orders and follow-up",
    heading: "Keep the work moving after the visit.",
    description: "Track results, referrals, and follow-up alongside the visit that generated them.",
    videos: selectWorkflowVideos(
      providerVideos,
      "cortex-provider-eprescribing",
      "cortex-provider-orders",
      "cortex-provider-worklists",
    ),
    points: [
      {
        title: "Place internal lab orders and review results",
        detail: "Record an order from the encounter and mark the specific report version reviewed. When manual result entry is enabled for the practice, staff can enter results directly.",
      },
      {
        title: "Prepare medication plans and e-prescriptions",
        detail: "Save a medication plan for clinician review. Enrolled prescribers can open the practice’s ScriptSure or DoseSpot workflow for final review, signing, and pharmacy transmission.",
      },
      {
        title: "Coordinate referrals",
        detail: "Draft a referral, record its outcome, and attach a coordination task for the care team.",
      },
      {
        title: "Assign tasks and follow up with patients",
        detail: "Work from task and message lists, assign next steps, and use the patient portal to continue the conversation between visits.",
      },
    ],
  },
]

const practiceAreas = [
  {
    title: "Workspace and access management",
    detail: "Manage staff memberships, configure access policies, and review record history in Cortex Admin.",
  },
  {
    title: "Clinical data exchange",
    detail: "Cortex uses FHIR R4 resources and supports context-aware launches for registered SMART on FHIR apps. Staff can review and attach C-CDA documents to the chart.",
  },
  {
    title: "Connections that require setup",
    detail: "Live lab delivery, eligibility checks, claims, and e-fax require compatible vendors and practice-specific configuration. Pharmacy transmission requires an enabled e-prescribing service and an enrolled prescriber.",
  },
]

export function CortexWorkflows() {
  return (
    <div className="wrap cortex-workflow-page">
      <header className="cortex-workflow-hero">
        <div className="cortex-workflow-intro">
          <a className="cortex-workflow-brand" href={CORTEX_PATH}>
            <img src={CORTEX_MARK_URL} width="31" height="31" alt="" />
            Cortex EHR
          </a>
          <h1>Run the outpatient visit from intake to <em>follow-up.</em></h1>
          <p className="lead">
            Cortex gives front-desk staff, clinicians, and care coordinators a shared record
            for scheduling, charting, orders, and the work that follows each visit.
          </p>
          <div className="hero-actions">
            <a className="btn" href={CORTEX_PROVIDER_URL}>Open Cortex Provider <span aria-hidden="true">↗</span></a>
            <a className="btn btn-ghost" href="#prepare-demo">Watch walkthroughs</a>
            <a className="btn btn-ghost" href={CORTEX_DEMO_URL}>Request a Cortex demo</a>
          </div>
        </div>
        <figure className="cortex-workflow-product">
          <img
            src="/cortex/provider-workflow.webp"
            alt="Cortex Provider overview with appointments, messages, and tasks"
            width="1440"
            height="775"
            fetchPriority="high"
          />
          <figcaption>Cortex Provider workspace shown with sample data.</figcaption>
        </figure>
      </header>

      <nav className="cortex-workflow-jumps" aria-label="Clinical workflow sections">
        {phases.map(({ id, label }) => (
          <a key={id} href={`#${id}`}>{label}<span aria-hidden="true">↓</span></a>
        ))}
        <a href="#prescribing">E-prescribing<span aria-hidden="true">↓</span></a>
        <a href="#practice">Practice tools<span aria-hidden="true">↓</span></a>
        <a href="#provider-videos">Video library<span aria-hidden="true">↓</span></a>
      </nav>

      <div className="cortex-workflow-phases">
        {phases.map(({ id, label, heading, description, points, videos }) => (
          <section id={id} key={id} aria-labelledby={`${id}-heading`} className="cortex-workflow-phase">
            <div>
              <div className="cortex-workflow-phase-intro">
                <p className="kicker">{label}</p>
                <h2 id={`${id}-heading`}>{heading}</h2>
                <p>{description}</p>
              </div>
              <dl className="cortex-workflow-points">
                {points.map(({ title, detail }) => (
                  <div key={title}>
                    <dt>{title}</dt>
                    <dd>{detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="cortex-workflow-demo" id={id === "follow-up" ? "prescribing" : undefined}>
              {id === "follow-up" && (
                <p className="cortex-workflow-prescribing-note">
                  The prescribing demo shows a chart-only medication plan. Pharmacy transmission requires an enabled
                  ScriptSure or DoseSpot connection and an enrolled prescriber.
                </p>
              )}
              <WorkflowShowcase id={`${id}-demo`} libraryHref="#provider-videos" videos={videos} />
            </div>
          </section>
        ))}
      </div>

      <section id="practice" className="cortex-workflow-admin" aria-labelledby="practice-heading">
        <div className="cortex-workflow-practice">
          <div className="cortex-workflow-practice-intro">
            <h2 id="practice-heading">Tools for the whole practice</h2>
            <p>Give staff their own workspace and connect systems around the clinical record.</p>
            <a href={CORTEX_ADMIN_URL}>Open Cortex Admin <span aria-hidden="true">↗</span></a>
          </div>
          <dl>
            {practiceAreas.map(({ title, detail }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        <WorkflowShowcase id="practice-demo" libraryHref="#admin-videos" videos={adminVideos} />
      </section>

      <div className="cortex-workflow-related">
        <section aria-labelledby="ai-details">
          <h2 id="ai-details">AI assistance with clinician review</h2>
          <p>
            With a configured assistant, Cortex Spaces can help summarize and query clinical
            records. Clinicians review the output and sign their own notes. Levitas Ambient
            provides a separate workflow for drafting visit notes.
          </p>
          <a href="/ambient">Explore Levitas Ambient <span aria-hidden="true">→</span></a>
        </section>
        <section aria-labelledby="between-visits">
          <h2 id="between-visits">Care between visits</h2>
          <p>
            Cortex Patient Portal gives patients a place to see appointments, prepare for visits,
            view shared records, and message the practice.
          </p>
          <a href={CORTEX_PORTAL_PATH}>Explore Cortex Patient Portal <span aria-hidden="true">→</span></a>
        </section>
      </div>

      <WorkflowVideos id="provider-videos" title="Cortex Provider walkthroughs" videos={providerVideos} />
      <WorkflowVideos id="admin-videos" title="Cortex Admin walkthroughs" videos={adminVideos} />
    </div>
  )
}
