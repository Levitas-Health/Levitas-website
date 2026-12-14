import { useEffect } from "react"
import {
  AMBIENT_PRICE,
  AMBIENT_URL,
  AMBIENT_YEAR,
  COMPANY,
  CONTACT_EMAIL,
  ambientFeatures,
  ambientTools,
  compareRows,
  compareVendors,
  chapters,
  corpusSources,
  type CompareLevel,
} from "./content"
import { Patient } from "./components/Patient"
import { YearRing } from "./components/YearRing"
import type { DocPath } from "./routes"

const titles: Record<DocPath, string> = {
  "/mission": "Mission",
  "/platform": "Platform",
  "/ambient": "Ambient solution",
  "/compare": "Compare scribes",
  "/pricing": "Pricing",
  "/faq": "FAQ",
  "/privacy": "Privacy policy",
  "/terms": "Terms",
  "/compliance": "Compliance",
}

export function DocPage({ path }: { path: DocPath }) {
  useEffect(() => {
    document.title = `${titles[path]} — ${COMPANY}`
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
    <main id="top" className={`doc doc-${path.slice(1)}`}>
      {path === "/mission" && <MissionPage />}
      {path === "/platform" && <PlatformPage />}
      {path === "/ambient" && <AmbientPage />}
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
    <span className={`lvl lvl-${level}`} aria-label={LEVEL_LABEL[level]} title={LEVEL_LABEL[level]}>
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

      <section className="doc-block-wide" data-reveal>
        <h2>The year is already being recorded</h2>
        <p>
          On wrists, in homes, and in patients’ own words. Medicine rarely sees it. Closing
          that gap is the mission.
        </p>
        <div className="feature-grid">
          <article className="feature-card">
            <p className="tool-where">On the wrist</p>
            <h3>Wearables</h3>
            <p>Activity, sleep, and heart rate — how the weeks actually went, not how they were remembered.</p>
          </article>
          <article className="feature-card">
            <p className="tool-where">At home</p>
            <h3>Home devices</h3>
            <p>Blood pressure and glucose readings at home — trends between visits, not single office numbers.</p>
          </article>
          <article className="feature-card">
            <p className="tool-where">In their words</p>
            <h3>The patient’s log</h3>
            <p>Mood, diet, symptoms, and questions — the context no device captures, in the patient’s own record.</p>
          </article>
        </div>
      </section>

      <section className="doc-block-wide" data-reveal>
        <h2>What changes when the year is visible</h2>
        <div className="engine-list">
          <article className="engine-row">
            <p className="engine-index">01</p>
            <div>
              <h3>Safer prescribing</h3>
              <p>Adherence, tolerance, and day-to-day effects are visible before a dose changes — not discovered at the next visit.</p>
            </div>
          </article>
          <article className="engine-row">
            <p className="engine-index">02</p>
            <div>
              <h3>Earlier intervention</h3>
              <p>Drift caught in weeks, not quarters — a rising trend acted on while it is still small.</p>
            </div>
          </article>
          <article className="engine-row">
            <p className="engine-index">03</p>
            <div>
              <h3>Visits that start informed</h3>
              <p>No blank chart, no re-asking what the record already knows. The clinician starts where the patient is.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="doc-block-wide" data-reveal>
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
          <a className="btn" href="/#pilot">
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
  const deepChapters = chapters.filter((chapter) => chapter.id === "voice" || chapter.id === "revenue")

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
          <a className="btn btn-ghost" href="/#pilot">
            Request a pilot
          </a>
        </p>
      </div>

      {deepChapters.map((chapter) => (
        <section className="doc-block-wide" id={chapter.id} key={chapter.id} data-reveal>
          <p className="kicker">
            {chapter.n} · {chapter.kicker}
          </p>
          <h2>{chapter.title}</h2>
          <p>{chapter.body}</p>
          <ul>
            {chapter.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>
      ))}

      <Patient />

      <div className="cta-band" data-reveal>
        <div>
          <h2>Ambient scribe and copilot</h2>
          <p>
            The documented room, in depth: linked evidence, the clinical evidence
            copilot, pinned drug labels, and verified decision support.
          </p>
        </div>
        <p className="hero-actions">
          <a className="btn" href="/ambient">
            Explore Ambient
          </a>
          <a className="btn btn-ghost" href="/compare">
            Compare scribes
          </a>
        </p>
      </div>
    </div>
  )
}

function AmbientPage() {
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
          <p className="kicker">Ambient solution</p>
          <h1>Ambient, with the evidence attached.</h1>
          <p className="lead">
            A scribe that drafts the note — plus an evidence engine behind the clinician.
            Linked lines, cited answers, verified guidance. Ambient saves clinicians 2–3 hours
            a day otherwise spent on documentation: less administrative burden, and less of the
            record held in memory between visits.
          </p>
          <p className="hero-actions">
            <a className="btn" href={AMBIENT_URL}>
              Open the ambient solution
            </a>
            <a className="btn btn-ghost" href="/compare">
              Compare with other scribes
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
        <h2>Less burden. More clinician.</h2>
        <div className="phase-rail">
          <div className="phase">
            <p className="phase-when">Time back</p>
            <h3>2–3 hours a day, returned</h3>
            <p>
              Ambient drafts every note from the visit itself, so documentation stops trailing
              into the evening. Clinicians save 2–3 hours a day that used to go to notes — time
              back for patients, and for the work only a clinician can do.
            </p>
          </div>
          <div className="phase">
            <p className="phase-when">Less admin</p>
            <h3>Documentation handles itself</h3>
            <p>
              Your template, macros, dot phrases, and formatting rules are set up once. Every
              draft follows them, section by section, and writes back to your EHR — no retyping,
              no blank page, no administrative drag between visits.
            </p>
          </div>
          <div className="phase">
            <p className="phase-when">Less in your head</p>
            <h3>The record, carried for you</h3>
            <p>
              The chart and the patient’s year are assembled before the visit, and every line
              links to its source. Clinicians stop holding the record in memory — the evidence
              is on the page, cited, when the decision comes.
            </p>
          </div>
        </div>
      </section>

      <section className="doc-block-wide" data-reveal>
        <h2>Before, during, after</h2>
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
      </section>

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

      <section className="doc-block-wide" data-reveal>
        <h2>The corpus behind the answers</h2>
        <p>Five public sources.</p>
        <div className="source-logos">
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

      <section className="doc-block-wide" data-reveal>
        <h2>The engine, piece by piece</h2>
        <div className="engine-list">
          {ambientFeatures.map((feature, index) => (
            <article className="engine-row" key={feature.title}>
              <p className="engine-index">{String(index + 1).padStart(2, "0")}</p>
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="doc-block-wide" id="tools" data-reveal>
        <h2>Dot phrases, macros, templates</h2>
        <p>
          How a practice makes Ambient write the way it already writes — without repeating
          itself all day.
        </p>
        <div className="tools-list">
          {ambientTools.map((tool) => (
            <article className="tool-row" key={tool.name}>
              <p className="tool-where">{tool.where}</p>
              <h3>{tool.name}</h3>
              <p>{tool.body}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="cta-band" data-reveal>
        <div>
          <h2>Ambient, priced plainly</h2>
          <p>
            ${AMBIENT_PRICE}/clinician/month or ${AMBIENT_YEAR}/year — scribe, evidence
            copilot, linked evidence, unlimited templates, writeback. No per-note fee.
          </p>
        </div>
        <p className="hero-actions">
          <a className="btn" href="/#pilot">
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
          <p className="tool-where">levitas</p>
          <h3>Ambient</h3>
          <p>Ambient scribe plus a clinical evidence engine — copilot, corpus, labels, linked evidence.</p>
        </article>
        {compareVendors.map((vendor) => (
          <article className="vendor-card" key={vendor.name}>
            <p className="tool-where">Scribe</p>
            <h3>{vendor.name}</h3>
            <p>{vendor.note}</p>
          </article>
        ))}
      </div>

      <section className="doc-block-wide" data-reveal>
        <h2>Capabilities, side by side</h2>
        <p className="legend-row">
          <span><b className="lvl lvl-core">●</b> Core capability</span>
          <span><b className="lvl lvl-adjacent">◐</b> Partial or adjacent</span>
          <span><b className="lvl lvl-none">○</b> Not emphasized publicly</span>
        </p>
        <div className="compare-wrap">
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
        <h2>Where Ambient is built differently</h2>
        <div className="feature-grid">
          <article className="feature-card">
            <h3>Evidence for the assistant</h3>
            <p>
              Answers grounded in public medical sources, with their origins shown.
            </p>
          </article>
          <article className="feature-card">
            <h3>Labels you can pin</h3>
            <p>
              Exact-version labels pinned to the chat; follow-ups stay on the chosen label.
            </p>
          </article>
          <article className="feature-card">
            <h3>Linked evidence on the note</h3>
            <p>
              Lines carry their source into the draft; fidelity checks show contradictions
              and omissions.
            </p>
          </article>
          <article className="feature-card">
            <h3>Verified decision support</h3>
            <p>
              Checked options with prerequisites stated — nothing unverified reaches you.
            </p>
          </article>
        </div>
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
          <a className="btn" href="/#pilot">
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
    <div className="wrap doc-wrap">
      <div className="page-hero">
        <p className="kicker">Pricing</p>
        <h1>Ambient, ${AMBIENT_PRICE} a month or ${AMBIENT_YEAR} a year.</h1>
        <p className="lead">
          One price for the note a clinician signs. The year of the patient is already in it.
        </p>
      </div>

      <div className="price-grid">
        <article className="price-card">
          <p className="kicker">Monthly</p>
          <p className="price">
            <span>${AMBIENT_PRICE}</span>
            <small>per clinician / month</small>
          </p>
          <p>
            USD. Billed monthly for each clinician who uses the ambient note. No per-note fee.
          </p>
          <ul>
            <li>Chart context before the visit: medications, conditions, labs, prior notes</li>
            <li>Linked evidence on every line that uses the record</li>
            <li>Unlimited custom templates</li>
            <li>The clinician verifies and approves each section, then signs</li>
            <li>A copilot that answers in plain language and cites its sources</li>
            <li>Writeback into the EHR</li>
          </ul>
          <div className="hero-actions">
            <a className="btn" href={AMBIENT_URL}>
              Open the ambient solution
            </a>
            <a className="btn btn-ghost" href="/#pilot">
              Request a pilot
            </a>
          </div>
        </article>

        <article className="price-card">
          <p className="kicker">Yearly</p>
          <p className="price">
            <span>${AMBIENT_YEAR}</span>
            <small>per clinician / year</small>
          </p>
          <p>
            USD. Billed once a year for each clinician who uses the ambient note. Same
            product as the monthly plan. No per-note fee.
          </p>
          <ul>
            <li>Chart context before the visit: medications, conditions, labs, prior notes</li>
            <li>Linked evidence on every line that uses the record</li>
            <li>Unlimited custom templates</li>
            <li>The clinician verifies and approves each section, then signs</li>
            <li>A copilot that answers in plain language and cites its sources</li>
            <li>Writeback into the EHR</li>
          </ul>
          <div className="hero-actions">
            <a className="btn" href={AMBIENT_URL}>
              Open the ambient solution
            </a>
            <a className="btn btn-ghost" href="/#pilot">
              Request a pilot
            </a>
          </div>
        </article>
      </div>

      <section className="doc-block">
        <h2>The rest of the platform</h2>
        <p>
          Voice agents, revenue cycle, and the patient app sit on the same record. They are
          priced with the practice, not as a second ambient fee. Write{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or request a pilot and say
          which rooms you want.
        </p>
      </section>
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
    a: "Yes. A practice can keep as many templates as it uses. The draft follows that structure, section by section, and each section is approved before the note is ready to sign.",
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
    a: "Five public collections: DailyMed drug labels, NCI PDQ summaries, CDC MMWR and guidance, CDC infection-control guidance, and PubMed Central literature. Questions are matched to the right kind of evidence before they’re answered. The sources are linked on the ambient page.",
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
      <div className="faq-list">
        {faqs.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  )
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

      <div className="compliance-grid">
        <article className="price-card">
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
        <article className="price-card">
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
          in scope when a practice connects them. The privacy policy says what is collected. The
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
