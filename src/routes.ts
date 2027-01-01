import { CORTEX_PATH, CORTEX_PORTAL_PATH, CORTEX_WORKFLOWS_PATH } from "./cortex/content"

export const docPaths = [
  "/mission",
  "/platform",
  "/voice",
  "/ambient",
  "/evidence",
  "/revenue",
  "/patients",
  "/ehrs",
  CORTEX_PATH,
  CORTEX_WORKFLOWS_PATH,
  CORTEX_PORTAL_PATH,
  "/compare",
  "/pricing",
  "/pilot",
  "/faq",
  "/privacy",
  "/terms",
  "/compliance",
] as const

export type DocPath = (typeof docPaths)[number]

export function isDocPath(path: string): path is DocPath {
  return (docPaths as readonly string[]).includes(path)
}
