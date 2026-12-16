/*
 * Pure constants for the Claude Sonnet 5.6 Muse showcases.
 * No "use client" here on purpose: the route file reads these on the server
 * (generateStaticParams / generateMetadata).
 */

export const MODEL_SLUG = "claude-sonnet-5.6"
export const MODEL_NAME = "Claude Sonnet 5.6"
/** Model identifier actually reported by the runtime that generated these pages. */
export const MODEL_ID = "claude-sonnet-5-5"

export const showcaseTitles = {
  "raw-baseline": "Raw Baseline",
  "design-logic": "Design Logic",
  "design-craft": "Design Craft",
  "impeccable-full-flow": "Impeccable Full Flow",
  "ux-pro-reference": "UX Pro Reference",
  "concept-builder": "Concept Builder",
  "design-impeccable": "Design + Impeccable",
  "design-plus-craft": "Design + Craft",
  "product-polish-chain": "Product Polish Chain",
  "craft-product-chain": "Craft Product Chain",
} as const

export type ShowcaseId = keyof typeof showcaseTitles

export const showcaseIds = Object.keys(showcaseTitles) as ShowcaseId[]

export const showcaseSkills: Record<ShowcaseId, readonly string[]> = {
  "raw-baseline": ["none"],
  "design-logic": ["frontend-design"],
  "design-craft": ["design-craft"],
  "impeccable-full-flow": ["impeccable"],
  "ux-pro-reference": ["ui-ux-pro-max"],
  "concept-builder": ["frontend-app-builder"],
  "design-impeccable": ["frontend-design", "impeccable"],
  "design-plus-craft": ["frontend-design", "design-craft"],
  "product-polish-chain": ["impeccable", "shadcn-best-practices", "web-interface-guidelines"],
  "craft-product-chain": ["design-craft", "shadcn-best-practices", "web-interface-guidelines"],
}

export function chainLabel(id: ShowcaseId) {
  return showcaseSkills[id].join(" + ")
}

export function isClaudeSonnet56ShowcaseId(value: string): value is ShowcaseId {
  return Object.prototype.hasOwnProperty.call(showcaseTitles, value)
}

/** localStorage key, one per page so saved state never leaks between pages. */
export function storageKey(id: ShowcaseId) {
  return `muse:${MODEL_SLUG}:${id}`
}
