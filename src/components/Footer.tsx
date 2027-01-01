import { AMBIENT_URL, COMPANY, CONTACT_EMAIL, SITE_URL } from "../content"
import { CORTEX_PATH, CORTEX_PORTAL_PATH, CORTEX_PROVIDER_URL } from "../cortex/content"

const year = new Date().getFullYear()

const columns = [
  {
    heading: "Product",
    links: [
      { href: CORTEX_PATH, label: "Cortex EHR" },
      { href: CORTEX_PROVIDER_URL, label: "Cortex Provider sign-in ↗" },
      { href: CORTEX_PORTAL_PATH, label: "Cortex Patient Portal" },
      { href: "/ambient", label: "Ambient in depth" },
      { href: "/evidence", label: "Evidence engine" },
      { href: "/compare", label: "Compare scribes" },
      { href: "/platform", label: "Platform" },
      { href: "/patients", label: "Patient app" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    heading: "Company",
    links: [
      { href: "/mission", label: "Mission" },
      { href: "/faq", label: "FAQ" },
      { href: "/pilot", label: "Request a pilot" },
      { href: "/ehrs", label: "EHR integrations" },
      { href: AMBIENT_URL, label: "Open Ambient ↗" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of use" },
      { href: "/compliance", label: "HIPAA & SOC 2" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <a className="logo" href="/">
            <svg className="logo-mark" viewBox="0 0 28 16" aria-hidden="true">
              <path d="M1 10h5l3-7 4 11 3-6h11" />
            </svg>
            {COMPANY}
          </a>
          <p>
            <a href={SITE_URL}>levitas.health</a>
            <span> · Mountain View · San Francisco</span>
          </p>
          <p className="legal">
            levitas supports clinicians and patients. It does not diagnose,
            prescribe, or replace clinical judgment. Medication requests and
            supply orders go to the practice. Patients should talk with their
            clinician before changing treatment. Remote patient monitoring
            depends on payer rules, eligible devices, and the practice’s own
            billing.
          </p>
        </div>
        <nav className="footer-cols" aria-label="Footer">
          {columns.map((column) => (
            <div className="footer-col" key={column.heading}>
              <h3>{column.heading}</h3>
              {column.links.map((item) => (
                <a key={item.label} href={item.href}>
                  {item.label}
                </a>
              ))}
            </div>
          ))}
        </nav>
        <p className="footer-mail">
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <span>© {year} {COMPANY}</span>
        </p>
      </div>
    </footer>
  )
}
