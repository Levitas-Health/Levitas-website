export const docPaths = [
  "/mission",
  "/platform",
  "/voice",
  "/ambient",
  "/evidence",
  "/revenue",
  "/patients",
  "/ehrs",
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
