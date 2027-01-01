import { useEffect, useRef, useState } from "react"
import { AMBIENT_URL } from "../content"
import { CORTEX_PATH } from "../cortex/content"

const platformMenu = [
  { href: "/voice", label: "Voice agents", desc: "Front office, answered around the clock" },
  { href: "/revenue", label: "Revenue cycle", desc: "Coding context from the signed note" },
  { href: "/patients", label: "Patient app", desc: "The record between visits" },
  { href: "/ehrs", label: "EHR integrations", desc: "How Levitas connects to your existing chart" },
  { href: "/platform", label: "The platform", desc: "Four rooms, one record" },
]

export function Nav({ currentPath = "/" }: { currentPath?: string }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      const max = document.documentElement.scrollHeight - window.innerHeight
      const ratio = max > 0 ? window.scrollY / max : 0
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`
      }
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const close = () => setOpen(false)
  const isCurrent = (href: string) => (href === currentPath ? "page" : undefined)

  return (
    <header className={scrolled || open ? "site-header scrolled" : "site-header"}>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <div className="wrap nav-bar">
        <a className="logo" href="/" onClick={close}>
          <Trace />
          levitas
        </a>
        <nav
          id="site-menu"
          className={open ? "nav-links open" : "nav-links"}
          aria-label="Primary"
        >
          <div className="nav-drop">
            <a href="/platform" onClick={close} aria-current={isCurrent("/platform")}>
              Platform <span aria-hidden="true">▾</span>
            </a>
            <div className="nav-drop-panel">
              {platformMenu.map((item) => (
                <a key={item.href} href={item.href} onClick={close}>
                  <strong>{item.label}</strong>
                  <span>{item.desc}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="nav-drop">
            <a href="/ambient" onClick={close} aria-current={isCurrent("/ambient")}>
              Ambient <span aria-hidden="true">▾</span>
            </a>
            <div className="nav-drop-panel">
              <a href="/ambient" onClick={close} aria-current={isCurrent("/ambient")}>
                <strong>Ambient in depth</strong>
                <span>Copilot, corpus, labels, linked evidence</span>
              </a>
              <a href="/compare" onClick={close} aria-current={isCurrent("/compare")}>
                <strong>Compare scribes</strong>
                <span>Abridge, Suki, Heidi, Commure, OpenEvidence</span>
              </a>
              <a href={AMBIENT_URL} onClick={close}>
                <strong>Open Ambient ↗</strong>
                <span>The product, live</span>
              </a>
            </div>
          </div>
          <a href="/patients" onClick={close} aria-current={isCurrent("/patients")}>
            Patients
          </a>
          <a href={CORTEX_PATH} onClick={close} aria-current={isCurrent(CORTEX_PATH)}>
            Cortex EHR
          </a>
          <a href="/pricing" onClick={close} aria-current={isCurrent("/pricing")}>
            Pricing
          </a>
          <a className="btn btn-small" href="/pilot" onClick={close}>
            Request a pilot
          </a>
        </nav>
        <a className="nav-pilot" href="/pilot" onClick={close}>
          Pilot
        </a>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <i />
          <i />
        </button>
      </div>
    </header>
  )
}

function Trace() {
  return (
    <svg className="logo-mark" viewBox="0 0 28 16" aria-hidden="true">
      <path d="M1 10h5l3-7 4 11 3-6h11" />
    </svg>
  )
}
