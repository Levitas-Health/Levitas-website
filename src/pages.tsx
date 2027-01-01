import { useEffect } from "react"
import {
  AMBIENT_MARK_URL,
  AMBIENT_PRICE,
  AMBIENT_URL,
  AMBIENT_YEAR,
  COMPANY,
  CONTACT_EMAIL,
  ambientTools,
  compareRows,
  compareVendors,
  chapters,
  corpusSources,
  type CompareLevel,
} from "./content"
import { DayTimeline } from "./components/DayTimeline"
import { Patient } from "./components/Patient"
import { PilotForm } from "./components/Pilot"
import { EvidenceScene, EhrsScene, RevenueScene, VoiceScene } from "./components/Scenes"
import { WorkflowShowcase } from "./components/WorkflowShowcase"
import { WorkflowVideos } from "./components/WorkflowVideos"
import { YearRing } from "./components/YearRing"
import { CortexOverview, CortexPricing } from "./cortex/CortexOverview"
import { CortexPatientPortal } from "./cortex/CortexPatientPortal"
import { CortexWorkflows } from "./cortex/CortexWorkflows"
import { CORTEX_PATH, CORTEX_PORTAL_PATH, CORTEX_WORKFLOWS_PATH, cortexPages } from "./cortex/content"
import type { DocPath } from "./routes"
import { ambientVideos, selectWorkflowVideos } from "./workflow-videos"
import "./ambient-showcases.css"
import "./pricing.css"

type CortexPath = keyof typeof cortexPages

const titles: Record<Exclude<DocPath, CortexPath>, string> = {
  "/mission": "Mission",
  "/platform": "Platform",
  "/voice": "Voice agents",
  "/ambient": "Ambient solution",
  "/evidence": "Evidence engine",
  "/revenue": "Revenue cycle",
  "/patients": "Patient app",
  "/ehrs": "EHR integrations",
  "/compare": "Compare scribes",
  "/pricing": "Pricing",
  "/pilot": "Start a pilot",
  "/faq": "FAQ",
  "/privacy": "Privacy policy",
  "/terms": "Terms",
  "/compliance": "Compliance",
}

const cortexNavigation = [
  { href: CORTEX_PATH, label: "Cortex EHR" },
  { href: CORTEX_WORKFLOWS_PATH, label: "Clinical workflows" },
  { href: CORTEX_PORTAL_PATH, label: "Patient portal" },
]

function isCortexPath(path: DocPath): path is CortexPath {
  return Object.hasOwn(cortexPages, path)
}

export function DocPage({ path }: { path: DocPath }) {
  useEffect(() => {
    document.title = isCortexPath(path) ? cortexPages[path].title : `${titles[path]} — ${COMPANY}`
    const target = window.location.hash
      ? document.getElementById(window.location.hash.slice(1))
      : null
    if (target) {
      target.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [path])

  return (
    <main id="top" className={`doc doc-${path.slice(1).replaceAll("/", "-")}${isCortexPath(path) ? " cortex-product-doc" : ""}`}>
      {isCortexPath(path) && (
        <nav className="cortex-subnav" aria-label="Cortex product pages">
          <div className="wrap">
            {cortexNavigation.map(({ href, label }) => (
              <a href={href} key={href} aria-current={href === path ? "page" : undefined}>{label}</a>
            ))}
          </div>
        </nav>
      )}
      {path === CORTEX_PATH && <CortexOverview />}
      {path === CORTEX_WORKFLOWS_PATH && <CortexWorkflows />}
      {path === CORTEX_PORTAL_PATH && <CortexPatientPortal />}
      {path === "/mission" && <MissionPage />}
      {path === "/platform" && <PlatformPage />}
      {path === "/voice" && <VoicePage />}
      {path === "/ambient" && <AmbientPage />}
      {path === "/evidence" && <EvidencePage />}
      {path === "/revenue" && <RevenuePage />}
      {path === "/patients" && <PatientsPage />}
      {path === "/ehrs" && <EhrsPage />}
      {path === "/pilot" && <PilotPage />}
      {path === "/compare" && <ComparePage />}
      {path === "/pricing" && <Pricing />}
      {path === "/faq" && <Faq />}
      {path === "/privacy" && <Privacy />}
      {path === "/terms" && <Terms />}
      {path === "/compliance" && <Compliance />}
    </main>
  )
}

const LEVEL_LABEL: Record<CompareLevel, string> = {
  core: "● Core capability",
  adjacent: "◐ Partial or adjacent",
  none: "○ Not emphasized publicly",
}

function levelMark(level: CompareLevel) {
  return (
    <span className={`lvl lvl-${level}`} role="img" aria-label={LEVEL_LABEL[level]} title={LEVEL_LABEL[level]}>
      {level === "core" ? "●" : level === "adjacent" ? "◐" : "○"}
    </span>
  )
}

function MissionPage() {
  return (
    <div className="wrap doc-wrap">
      <div className="page-hero">
        <p className="kicker">Mission</p>
        <h1>See the full year before you prescribe.</h1>
        <p className="lead">
          A visit lasts fifteen minutes. A prescription lasts until the next one. Between
          those visits, the patient lives a year of days — and that year is
          already being recorded, just not seen.
        </p>
      </div>

      <div data-reveal>
        <YearRing />
      </div>

      <section className="doc-block" data-reveal>
        <h2>What we believe</h2>
        <ul>
          <li><strong>The patient owns their record.</strong> Their year is theirs to share — and to keep.</li>
          <li><strong>The clinician decides, always.</strong> We bring the year and the evidence; judgment stays human.</li>
          <li><strong>Evidence shown, never asserted.</strong> If a claim can’t be traced to its source, it doesn’t reach the chart.</li>
        </ul>
        <p>
          Today, levitas starts with the chart and what the patient records in the app.
          The mission is the rest of the year — every signal, in front of the clinician,
          before the prescription.
        </p>
      </section>

      <div className="cta-band" data-reveal>
        <div>
          <h2>Help us close the gap</h2>
          <p>Pilot Ambient with a small group of clinicians — and help shape what “the full year” means in practice.</p>
        </div>
        <p className="hero-actions">
          <a className="btn" href="/pilot">
            Request a pilot
          </a>
          <a className="btn btn-ghost" href="/platform">
            See the platform
          </a>
        </p>
      </div>
    </div>
  )
}


function PlatformPage() {
  const roomLinks: Record<string, string> = {
    voice: "/voice",
    ambient: "/ambient",
    revenue: "/revenue",
    care: "/patients",
  }

  return (
    <div className="wrap doc-wrap">
      <div className="page-hero">
        <p className="kicker">Platform</p>
        <h1>Four rooms. One record.</h1>
        <p className="lead">
          Front office, documentation, back office, and patient care share the same
          clinical record — so what the patient lives, what the voice agent books, and
          what the clinician signs all meet in the chart.
        </p>
        <p className="hero-actions">
          <a className="btn" href="/ambient">
            Ambient in depth
          </a>
          <a className="btn btn-ghost" href="/pilot">
            Request a pilot
          </a>
        </p>
      </div>

      <section className="doc-block-wide" data-reveal>
        <div className="teaser-grid">
          {chapters.map((chapter, index) => (
            <a
              className="feature-card platform-card"
              key={chapter.id}
              href={roomLinks[chapter.id]}
              data-reveal
              data-d={index + 1}
            >
              <p className="tool-where">
                {chapter.n} · {chapter.kicker}
              </p>
              <h3>{chapter.title}</h3>
              <p>{chapter.body}</p>
              <span className="card-link">Explore →</span>
            </a>
          ))}
        </div>
      </section>

      <DayTimeline />

      <div className="cta-band" data-reveal>
        <div>
          <h2>Start with one room</h2>
          <p>
            Most practices begin with Ambient. Voice, revenue cycle, and the patient app
            join on the same record when the practice is ready.
          </p>
        </div>
        <p className="hero-actions">
          <a className="btn" href="/pilot">
            Request a pilot
          </a>
          <a className="btn btn-ghost" href="/pricing">
            Pricing
          </a>
        </p>
      </div>
    </div>
  )
}


const AMBIENT_LIBRARY_HREF = "/ambient#ambient-videos"

function AmbientPage() {
  const showcaseTools = [ambientTools[0], ambientTools[1], ambientTools[2], ambientTools[5]]

  return (
    <div className="wrap doc-wrap">
      <div
        className="amb-hero"
        onMouseMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect()
          event.currentTarget.style.setProperty(
            "--px",
            String((event.clientX - rect.left) / rect.width - 0.5),
          )
          event.currentTarget.style.setProperty(
            "--py",
            String((event.clientY - rect.top) / rect.height - 0.5),
          )
        }}
      >
        <div className="amb-hero-copy">
          <p className="product-logo-label product-logo-label--name">
            <img src={AMBIENT_MARK_URL} alt="" width="36" height="36" />
            Levitas Ambient
          </p>
          <h1>Ambient, with the evidence attached.</h1>
          <p className="lead">
            A scribe that drafts the note — plus an evidence engine behind the clinician.
            Ambient saves clinicians 2–3 hours a day otherwise spent on documentation:
            less administrative burden, and less of the record held in memory between visits.
          </p>
          <p className="hero-actions">
            <a className="btn" href={AMBIENT_URL}>
              Open the ambient solution
            </a>
            <a className="btn btn-ghost" href="/evidence">
              The evidence engine
            </a>
            <a className="btn btn-ghost hero-watch-link" href="#ambient-capture-demos">
              Watch walkthroughs
            </a>
          </p>
        </div>

        <div className="stack3d" aria-label="Example of a cited copilot answer">
          <div className="stack-card stack-card--back" aria-hidden="true">
            <p className="stack-label">Guideline</p>
            <span className="stack-line" style={{ width: "82%" }} />
            <span className="stack-line" style={{ width: "64%" }} />
            <span className="stack-line" style={{ width: "74%" }} />
          </div>
          <div className="stack-card stack-card--mid" aria-hidden="true">
            <p className="stack-label">Label · pinned</p>
            <span className="stack-line" style={{ width: "58%" }} />
            <span className="stack-line" style={{ width: "88%" }} />
            <span className="stack-line" style={{ width: "46%" }} />
          </div>
          <div className="evidence-panel stack-front">
          <p className="evidence-panel-head">
            <span className="live-dot" aria-hidden="true" />
            Copilot · Oseltamivir phosphate, label attached
          </p>
          <p className="evidence-q">Can I prescribe it for influenza?</p>
          <p className="evidence-a">
            Labeled for treatment of acute, uncomplicated influenza A and B in patients
            symptomatic for no more than 48 hours. <span className="cite">1</span>
          </p>
          <p className="evidence-a">
            Alcohol wipes for headache? Outside the labeled use — it says so.{" "}
            <span className="cite">2</span>
          </p>
          <p className="evidence-foot">
            Sources:{" "}
            {corpusSources.slice(0, 3).map((source, index) => (
              <span key={source.name}>
                <a href={source.link} target="_blank" rel="noreferrer">
                  {source.name}
                </a>
                {index < 2 ? " · " : ""}
              </span>
            ))}
          </p>
          </div>
        </div>
      </div>

      <section className="doc-block-wide" data-reveal>
        <h2>Before, during, after</h2>
        <div className="ambient-demo-layout ambient-demo-layout--visit">
          <div>
            <div className="phase-rail">
              <div className="phase">
                <p className="phase-when">Before</p>
                <h3>The chart, and the year</h3>
                <p>
                  Chart plus the patient’s year: what the patient records between visits — mood, diet,
                  activity, vaccines.
                </p>
              </div>
              <div className="phase">
                <p className="phase-when">During</p>
                <h3>Listened, drafted in your template</h3>
                <p>
                  Drafted into your template, section by section — copilot available mid-visit.
                </p>
              </div>
              <div className="phase">
                <p className="phase-when">After</p>
                <h3>Verified, signed, written back</h3>
                <p>
                  Approve, sign, write back. Coding context comes from the same encounter.
                </p>
              </div>
            </div>
            <p className="ambient-demo-scope">These recordings use sample data and simulated note processing.</p>
          </div>
          <WorkflowShowcase
            id="ambient-capture-demos"
            videos={selectWorkflowVideos(ambientVideos, "ambient-capture", "ambient-microphone")}
            libraryHref={AMBIENT_LIBRARY_HREF}
          />
        </div>
      </section>

      <section className="doc-block-wide ambient-demo-layout" data-reveal>
        <div>
          <h2>Review and reopen notes</h2>
          <p>
            Check a draft against the recorded conversation, or search Note history to return
            to a saved encounter.
          </p>
        </div>
        <WorkflowShowcase
          id="ambient-review-demos"
          videos={selectWorkflowVideos(ambientVideos, "ambient-review", "ambient-note-history")}
          libraryHref={AMBIENT_LIBRARY_HREF}
        />
      </section>

      <section className="doc-block-wide" data-reveal>
        <h2>Writes the way your practice writes</h2>
        <p>
          Templates, macros, and dot phrases are set up once in the pilot. Every draft
          follows them — no blank page, no retyping.
        </p>
        <div className="ambient-demo-layout ambient-demo-layout--tools">
          <div className="tools-list">
            {showcaseTools.map((tool) => (
              <article className="tool-row" key={tool.name}>
                <p className="tool-where">{tool.where}</p>
                <h3>{tool.name}</h3>
                <p>{tool.body}</p>
              </article>
            ))}
          </div>
          <WorkflowShowcase
            id="ambient-customization-demos"
            videos={selectWorkflowVideos(ambientVideos, "ambient-dictionary")}
            libraryHref={AMBIENT_LIBRARY_HREF}
          />
        </div>
        <p className="tools-faq-link">
          <a href="/faq">Documentation tools, explained in the FAQ →</a>
        </p>
      </section>

      <WorkflowVideos
        id="ambient-videos"
        title="Levitas Ambient walkthroughs"
        description="Recorded with sample data and simulated note processing."
        videos={ambientVideos}
      />

      <div className="cta-band" data-reveal>
        <div>
          <h2>Ambient, priced plainly</h2>
          <p>
            ${AMBIENT_PRICE}/clinician/month or ${AMBIENT_YEAR}/year — scribe, evidence
            copilot, linked evidence, unlimited templates, writeback. No per-note fee.
          </p>
        </div>
        <p className="hero-actions">
          <a className="btn" href="/pilot">
            Request a pilot
          </a>
          <a className="btn btn-ghost" href="/pricing">
            Pricing
          </a>
        </p>
      </div>
    </div>
  )
}

function EvidencePage() {
  return (
    <div className="wrap doc-wrap">
      <div className="page-hero page-hero--split">
        <div>
          <p className="kicker">Clinical evidence engine</p>
          <h1>Answers with <em>sources shown.</em></h1>
          <p className="lead">
            The copilot behind Ambient answers from public medical sources — labels,
            guidelines, and literature — cited at the point of use, or honestly withheld.
          </p>
          <p className="hero-actions">
            <a className="btn" href={AMBIENT_URL}>
              Open the ambient solution
            </a>
            <a className="btn btn-ghost" href="/compare">
              Compare scribes
            </a>
          </p>
        </div>
        <div data-reveal data-d="1">
          <EvidenceScene />
        </div>
      </div>

      <section className="intent-panel" data-reveal aria-labelledby="intent-title">
        <div className="intent-copy">
          <p className="kicker kicker--light">Clinical evidence copilot</p>
          <h2 id="intent-title">It knows what kind of question it is.</h2>
          <p>
            Every question is answered in plain language — or honestly not answered.
            Nothing invented.
          </p>
          <p className="intent-tags">
            <span>Note fidelity</span>
            <span>Visit record</span>
            <span>Patient condition</span>
            <span>Medication</span>
            <span>Treatment</span>
            <span>Guidelines</span>
            <span>Drug label</span>
          </p>
          <p className="intent-note">
            Inside a visit, it knows the encounter. Outside one, it can’t reach your chart.
          </p>
        </div>
        <div className="intent-example">
          <p className="intent-q">What did the patient report?</p>
          <p className="intent-a">
            Fever, body aches, runny nose, cough — linked to note and transcript. <span className="cite cite--light">1</span>
          </p>
          <p className="intent-q">What are the treatment options?</p>
          <p className="intent-a">
            Options tied to this patient, prerequisites clear — ready to
            decide, not just to read.{" "}
            <span className="cite cite--light">2</span>
          </p>
        </div>
      </section>

      <section className="doc-block-wide ambient-demo-layout" data-reveal>
        <div>
          <h2>Trace a note to the transcript</h2>
          <p>
            In this demo encounter, a clinician follows a link from a statement in the draft to
            the line in the transcript that supports it. The recording uses sample data and
            simulated note processing.
          </p>
        </div>
        <WorkflowShowcase
          id="evidence-transcript-demo"
          videos={selectWorkflowVideos(ambientVideos, "ambient-review")}
          libraryHref={AMBIENT_LIBRARY_HREF}
        />
      </section>

      <section className="doc-block-wide" data-reveal>
        <h2>The corpus behind the answers</h2>
        <p>Six public sources, versioned and rights-checked before indexing. No private corpus, no asserted guidance.</p>
        <div className="source-grid">
          {corpusSources.map((source) => (
            <a
              className="source-tile"
              key={source.name}
              href={source.link}
              target="_blank"
              rel="noreferrer"
              aria-label={`${source.name} — ${source.blurb}`}
            >
              <span className="source-logo">
                <img src={source.logo} alt={source.name} loading="lazy" />
              </span>
              <h3>{source.name}</h3>
              <p>{source.blurb}</p>
              <span className="card-link">Visit source →</span>
            </a>
          ))}
        </div>
        <p className="source-note">
          Individually reviewed public pages (for example, NIDDK patient pages) are credited
          at the passage level wherever they are used.
        </p>
      </section>

      <section className="doc-block-wide" data-reveal>
        <h2>From question to confidence</h2>
        <ol className="pipeline-rail">
          <li>
            <strong>Start with your question</strong>
            <span>Asked the way you’d ask a colleague.</span>
          </li>
          <li>
            <strong>Evidence matched to this patient</strong>
            <span>Public sources, matched to the presentation — not generic answers.</span>
          </li>
          <li>
            <strong>Options you can act on</strong>
            <span>What applies here, and what must be true first.</span>
          </li>
          <li>
            <strong>Checked before it’s shown</strong>
            <span>If it can’t be checked, it isn’t shown.</span>
          </li>
          <li>
            <strong>Sources you can open</strong>
            <span>Every claim traceable to where it came from.</span>
          </li>
        </ol>
      </section>

      <div className="cta-band" data-reveal>
        <div>
          <h2>Try it on a real question</h2>
          <p>Run Ambient on a handful of encounters — evidence attached to every line.</p>
        </div>
        <p className="hero-actions">
          <a className="btn" href="/pilot">
            Request a pilot
          </a>
          <a className="btn btn-ghost" href="/ambient">
            Ambient in depth
          </a>
        </p>
      </div>
    </div>
  )
}

function VoicePage() {
  return (
    <div className="wrap doc-wrap">
      <div className="page-hero page-hero--split">
        <div>
          <p className="kicker">Front office</p>
          <h1>The practice line, <em>answered.</em></h1>
          <p className="lead">
            Voice agents pick up scheduling, refills, and routing — around the clock —
            and write it into the chart.
          </p>
          <p className="hero-actions">
            <a className="btn" href="/pilot">
              Request a pilot
            </a>
            <a className="btn btn-ghost" href="/platform">
              The platform
            </a>
          </p>
        </div>
        <div data-reveal data-d="1">
          <VoiceScene />
        </div>
      </div>

      <section className="doc-block-wide" data-reveal>
        <div className="feature-grid">
          <article className="feature-card">
            <h3>Books and reschedules</h3>
            <p>Scheduling, reminders, and follow-up calls handled without putting patients on hold.</p>
          </article>
          <article className="feature-card">
            <h3>Refills and routing</h3>
            <p>Medication refill requests and after-hours coverage routed to the right inbox.</p>
          </article>
          <article className="feature-card">
            <h3>Written to the record</h3>
            <p>Every call lands in the chart, on the same record the clinician signs.</p>
          </article>
        </div>
      </section>

      <div className="cta-band" data-reveal>
        <div>
          <h2>Hear it on your own line</h2>
          <p>A pilot covers voice at the front door alongside the ambient note.</p>
        </div>
        <p className="hero-actions">
          <a className="btn" href="/pilot">
            Request a pilot
          </a>
        </p>
      </div>
    </div>
  )
}

function RevenuePage() {
  return (
    <div className="wrap doc-wrap">
      <div className="page-hero page-hero--split">
        <div>
          <p className="kicker">Back office</p>
          <h1>Getting paid starts <em>at the signed note.</em></h1>
          <p className="lead">
            Coding context is carried through from the same encounter the clinician just
            signed — no second entry, no gap between visit and claim.
          </p>
          <p className="hero-actions">
            <a className="btn" href="/pilot">
              Request a pilot
            </a>
            <a className="btn btn-ghost" href="/platform">
              The platform
            </a>
          </p>
        </div>
        <div data-reveal data-d="1">
          <RevenueScene />
        </div>
      </div>

      <section className="doc-block-wide" data-reveal>
        <div className="feature-grid">
          <article className="feature-card">
            <h3>Charge capture from the visit</h3>
            <p>Charges drafted from the encounter itself, not reconstructed after the fact.</p>
          </article>
          <article className="feature-card">
            <h3>Coding context tied to the note</h3>
            <p>Every code traces back to the signed note and the evidence behind it.</p>
          </article>
          <article className="feature-card">
            <h3>Claim follow-through</h3>
            <p>Claims tracked from submission to payment, with device review documented for RPM where applicable.</p>
          </article>
        </div>
        <p>
          Whether a practice can bill remote patient monitoring depends on the payer, the
          device, and the practice’s own billing — levitas documents the review, it does
          not guarantee reimbursement.
        </p>
      </section>

      <div className="cta-band" data-reveal>
        <div>
          <h2>One record, visit to payment</h2>
          <p>Revenue cycle joins the pilot on the same record as the note.</p>
        </div>
        <p className="hero-actions">
          <a className="btn" href="/pilot">
            Request a pilot
          </a>
          <a className="btn btn-ghost" href="/pricing">
            Pricing
          </a>
        </p>
      </div>
    </div>
  )
}

function PatientsPage() {
  return (
    <div className="wrap doc-wrap">
      <div className="page-hero">
        <p className="kicker">Patient app</p>
        <h1>The record <em>between visits.</em></h1>
        <p className="lead">
          Patients keep the year in one place — and the practice sees it at the visit,
          cited in the note.
        </p>
      </div>
      <Patient embedded />
      <section className="doc-block">
        <h2>Looking for the Cortex Patient Portal?</h2>
        <p><a href={CORTEX_PORTAL_PATH}>Find sign-in and access instructions for your practice’s portal.</a></p>
      </section>
    </div>
  )
}

function EhrsPage() {
  const allSystems = [
    "athena", "eCW", "AdvancedMD", "Kareo", "Kipu", "Elation", "Epic",
    "MEDITECH Expanse", "ModMed", "Cerner", "TherapyNotes", "WebPT",
    "Practice Fusion", "DrChrono", "Prognosis", "Phoenix", "Onco", "iKnowMed",
  ]
  const moves = [
    { n: "Read", text: "Medications, conditions, labs, and prior notes, plus the year from the patient app." },
    { n: "Listen", text: "The visit itself, with the chart and the year already in view." },
    { n: "Write", text: "The note, back into the chart for the clinician to review and sign. Voice and revenue use the same connection." },
  ]

  return (
    <div className="wrap doc-wrap">
      <div className="page-hero page-hero--split">
        <div>
          <p className="kicker">Integrations</p>
          <h1>Stays on the EHR <em>you already run.</em></h1>
          <p className="lead">
            levitas reads and writes across 70+ electronic health records — including
            legacy systems that never published a clean API. No rip-and-replace.
          </p>
          <p className="hero-actions">
            <a className="btn" href="/pilot">
              Check your EHR in a pilot
            </a>
            <a className="btn btn-ghost" href="/ambient">
              Ambient in depth
            </a>
          </p>
        </div>
        <div data-reveal data-d="1">
          <EhrsScene />
        </div>
      </div>

      <p className="cortex-integration-crosslink">
        Evaluating an outpatient EHR for your clinic? <a href={CORTEX_PATH}>Explore Cortex EHR.</a>
      </p>

      <section className="doc-block-wide" data-reveal>
        <ol className="moves">
          {moves.map((move) => (
            <li key={move.n}>
              <strong>{move.n}</strong>
              <p>{move.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="doc-block-wide" data-reveal>
        <h2>In the integration set</h2>
        <p>Named systems patients ask about first — 70+ in total.</p>
        <div className="ehr-tiles ehr-tiles--all">
          {allSystems.map((name) => (
            <span key={name}>{name}</span>
          ))}
          <span className="ehr-tiles-more">+ 52 more</span>
        </div>
      </section>

      <div className="cta-band" data-reveal>
        <div>
          <h2>Tested before a clinician sees a draft</h2>
          <p>The EHR connection is verified during pilot setup, on your templates.</p>
        </div>
        <p className="hero-actions">
          <a className="btn" href="/pilot">
            Request a pilot
          </a>
        </p>
      </div>
    </div>
  )
}

function PilotPage() {
  const pilotSteps = [
    {
      title: "Tell us your templates and EHR",
      body: "A short conversation about your specialties, visit types, note templates, and record system. No six-week implementation project.",
    },
    {
      title: "Ambient is configured around you",
      body: "Your templates, formatting, macros, and dot phrases are set up, and the EHR connection is tested before a clinician sees a draft.",
    },
    {
      title: "First signed notes, evidence attached",
      body: "Clinicians verify and approve section by section from day one — linked evidence on every line.",
    },
  ]

  return (
    <div className="wrap doc-wrap">
      <div className="page-hero">
        <p className="kicker">Pilots</p>
        <h1>Start small, <em>on real visits.</em></h1>
        <p className="lead">
          A small number of clinicians, real encounters: voice at the front door, the
          ambient note, and the app patients keep between visits.
        </p>
      </div>

      <div className="pilot-layout">
        <div data-reveal>
          <h2>How a pilot runs</h2>
          <ol className="steps-list">
            {pilotSteps.map((step) => (
              <li key={step.title}>
                <strong>{step.title}</strong>
                <span>{step.body}</span>
              </li>
            ))}
          </ol>
          <p className="pilot-note">
            Setup is part of the pilot, not a separate invoice. Based in Mountain View
            and San Francisco.
          </p>
        </div>

        <div className="form-card" data-reveal data-d="1">
          <h2>Request a pilot</h2>
          <p className="form-card-lead">
            Tell us who you are and what you want to see. Your email app opens a note to{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
          <PilotForm />
        </div>
      </div>

      <ul className="trust-row pilot-trust" data-reveal>
        <li>HIPAA business associate agreement</li>
        <li>SOC 2 program</li>
        <li>The clinician signs every note</li>
      </ul>
    </div>
  )
}


function ComparePage() {
  return (
    <div className="wrap doc-wrap">
      <div className="page-hero">
        <p className="kicker">Compare scribes</p>
        <h1>Every scribe writes a note. Not every scribe shows its evidence.</h1>
        <p className="lead">
          Abridge, Suki, Heidi, and Commure turn a visit into a signed note; OpenEvidence
          answers evidence questions with sources shown; Ambient does both. They differ in what
          surrounds the note — what the clinician can see, question, and verify.
        </p>
      </div>

      <div className="vendor-grid" data-reveal aria-label="The scribes compared">
        <article className="vendor-card vendor-card--ambient">
          <p className="tool-where">Levitas Ambient</p>
          <h3>Ambient</h3>
          <p>Ambient scribe plus a clinical evidence engine — copilot, corpus, labels, linked evidence.</p>
        </article>
        {compareVendors.map((vendor) => (
          <article className="vendor-card" key={vendor.name}>
            <p className="tool-where">{vendor.where}</p>
            <h3>{vendor.name}</h3>
            <p>{vendor.note}</p>
          </article>
        ))}
        <a className="vendor-card vendor-card--cta" href="/pilot">
          <p className="tool-where">Test it yourself</p>
          <h3>See it on your visits</h3>
          <p>Run Ambient on real encounters — evidence attached.</p>
          <span className="card-link">Request a pilot →</span>
        </a>
      </div>

      <section className="doc-block-wide" data-reveal>
        <h2>Capabilities, side by side</h2>
        <p className="legend-row">
          <span><span className="lvl lvl-core" aria-hidden="true">●</span> Core capability — built in</span>
          <span><span className="lvl lvl-adjacent" aria-hidden="true">◐</span> Partial — adjacent feature, not the core</span>
          <span><span className="lvl lvl-none" aria-hidden="true">○</span> Not emphasized publicly</span>
        </p>
        <div className="compare-wrap" tabIndex={0} role="region" aria-label="Capabilities comparison table">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">Capability</th>
                <th scope="col">Ambient</th>
                <th scope="col">Abridge</th>
                <th scope="col">Suki</th>
                <th scope="col">Heidi</th>
                <th scope="col">Commure</th>
                <th scope="col">OpenEvidence</th>
              </tr>
            </thead>
            <tbody>
              {compareRows.map((row) => (
                <tr key={row.capability}>
                  <th scope="row">{row.capability}</th>
                  <td>{levelMark(row.ambient)}</td>
                  <td>{levelMark(row.abridge)}</td>
                  <td>{levelMark(row.suki)}</td>
                  <td>{levelMark(row.heidi)}</td>
                  <td>{levelMark(row.commure)}</td>
                  <td>{levelMark(row.openevidence)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="compare-note">
          Based on publicly described capabilities as of December 2026. Every vendor ships
          quickly and scopes differ by contract and EHR — verify any row that matters in a
          pilot on your own templates and record system.
        </p>
      </section>

      <section className="doc-block-wide" data-reveal>
        <h2>How to evaluate any scribe</h2>
        <ol className="eval-list">
          <li>Pick five real visits. Is every line that uses the record linked to its source?</li>
          <li>Ask the copilot where a fact came from. Can you open the passage it cites?</li>
          <li>Ask a prescribing question. Are options tied to findings and prerequisites?</li>
          <li>Pin a drug label, then follow up later. Does the chat remember the version?</li>
          <li>Ask about the note itself. Can it show contradictions and omissions?</li>
          <li>Sign in your EHR, not a demo. Does writeback land in your templates?</li>
        </ol>
      </section>

      <div className="cta-band" data-reveal>
        <div>
          <h2>See it on your visits</h2>
          <p>Run Ambient on a handful of real encounters — evidence attached.</p>
        </div>
        <p className="hero-actions">
          <a className="btn" href="/pilot">
            Request a pilot
          </a>
          <a className="btn btn-ghost" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </div>
  )
}

function Pricing() {
  return (
    <div className="wrap doc-wrap pricing-page">
      <div className="page-hero">
        <h1>Pricing for your practice</h1>
        <p className="lead">Explore starting rates for Cortex EHR and plans for Levitas Ambient.</p>
        <nav className="hero-actions" aria-label="Product pricing">
          <a className="btn btn-ghost" href="#cortex-pricing">Cortex EHR</a>
          <a className="btn btn-ghost" href="#ambient-pricing">Levitas Ambient</a>
        </nav>
      </div>

      <div className="pricing-stack">
        <CortexPricing inPricingPage />

        <section className="pricing-product" id="ambient-pricing" aria-labelledby="ambient-pricing-title">
          <div className="pricing-product-header">
            <div>
              <h2 className="product-logo-label" id="ambient-pricing-title">
                <img src={AMBIENT_MARK_URL} alt="" width="36" height="36" />
                Levitas Ambient pricing
              </h2>
              <p>Both billing plans include the same tools with no per-note fee. Prices are in USD.</p>
            </div>
            <div className="hero-actions">
              <a className="btn" href={AMBIENT_URL}>Open Levitas Ambient</a>
              <a className="btn btn-ghost" href="/pilot">Request a pilot</a>
            </div>
          </div>
          <dl className="cortex-rates" aria-label="Ambient billing plans in US dollars">
            <div>
              <dt>Monthly <span>Billed monthly</span></dt>
              <dd><strong>${AMBIENT_PRICE}</strong><span>per clinician, per month</span></dd>
            </div>
            <div>
              <dt>Annual <span>Billed yearly</span></dt>
              <dd><strong>${AMBIENT_YEAR}</strong><span>per clinician, per year</span></dd>
            </div>
          </dl>

          <div className="pricing-inclusions">
            <h3>Included in both plans</h3>
            <ul>
              <li>Chart context before the visit, including medications, conditions, labs, and prior notes</li>
              <li>Linked evidence for notes that reference the chart</li>
              <li>Unlimited custom templates</li>
              <li>Clinician approval and signing</li>
              <li>A copilot that answers in plain language and cites its sources</li>
              <li>Writeback to the EHR</li>
            </ul>
          </div>
        </section>
      </div>

      <div className="cta-band pricing-contact-band" data-reveal>
        <div>
          <h2 id="practice-pricing-title">Practice-wide pricing</h2>
          <p>
            Voice agents, revenue cycle, and the patient app sit on the same record and are
            priced with the practice — not as a second ambient fee. Ask for a practice quote.
          </p>
        </div>
        <p className="hero-actions">
          <a className="btn" href="/pilot">
            Request a pilot
          </a>
          <a className="btn btn-ghost" href={`mailto:${CONTACT_EMAIL}`}>
            Contact our team
          </a>
        </p>
      </div>
    </div>
  )
}

const faqs = [
  {
    q: "What is levitas?",
    a: "levitas is the system around the visit: voice at the front desk, an ambient note, revenue cycle, and a patient app. The note the clinician signs includes the chart and the year the patient lived outside the room.",
  },
  {
    q: "How much does ambient cost?",
    a: `Ambient documentation is $${AMBIENT_PRICE} per clinician per month, or $${AMBIENT_YEAR} per clinician per year, in US dollars. That covers the scribe, the copilot, linked evidence, unlimited custom templates, and EHR writeback. There is no per-note charge.`,
  },
  {
    q: "Who signs the note?",
    a: "The clinician does. levitas drafts into the practice’s template. The clinician verifies and approves each section, then signs. The product does not diagnose, prescribe, or replace that review.",
  },
  {
    q: "What does “the year” mean?",
    a: "Chart context is the baseline: medications, conditions, labs, and prior notes. On top of that, the note can cite mood, diet, activity, calories, and vaccines the patient has recorded.",
  },
  {
    q: "Can we use our own templates?",
    a: "Yes — unlimited. A practice can keep as many note templates as it uses, by specialty or visit type, at no per-template or per-note charge. Ambient drafts into the chosen template section by section, and each section is approved before the note is ready to sign.",
  },
  {
    q: "What are dot phrases and macros?",
    a: "Both live in Documentation tools. A dot phrase is your own shortcut that expands to saved wording while you edit. A macro is a saved block assigned to a note section, inserted during review; it can be fixed text in your exact wording, or include a smart field that fills a placeholder from the visit.",
  },
  {
    q: "Can we really use unlimited templates?",
    a: "Yes. A practice can keep as many note templates as it uses, by specialty or visit type. Ambient drafts into the chosen template section by section, custom formatting rules set the default style per section or note-wide, and the clinician approves each section before signing. There is no per-template or per-note charge.",
  },
  {
    q: "Which EHRs does it write to?",
    a: "levitas reads and writes across 70+ electronic health records, including systems that never published a clean API. The practice stays on the record system it already runs.",
  },
  {
    q: "What does the patient app do?",
    a: "Patients can request a medication, order supplies the care plan calls for, and keep a record of mood, anxiety, vaccines, diet, exercise, and calories. Those entries can appear in the ambient note. Requests go to the practice. The app does not prescribe.",
  },
  {
    q: "Does this bill remote patient monitoring for us?",
    a: "Device data and review time can be documented in the note. Whether a practice can bill remote patient monitoring depends on the payer, the device, and the practice’s own billing. levitas does not guarantee reimbursement.",
  },
  {
    q: "How is Ambient different from other AI scribes?",
    a: "Most scribes, including Abridge, Suki, Heidi, and Commure, focus on turning the visit into a note and writing it back; OpenEvidence instead focuses on cited evidence search for clinicians. Ambient combines both: the ambient note, plus a clinical evidence engine around it — answers grounded in public medical sources; linked evidence on every line; and prescribing answers checked before they’re shown. The side-by-side comparison is on the compare page.",
  },
  {
    q: "What is the clinical evidence corpus?",
    a: "Six public collections: openFDA drug-label partitions (CC0 terms), DailyMed exact-version label archives, NCI PDQ health-professional summaries, CDC MMWR Recommendations and Reports plus infection-control guidance, PubMed Central open-access full text, and Europe PMC — the daily PubMed mirror used for targeted acquisition. Individually reviewed public pages such as NIDDK are credited at passage level. Questions are matched to the right kind of evidence before they’re answered. The sources are linked on the evidence page.",
  },
  {
    q: "Can I ask the copilot about a drug label?",
    a: "Yes. Search for a product, pin its exact label version into the chat, and ask about indications, boxed warnings, contraindications, dosing, or route. Follow-up questions keep the pinned label. “Can I use this for X?” is answered from the labeled indications, not from unrelated label facts.",
  },
  {
    q: "Does the copilot make clinical decisions?",
    a: "No. Ambient brings the evidence to the clinician — checked, sourced, and ready to judge. The clinician decides and signs; anything unverified is withheld.",
  },
  {
    q: "How do we start?",
    a: "Request a pilot from the homepage, or write hello@levitas.health. A pilot is a small number of clinicians: voice at the front door, the ambient note, and the app patients use between visits.",
  },
  {
    q: "Where is patient information kept?",
    a: "Visit audio, chart context, and patient-app entries are used to provide the service to the practice. We do not sell personal information. HIPAA and SOC 2 are described on the compliance page.",
  },
  {
    q: "Are you HIPAA compliant?",
    a: "When levitas handles protected health information, it does so as a business associate. A covered-entity practice gets a business associate agreement before that work starts. Access is limited to the job, information is encrypted in transit and at rest, and use is limited to providing the service.",
  },
  {
    q: "What about SOC 2?",
    a: "The security program follows the SOC 2 Trust Services Criteria for security, availability, and confidentiality. That covers who can get in, how changes are made, how vendors are reviewed, and how incidents are handled. A practice can ask hello@levitas.health for the current control summary.",
  },
]

function Faq() {
  const groups: { title: string; items: number[] }[] = [
    { title: "Product and pricing", items: [0, 1, 2, 3] },
    { title: "Ambient, templates and evidence", items: [4, 5, 10, 11, 12, 13] },
    { title: "EHRs, patients and billing", items: [7, 8, 9] },
    { title: "Starting, privacy and security", items: [14, 15, 16, 17] },
  ]

  return (
    <div className="wrap doc-wrap">
      <div className="page-hero">
        <p className="kicker">FAQ</p>
        <h1>Questions, answered plainly.</h1>
        <p className="lead">
          Ambient documentation is ${AMBIENT_PRICE} per clinician per month, or ${AMBIENT_YEAR}
          per clinician per year. The rest of these are the questions practices ask first.
        </p>
      </div>
      {groups.map((group) => (
        <section key={group.title} className="faq-group" data-reveal>
          <h2 className="faq-group-title">{group.title}</h2>
          <div className="faq-list">
            {group.items.map((index) => (
              <details key={faqs[index].q}>
                <summary>{faqs[index].q}</summary>
                <p>{faqs[index].a}</p>
                {faqLinks[index] && (
                  <p className="faq-more">
                    <a href={faqLinks[index].href}>{faqLinks[index].label} →</a>
                  </p>
                )}
              </details>
            ))}
          </div>
        </section>
      ))}

      <div className="cta-band" data-reveal>
        <div>
          <h2>Still deciding?</h2>
          <p>Run Ambient on a handful of real encounters — evidence attached — or write to us.</p>
        </div>
        <p className="hero-actions">
          <a className="btn" href="/pilot">
            Request a pilot
          </a>
          <a className="btn btn-ghost" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </div>
  )
}

const faqLinks: Record<number, { href: string; label: string }> = {
  10: { href: "/compare", label: "See the side-by-side comparison" },
  11: { href: "/evidence", label: "Meet the six public sources" },
  14: { href: "/pilot", label: "Request a pilot" },
  15: { href: "/compliance", label: "How HIPAA and SOC 2 work here" },
}


function Privacy() {
  return (
    <div className="wrap doc-wrap">
      <div className="page-hero">
        <p className="kicker">Privacy</p>
        <h1>Privacy policy</h1>
        <p className="doc-meta">Effective December 1, 2026</p>
        <p className="lead">
          levitas builds software for practices and the patients they care for. This policy
          says what we collect, why, and how to reach us.
        </p>
      </div>

      <section className="doc-block">
        <h2>Who we are</h2>
        <p>
          levitas is based in Mountain View and San Francisco. Privacy questions go to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </section>

      <section className="doc-block">
        <h2>What we collect</h2>
        <p>Depending on how you use the product, that can include:</p>
        <ul>
          <li>Account and practice details: name, email, organization, and role</li>
          <li>Visit audio and the draft note, when a practice turns ambient documentation on</li>
          <li>Chart context the practice connects: medications, conditions, labs, and prior notes</li>
          <li>
            Information a patient chooses to record: mood, anxiety, vaccines, diet, exercise,
            calories
          </li>
          <li>Messages you send us, including a pilot request</li>
        </ul>
      </section>

      <section className="doc-block">
        <h2>How we use it</h2>
        <p>
          We use this information to run the product: prepare the note, answer copilot
          questions with sources shown, write back to the EHR the practice uses, carry a medication
          or supply request to that practice, and respond when you write to us. We do not sell
          personal information.
        </p>
      </section>

      <section className="doc-block">
        <h2>Practices and patients</h2>
        <p>
          The practice decides what clinical information is connected and is responsible for
          its own notices and consents. Before we handle protected health information for a
          covered entity, we enter a business associate agreement with that practice. How
          the service is protected is described on the{" "}
          <a href="/compliance">compliance page</a>. Patients who want a copy of their
          clinical record, or want something corrected, should start with their practice. We
          will help the practice answer.
        </p>
      </section>

      <section className="doc-block">
        <h2>How long we keep it</h2>
        <p>
          We keep information for as long as the practice uses the service, and then for the
          period we need to meet the agreement, resolve a dispute, or follow the law. A
          practice can ask us to delete or return information when the agreement ends, subject
          to those limits.
        </p>
      </section>

      <section className="doc-block">
        <h2>Sharing</h2>
        <p>
          We share information with the practice it belongs to, with vendors who host or
          process it only so we can provide the service, and when the law requires it. Those
          vendors are bound to use it for that purpose.
        </p>
      </section>

      <section className="doc-block">
        <h2>Changes</h2>
        <p>
          If this policy changes, the date at the top will change. Continued use of the
          service after that date is subject to the updated policy.
        </p>
      </section>
    </div>
  )
}

function Terms() {
  return (
    <div className="wrap doc-wrap">
      <div className="page-hero">
        <p className="kicker">Terms</p>
        <h1>Terms of use</h1>
        <p className="doc-meta">Effective December 1, 2026</p>
        <p className="lead">
          These terms cover use of the levitas website and products. The clinician still
          reviews and signs the note.
        </p>
      </div>

      <section className="doc-block">
        <h2>The service</h2>
        <p>
          levitas provides software for the front office, documentation, revenue cycle, and
          the patient between visits. Ambient documentation drafts a note from the visit, the
          chart, and the patient record the practice has connected. It cites the source of a
          line that uses that record. It does not diagnose, prescribe, or decide care. A
          clinician verifies and approves each section before signing.
        </p>
      </section>

      <section className="doc-block">
        <h2>Who may use it</h2>
        <p>
          The website is open to read. The product is for practices and the patients those
          practices invite. You are responsible for the accuracy of what you submit, and for
          having the authority and any consent required to record a visit or connect a chart.
        </p>
      </section>

      <section className="doc-block">
        <h2>Price</h2>
        <p>
          Ambient documentation is ${AMBIENT_PRICE} per clinician per month, or ${AMBIENT_YEAR}
          per clinician per year, in US dollars, unless a written order says otherwise. Voice
          agents, revenue cycle, and the patient app are priced with the practice. Taxes, if
          any, are extra. A pilot is described when you request one. Either side can end a
          month-to-month subscription at the end of the current month by writing to{" "}
          {CONTACT_EMAIL}. A yearly subscription ends at the close of the paid year unless it
          is renewed.
        </p>
      </section>

      <section className="doc-block">
        <h2>Acceptable use</h2>
        <p>
          Do not misuse the service: do not attempt to break it, probe it without permission,
          upload information you have no right to share, or use a draft note as if it had
          already been signed. Patient requests for medication or supplies are requests to the
          practice, not orders filled by levitas.
        </p>
      </section>

      <section className="doc-block">
        <h2>Your content and ours</h2>
        <p>
          The practice and its patients keep their clinical information. You give levitas
          permission to host and process it so we can provide the service. The software, the
          site, and the levitas name stay ours.
        </p>
      </section>

      <section className="doc-block">
        <h2>Disclaimers</h2>
        <p>
          The website and the service are provided as available. Clinical judgment stays with
          the clinician. Reimbursement, including remote patient monitoring, depends on the
          payer, the device, and the practice’s billing. We do not promise a particular
          payment. To the extent the law allows, we are not liable for indirect or
          consequential losses, and our total liability in a year is limited to the fees you
          paid us for the service in that year.
        </p>
      </section>

      <section className="doc-block">
        <h2>Law</h2>
        <p>
          These terms are governed by the laws of the State of California, excluding conflict
          rules. Questions go to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          HIPAA and SOC 2 are described on the <a href="/compliance">compliance page</a>.
        </p>
      </section>
    </div>
  )
}

function Compliance() {
  return (
    <div className="wrap doc-wrap">
      <div className="page-hero">
        <p className="kicker">Compliance</p>
        <h1>HIPAA and SOC 2.</h1>
        <p className="lead">
          Protected health information is handled under HIPAA. The security program follows SOC 2.
        </p>
      </div>

      <p className="doc-meta">Last updated December 1, 2026</p>
      <div className="compliance-grid">
        <article className="price-card compliance-card">
          <p className="kicker">HIPAA</p>
          <h2>A business associate, under agreement.</h2>
          <p>
            levitas handles protected health information only for the practice it serves, and
            only to provide the service. A covered entity receives a business associate agreement
            before that work begins.
          </p>
          <ul>
            <li>Access limited to people who need it for the job</li>
            <li>Encryption in transit and at rest</li>
            <li>Use limited to the minimum the service requires</li>
            <li>Workforce access under confidentiality obligations</li>
            <li>The practice is told if information is compromised</li>
          </ul>
        </article>
        <article className="price-card compliance-card">
          <p className="kicker">SOC 2</p>
          <h2>Security, availability, confidentiality.</h2>
          <p>
            The security program follows the SOC 2 Trust Services Criteria. Controls cover who can
            get in, how the service stays up, and how customer information stays limited to the
            purpose it was given for.
          </p>
          <ul>
            <li>Access control and unique accounts</li>
            <li>Change management for production</li>
            <li>Logging and review of security events</li>
            <li>Vendor review before a processor sees customer data</li>
            <li>Backups and an incident response path</li>
          </ul>
        </article>
      </div>

      <section className="doc-block">
        <h2>What this covers</h2>
        <p>
          Visit audio, chart context, device readings, and what a patient records in the app are
          in scope when a practice connects them. The <a href="/privacy">privacy policy</a> says what is collected. The <a href="/terms">terms of use</a> set the contact-light version. The
          clinician still reviews and signs the note. levitas does not diagnose or prescribe.
        </p>
      </section>

      <section className="doc-block">
        <h2>Ask for the summary</h2>
        <p>
          A practice can request the current control summary, including the business associate
          agreement, from <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </section>
    </div>
  )
}
