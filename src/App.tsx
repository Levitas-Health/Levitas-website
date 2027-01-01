import { useEffect } from "react"
import { EvidenceStrip } from "./components/EvidenceStrip"
import { Ehrs } from "./components/Ehrs"
import { Footer } from "./components/Footer"
import { Hero } from "./components/Hero"
import { Nav } from "./components/Nav"
import { Note } from "./components/Note"
import { Platform } from "./components/Platform"
import { CortexHomePromo } from "./cortex/CortexOverview"
import { DocPage } from "./pages"
import { isDocPath } from "./routes"
import { useReveal } from "./useReveal"

function currentPath() {
  const path = window.location.pathname.replace(/\/$/, "")
  return path === "" ? "/" : path
}

export default function App() {
  useReveal()
  const path = currentPath()

  // Pointer-tracked 3D tilt on cards and panels (fine pointers only,
  // disabled for reduced-motion users).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (!window.matchMedia("(pointer: fine)").matches) return
    const elements = document.querySelectorAll<HTMLElement>(
      ".feature-card, .evidence-panel, .brief-strip, .vendor-card, .timeline-card, .price-card, .phone-wrap, .intent-example, .source-logos a, .source-tile, .paper, .tool-row, .phase, .scene-card",
    )
    const cleanups: (() => void)[] = []
    elements.forEach((el) => {
      const onMove = (event: MouseEvent) => {
        const rect = el.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - 0.5
        const y = (event.clientY - rect.top) / rect.height - 0.5
        el.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-2px)`
      }
      const onLeave = () => {
        el.style.transform = ""
      }
      el.addEventListener("mousemove", onMove)
      el.addEventListener("mouseleave", onLeave)
      cleanups.push(() => {
        el.removeEventListener("mousemove", onMove)
        el.removeEventListener("mouseleave", onLeave)
        el.style.transform = ""
      })
    })
    // Mouse-follow glow on heroes (CSS vars consumed by radial gradients).
    const heroes = document.querySelectorAll<HTMLElement>(
      ".hero--center, .amb-hero, .page-hero",
    )
    heroes.forEach((el) => {
      const onMove = (event: MouseEvent) => {
        const rect = el.getBoundingClientRect()
        el.style.setProperty(
          "--gx",
          `${(((event.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`,
        )
        el.style.setProperty(
          "--gy",
          `${(((event.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`,
        )
      }
      el.addEventListener("mousemove", onMove)
      cleanups.push(() => el.removeEventListener("mousemove", onMove))
    })

    return () => cleanups.forEach((fn) => fn())
  }, [])

  return (
    <>
      <a className="skip" href="#top">
        Skip to content
      </a>
      <Nav currentPath={path} />
      {isDocPath(path) ? (
        <DocPage path={path} />
      ) : (
        <main id="top">
          <Hero />
          <Platform />
          <CortexHomePromo />
          <Note />
          <EvidenceStrip />
          <Ehrs />
          <section className="ambient-deep">
            <div className="wrap">
              <div className="cta-band" data-reveal>
                <div>
                  <h2>See it on your visits.</h2>
                  <p>
                    A small pilot: your templates, your EHR, real encounters — evidence attached.
                    Setup is part of the pilot, not a separate invoice.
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
          </section>
        </main>
      )}
      <Footer />
    </>
  )
}
