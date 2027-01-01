import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { SITE_URL } from './src/content.ts'
import { cortexPages } from './src/cortex/content.ts'

// Static HTML shells for every remaining SPA route so GitHub Pages serves
// a real 200 (not the 404.html fallback) with per-route title/meta.
const additionalPages = {
  '/mission': {
    title: 'Mission — levitas',
    description: 'Levitas puts a year of patient data into the chart before the clinician prescribes. Read the mission behind the platform.',
    image: '/favicon.svg',
    icon: '/favicon.svg',
  },
  '/platform': {
    title: 'Platform — levitas',
    description: 'Four rooms, one record: voice agents, ambient documentation, revenue cycle, and the patient app on a single clinical record.',
    image: '/favicon.svg',
    icon: '/favicon.svg',
  },
  '/voice': {
    title: 'Voice agents — levitas',
    description: 'The practice line, answered: scheduling, refills, and routing written back into the chart, around the clock.',
    image: '/favicon.svg',
    icon: '/favicon.svg',
  },
  '/revenue': {
    title: 'Revenue cycle — levitas',
    description: 'Getting paid starts at the signed note. Coding context carried through from the same encounter the clinician just signed.',
    image: '/favicon.svg',
    icon: '/favicon.svg',
  },
  '/patients': {
    title: 'Patient app — levitas',
    description: 'The record between visits: medication requests, supplies, mood, diet, activity, and vaccines shared with the practice.',
    image: '/favicon.svg',
    icon: '/favicon.svg',
  },
  '/ehrs': {
    title: 'EHR integrations — levitas',
    description: 'Levitas reads and writes across 70+ EHRs, including legacy systems that never published a clean API.',
    image: '/favicon.svg',
    icon: '/favicon.svg',
  },
  '/compare': {
    title: 'Compare scribes — levitas',
    description: 'Abridge, Suki, Heidi, Commure, and OpenEvidence compared with Levitas Ambient — evidence, labels, and decision support side by side.',
    image: '/favicon.svg',
    icon: '/favicon.svg',
  },
  '/pilot': {
    title: 'Start a pilot — levitas',
    description: 'Pilot Levitas Ambient with a small group of clinicians on real visits, your templates, and your EHR.',
    image: '/favicon.svg',
    icon: '/favicon.svg',
  },
  '/faq': {
    title: 'FAQ — levitas',
    description: 'Pricing, templates, evidence, EHR writeback, HIPAA, and SOC 2 — answered plainly.',
    image: '/favicon.svg',
    icon: '/favicon.svg',
  },
  '/privacy': {
    title: 'Privacy policy — levitas',
    description: 'How Levitas collects, uses, and protects practice and patient information. Effective December 1, 2026.',
    image: '/favicon.svg',
    icon: '/favicon.svg',
  },
  '/terms': {
    title: 'Terms of use — levitas',
    description: 'Terms for using the Levitas website and products, including Ambient pricing and clinical responsibilities.',
    image: '/favicon.svg',
    icon: '/favicon.svg',
  },
  '/compliance': {
    title: 'Compliance — levitas',
    description: 'Levitas handles protected health information under HIPAA business associate agreements; the security program follows SOC 2.',
    image: '/favicon.svg',
    icon: '/favicon.svg',
  },
}

const productPages = {
  ...cortexPages,
  ...additionalPages,
  '/ambient': {
    title: 'Ambient solution — levitas',
    description: 'See how Levitas Ambient helps clinicians document visits and review draft notes with the evidence attached.',
    image: '/ambient-mark.png',
    icon: '/ambient-app-icon.svg',
  },
  '/evidence': {
    title: 'Evidence engine — levitas',
    description: 'Explore how Levitas links evidence to documentation and watch a clinician trace a draft note to the transcript.',
    image: '/demos/ambient-review.webp',
    icon: '/ambient-app-icon.svg',
  },
  '/pricing': {
    title: 'Pricing — levitas',
    description: 'See pricing for Cortex outpatient EHR and Levitas Ambient. Request a quote for your practice.',
    image: '/cortex/outpatient-visit.webp',
    icon: '/favicon.svg',
  },
}

function escapeHtml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function staticPages(): Plugin {
  return {
    name: 'static-pages',
    apply: 'build',
    closeBundle() {
      copyFileSync('dist/index.html', 'dist/404.html')
      const base = readFileSync('dist/index.html', 'utf8')
      const metadataBlock = /<!-- page-metadata:start -->[\s\S]*?<!-- page-metadata:end -->/
      // Keep in sync with src/routes.ts docPaths (+ cortex pages).
      const expectedRoutes = [
        '/mission', '/platform', '/voice', '/ambient', '/evidence', '/revenue', '/patients',
        '/ehrs', '/cortex', '/cortex/workflows', '/cortex/patient-portal', '/compare', '/pricing',
        '/pilot', '/faq', '/privacy', '/terms', '/compliance',
      ]
      const missing = expectedRoutes.filter((path) => !(path in productPages))
      if (missing.length > 0) {
        throw new Error(`static-pages: missing pre-rendered shells for routes: ${missing.join(', ')}`)
      }
      for (const [path, page] of Object.entries(productPages)) {
        const url = `${SITE_URL}${path}/`
        const title = escapeHtml(page.title)
        const description = escapeHtml(page.description)
        const metadata = [
          `<link rel="icon" type="image/svg+xml" href="${page.icon}" />`,
          `<title>${title}</title>`,
          `<meta name="description" content="${description}" />`,
          `<link rel="canonical" href="${url}" />`,
          `<meta property="og:title" content="${title}" />`,
          `<meta property="og:description" content="${description}" />`,
          `<meta property="og:url" content="${url}" />`,
          `<meta property="og:image" content="${SITE_URL}${page.image}" />`,
          '<meta property="og:type" content="website" />',
          '<meta name="twitter:card" content="summary_large_image" />',
        ].join('\n    ')
        const directory = join('dist', path.slice(1))
        mkdirSync(directory, { recursive: true })
        writeFileSync(join(directory, 'index.html'), base.replace(metadataBlock, () => metadata))
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), staticPages()],
})
