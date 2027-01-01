import { useEffect } from "react"

export function useReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      nodes.forEach((node) => node.classList.add("is-in"))
      return
    }

    // Reveal anything already in (or near) the viewport right away so the
    // first paint never looks blank; observe the rest on scroll.
    const vh = window.innerHeight
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add("is-in")
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    )

    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect()
      if (rect.top < vh * 0.92) {
        node.classList.add("is-in")
      } else {
        observer.observe(node)
      }
    })

    // Safety net: never leave content hidden if IO stalls.
    const timer = window.setTimeout(() => {
      nodes.forEach((node) => node.classList.add("is-in"))
      observer.disconnect()
    }, 2600)

    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [])
}
