import { WorkflowShowcase } from "../components/WorkflowShowcase"
import { portalVideos, providerVideos, selectWorkflowVideos } from "../workflow-videos"
import {
  CORTEX_ADMIN_URL,
  CORTEX_CLINIC_PRICE,
  CORTEX_DEMO_URL,
  CORTEX_MARK_URL,
  CORTEX_PATH,
  CORTEX_PATIENT_URL,
  CORTEX_PORTAL_PATH,
  CORTEX_PROVIDER_PRICE,
  CORTEX_PROVIDER_URL,
  CORTEX_WORKFLOWS_PATH,
} from "./content"
import "./cortex-overview.css"

const providerLibraryHref = `${CORTEX_WORKFLOWS_PATH}#provider-videos`
const portalLibraryHref = `${CORTEX_PORTAL_PATH}#portal-videos`

const outpatientDayDemos = selectWorkflowVideos(
  providerVideos,
  "cortex-provider-registration",
  "cortex-provider-visit",
  "cortex-provider-worklists",
)
const portalSpotlightDemos = selectWorkflowVideos(portalVideos, "cortex-portal-visits")
const homeProviderDemos = selectWorkflowVideos(providerVideos, "cortex-provider-visit")

const visitStages = [
  {
    label: "Before the visit",
    title: "Start with the right chart.",
    description: "Register patients, review possible duplicate records, and manage practitioner availability. Patients can request a time and complete the intake forms your practice enables.",
    anchor: "prepare",
  },
  {
    label: "During the visit",
    title: "Document with the record in view.",
    description: "Review prior visits, medications, allergies, and results, then enter vitals and write the note. The clinician controls review and signing, and Cortex records the signed version.",
    anchor: "chart",
  },
  {
    label: "After the visit",
    title: "Give follow-up a place to live.",
    description: "Track referrals, internal lab orders, results, messages, and the tasks that move care forward. Patients can revisit the information their practice shares.",
    anchor: "follow-up",
  },
]

export function CortexOverview() {
  return (
    <div className="cortex-overview">
      <section className="wrap cortex-hero" aria-labelledby="cortex-title">
        <div className="cortex-hero-copy">
          <p className="cortex-wordmark">
            <img src={CORTEX_MARK_URL} alt="" width="36" height="36" />
            <span>Cortex EHR</span>
          </p>
          <h1 id="cortex-title">The outpatient EHR for the <em>whole visit.</em></h1>
          <p className="lead">
            Cortex is a next-generation, AI-enabled EHR for outpatient clinics. Schedule visits,
            document care, and follow up from one clinical record. Give patients a portal that
            keeps them connected to their practice.
          </p>
          <div className="hero-actions">
            <a className="btn" href={CORTEX_DEMO_URL}>Request a Cortex demo</a>
            <a className="btn btn-ghost" href="#cortex-pricing">See pricing</a>
            <a className="btn btn-ghost" href="#cortex-visit-demo">Watch a workflow</a>
          </div>
        </div>
        <nav className="cortex-launch" aria-label="Cortex product sign-in">
          <a href={CORTEX_PROVIDER_URL}>
            <span><strong>Open the EHR</strong><small>For clinicians and care teams</small></span>
            <span aria-hidden="true">↗</span>
          </a>
          <a href={CORTEX_PATIENT_URL}>
            <span><strong>Open the patient portal</strong><small>For patients and representatives</small></span>
            <span aria-hidden="true">↗</span>
          </a>
          <a href={CORTEX_ADMIN_URL}>
            <span><strong>Open Cortex Admin</strong><small>For practice administrators</small></span>
            <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <img
          className="cortex-hero-image"
          src="/cortex/outpatient-visit.webp"
          alt="A clinician speaks with a patient in an outpatient exam room"
          width="1440"
          height="960"
          fetchPriority="high"
        />
      </section>

      <section className="wrap cortex-overview-section" aria-labelledby="cortex-care-flow">
        <div className="cortex-section-heading">
          <h2 id="cortex-care-flow">One record through the outpatient day</h2>
          <a className="cortex-text-link" href={CORTEX_WORKFLOWS_PATH}>Explore clinical workflows <span aria-hidden="true">→</span></a>
        </div>
        <div className="cortex-workflow-preview">
          <WorkflowShowcase id="cortex-visit-demo" videos={outpatientDayDemos} libraryHref={providerLibraryHref} />
          <ol className="cortex-visit-stages">
            {visitStages.map((stage) => (
              <li key={stage.anchor}>
                <p className="kicker">{stage.label}</p>
                <h3><a href={`${CORTEX_WORKFLOWS_PATH}#${stage.anchor}`}>{stage.title}</a></h3>
                <p>{stage.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap cortex-ai" aria-labelledby="cortex-ai-title">
        <div>
          <p className="kicker">Cortex Spaces</p>
          <h2 id="cortex-ai-title">AI assistance with the clinician in control</h2>
        </div>
        <div className="cortex-ai-copy">
          <p>
            With Cortex Spaces configured, clinicians can ask questions about selected chart
            resources, request summaries, and dictate prompts. The practice sets up its AI
            assistant and model connections, and the clinician reviews the output.
          </p>
          <p>
            For an ambient medical scribe, <a href="/ambient">explore Levitas Ambient</a>.
          </p>
        </div>
      </section>

      <section className="wrap cortex-patient-spotlight cortex-overview-section" aria-labelledby="cortex-patient-preview">
        <div>
          <h2 id="cortex-patient-preview">Give patients a place to prepare and follow up</h2>
          <p>
            Patients can see upcoming visits, request a time, and check in. They can message
            their care team, review available records, and download a copy.
          </p>
          <div className="hero-actions">
            <a className="btn btn-ghost" href={CORTEX_PORTAL_PATH}>Explore the patient portal</a>
          </div>
        </div>
        <WorkflowShowcase id="cortex-patient-demo" videos={portalSpotlightDemos} libraryHref={portalLibraryHref} />
      </section>

      <div className="wrap cortex-overview-section">
        <CortexPricing />
      </div>
    </div>
  )
}

export function CortexPricing({ inPricingPage = false }: { inPricingPage?: boolean }) {
  return (
    <section className={inPricingPage ? "cortex-pricing pricing-product" : "cortex-pricing"} id="cortex-pricing" aria-labelledby="cortex-pricing-title">
      <div className="cortex-pricing-copy">
        <div>
          <h2 className="product-logo-label" id="cortex-pricing-title">
            <img src={CORTEX_MARK_URL} alt="" width="36" height="36" />
            Cortex EHR pricing
          </h2>
          <p>Ask for a practice quote to confirm billing terms, onboarding, and the integrations you need.</p>
        </div>
        <div className="hero-actions">
          <a className="btn" href={CORTEX_DEMO_URL}>Request a quote</a>
          {inPricingPage && <a className="cortex-text-link" href={CORTEX_PATH}>Explore Cortex EHR <span aria-hidden="true">→</span></a>}
        </div>
      </div>
      <dl className="cortex-rates">
        <div>
          <dt>Clinic <span>Starting at</span></dt>
          <dd><strong>${CORTEX_CLINIC_PRICE}</strong><span>per clinic</span></dd>
        </div>
        <div>
          <dt>Provider <span>Starting at</span></dt>
          <dd><strong>${CORTEX_PROVIDER_PRICE}</strong><span>per provider</span></dd>
        </div>
      </dl>
      <div className="pricing-inclusions">
        <h3>Included in every quote</h3>
        <ul>
          <li>Scope confirmed in writing before you start</li>
          <li>Onboarding and data migration guidance</li>
          <li>Patient portal with scheduling and records</li>
          <li>Support from the Levitas team</li>
        </ul>
      </div>
    </section>
  )
}

export function CortexHomePromo() {
  return (
    <section className="wrap cortex-home-promo" aria-labelledby="cortex-home-title">
      <div className="cortex-home-promo-copy">
        <div className="cortex-home-promo-title">
          <img src={CORTEX_MARK_URL} alt="" width="44" height="44" loading="lazy" />
          <h2 id="cortex-home-title">Cortex EHR</h2>
        </div>
        <p>Scheduling, charting, and a patient portal in one outpatient EHR.</p>
        <a className="btn" href={CORTEX_PATH}>Explore Cortex EHR <span aria-hidden="true">→</span></a>
      </div>
      <WorkflowShowcase id="home-cortex-demo" videos={homeProviderDemos} libraryHref={providerLibraryHref} />
    </section>
  )
}
