import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { SITE_URL } from './src/content.ts'
import { cortexPages } from './src/cortex/content.ts'

const productPages = {
  ...cortexPages,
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
