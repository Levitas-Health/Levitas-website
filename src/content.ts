export const COMPANY = "levitas"
export const SITE_URL = "https://www.levitas.health"
export const AMBIENT_URL = "https://ambient.levitas.health/"
export const AMBIENT_MARK_URL = "/ambient-mark.svg?v=2"
export const CONTACT_EMAIL = "hello@levitas.health"

export const AMBIENT_PRICE = 99
export const AMBIENT_YEAR = 999

export const nav = [
  { href: "/platform", label: "Platform" },
  { href: "/ambient", label: "Ambient" },
  { href: "/compare", label: "Compare" },
  { href: "/patients", label: "Patients" },
  { href: "/ehrs", label: "EHRs" },
  { href: "/pricing", label: "Pricing" },
]

export const chapters = [
  {
    id: "voice",
    n: "01",
    kicker: "Front office",
    title: "Voice agents",
    body: "The practice line, answered. Scheduling, refills, and routing — written into the chart.",
    points: [
      "Scheduling and rescheduling",
      "Medication refill requests",
      "Routing and after-hours coverage",
      "Reminders and follow-up calls",
    ],
  },
  {
    id: "ambient",
    n: "02",
    kicker: "Documentation",
    title: "Ambient scribe and copilot",
    body: "The note, written from the visit and the year — ready to verify and sign.",
    points: [
      "Saves clinicians 2–3 hours a day of documentation time",
      "Chart context plus the patient’s own record",
      "Linked evidence on every line that uses the record",
      "Unlimited custom templates",
      "Clinician verifies and approves each template section",
      "A copilot that answers in plain language, every line cited",
      "Writeback into the EHR",
    ],
  },
  {
    id: "revenue",
    n: "03",
    kicker: "Back office",
    title: "Revenue cycle",
    body: "Getting paid starts at the signed note — coding carried through from the same encounter.",
    points: [
      "Charge capture from the visit",
      "Coding context tied to the note",
      "Claim follow-through",
      "Device review documented for RPM",
    ],
  },
  {
    id: "care",
    n: "04",
    kicker: "Patient care",
    title: "The app between visits",
    body: "Medication requests, supplies, mood, diet, activity, vaccines — the record between visits, shared with the practice.",
    points: [
      "Medication requests and medical supplies",
      "Mood, anxiety, and how the day went",
      "Vaccines, diet, exercise, and calories",
      "One year, shared with the practice",
    ],
  },
]

export const flow = ["Lived", "Booked", "Heard", "Signed", "Paid"]

export const brief = [
  {
    label: "Blood pressure",
    value: "138/86",
    span: "latest visit reading",
    why: "chart · trending up",
    points: [62, 64, 63, 66, 68, 70, 71, 74],
  },
  {
    label: "A1c",
    value: "7.8%",
    span: "up from 7.4",
    why: "lab · 3 months",
    points: [78, 76, 74, 70, 68, 64, 60, 58],
  },
  {
    label: "Medications",
    value: "3 active",
    span: "1 refill due",
    why: "chart",
    points: [88, 86, 84, 80, 78, 74, 72, 69],
  },
  {
    label: "Mood",
    value: "Heavier",
    span: "on weekdays",
    why: "patient log",
    points: [40, 55, 48, 62, 44, 70, 58, 46],
  },
]

export const roles = ["Clinician", "Practice", "Patient", "Other"]

export const interests = [
  "The whole platform",
  "Voice agents",
  "Ambient documentation",
  "Revenue cycle",
  "Patient app",
]

export const ambientFeatures = [
  {
    title: "Clinical evidence copilot",
    body: "Ask about the visit, the patient, a drug, or the evidence. Answers in plain language, with sources — or an honest “nothing applies.”",
  },
  {
    title: "A curated medical corpus",
    body: "Guidance grounded in public medical sources — labels, guidelines, and literature, linked on this page.",
  },
  {
    title: "Drug labels, pinned to the chat",
    body: "The exact label stays with the conversation — and “can I use this for X?” is answered from what it actually allows.",
  },
  {
    title: "Linked evidence on every line",
    body: "Trust every line: its source is one click away.",
  },
  {
    title: "Decision support that verifies itself",
    body: "Options arrive checked, with prerequisites and open questions — never unverified.",
  },
  {
    title: "Visit-aware, with boundaries",
    body: "Visit-aware where it should be, bounded where it must be.",
  },
]

export const corpusSources = [
  {
    name: "openFDA",
    link: "https://open.fda.gov/",
    logo: "/sources/openfda.svg",
    blurb: "Drug labels (SPL) in bulk under CC0 — human, application-linked labels with set ID and version.",
  },
  {
    name: "DailyMed",
    link: "https://dailymed.nlm.nih.gov/dailymed/",
    logo: "/sources/dailymed.png",
    blurb: "The exact labeled version behind every pinned label — archived and audited, linked at display.",
  },
  {
    name: "NCI PDQ summaries",
    link: "https://www.cancer.gov/publications/pdq",
    logo: "/sources/nci.svg",
    blurb: "Health-professional oncology summaries — attributed excerpts from the official category indexes.",
  },
  {
    name: "CDC",
    link: "https://www.cdc.gov/mmwr/",
    logo: "/sources/cdc.svg",
    blurb: "MMWR Recommendations & Reports (2016–present) and infection-control guidance for healthcare settings.",
  },
  {
    name: "PubMed Central",
    link: "https://pmc.ncbi.nlm.nih.gov/",
    logo: "/sources/pmc.svg",
    blurb: "Open-access full text under CC BY or CC0 — rights verified per article before indexing.",
  },
  {
    name: "Europe PMC",
    link: "https://europepmc.org/",
    logo: "/sources/europepmc.svg",
    blurb: "The daily PubMed mirror behind targeted peer-reviewed acquisition, with NIH full text.",
  },
]

export const ambientTools = [
  {
    name: "Dot phrases",
    where: "Documentation tools",
    body: "Your shortcuts for repeated wording — type one, get the saved text back.",
  },
  {
    name: "Macros",
    where: "Documentation tools → Macros",
    body: "Repeated wording, written once — placed where it belongs, filled from the visit.",
  },
  {
    name: "Unlimited templates",
    where: "Note templates",
    body: "As many templates as you use. Drafted section by section; no per-note fee.",
  },
  {
    name: "Custom formatting",
    where: "Documentation tools → Custom formatting",
    body: "Your style rules, per section or note-wide — previewed before you rely on them.",
  },
  {
    name: "Linked evidence pane",
    where: "Note history → Linked evidence",
    body: "After the visit: open the excerpt, read its context, or jump to the transcript moment.",
  },
  {
    name: "Smart Update / Smart Edit",
    where: "AI actions on a section",
    body: "Describe the revision, read the result, then copy it in — nothing lands unreviewed.",
  },
  {
    name: "Note templates & preferences",
    where: "Documentation tools",
    body: "Template choices and defaults in one place — no blank-page starts.",
  },
  {
    name: "Dictation & voice commands",
    where: "Ambient editor",
    body: "Speak into the editor; Voice commands lists every phrase it recognizes.",
  },
]

export type CompareLevel = "core" | "adjacent" | "none"

export const compareVendors = [
  {
    name: "Abridge",
    where: "Ambient scribe",
    note: "Enterprise ambient documentation with deep health-system and EHR integration.",
  },
  {
    name: "Suki",
    where: "Voice assistant",
    note: "Voice-first assistant for documentation and administrative actions.",
  },
  {
    name: "Heidi",
    where: "Ambient scribe",
    note: "Fast, simple AI scribe deployment used in many countries and specialties.",
  },
  {
    name: "Commure",
    where: "Ambient + revenue cycle",
    note: "Ambient documentation paired with administrative and revenue-cycle automation.",
  },
  {
    name: "OpenEvidence",
    where: "Evidence search",
    note: "AI evidence search for clinicians — cited answers from medical literature and guidelines, not a scribe.",
  },
]

export const compareRows: {
  capability: string
  ambient: CompareLevel
  abridge: CompareLevel
  suki: CompareLevel
  heidi: CompareLevel
  commure: CompareLevel
  openevidence: CompareLevel
}[] = [
  {
    capability: "Ambient capture, drafted in the practice’s own template",
    ambient: "core",
    abridge: "core",
    suki: "core",
    heidi: "core",
    commure: "core",
    openevidence: "none",
  },
  {
    capability: "Writeback into the EHR of record",
    ambient: "core",
    abridge: "core",
    suki: "core",
    heidi: "core",
    commure: "core",
    openevidence: "none",
  },
  {
    capability: "Linked evidence beside every line that uses the record",
    ambient: "core",
    abridge: "adjacent",
    suki: "adjacent",
    heidi: "none",
    commure: "none",
    openevidence: "none",
  },
  {
    capability: "Copilot that answers about this visit and chart, sources shown",
    ambient: "core",
    abridge: "adjacent",
    suki: "adjacent",
    heidi: "adjacent",
    commure: "adjacent",
    openevidence: "core",
  },
  {
    capability: "Curated medical corpus: guidelines, literature, and public-health guidance",
    ambient: "core",
    abridge: "none",
    suki: "none",
    heidi: "none",
    commure: "none",
    openevidence: "core",
  },
  {
    capability: "Drug-label library with pinned-version questions in chat",
    ambient: "core",
    abridge: "none",
    suki: "none",
    heidi: "none",
    commure: "none",
    openevidence: "adjacent",
  },
  {
    capability: "Prescribing decision support: sourced options, prerequisites, verification checks",
    ambient: "core",
    abridge: "none",
    suki: "none",
    heidi: "none",
    commure: "none",
    openevidence: "adjacent",
  },
  {
    capability: "Patient-context answers (medications, allergies, history) gated to the visit",
    ambient: "core",
    abridge: "adjacent",
    suki: "adjacent",
    heidi: "adjacent",
    commure: "adjacent",
    openevidence: "none",
  },
]
