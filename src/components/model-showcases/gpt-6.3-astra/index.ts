import type { ComponentType } from "react"
import RawBaseline from "./raw-baseline"
import DesignLogic from "./design-logic"
import DesignCraft from "./design-craft"
import ImpeccableFullFlow from "./impeccable-full-flow"
import UxProReference from "./ux-pro-reference"
import ConceptBuilder from "./concept-builder"
import DesignImpeccable from "./design-impeccable"
import DesignPlusCraft from "./design-plus-craft"
import ProductPolishChain from "./product-polish-chain"
import CraftProductChain from "./craft-product-chain"

export const MODEL_NAME = "GPT-6.3 Astra"
export const MODEL_SLUG = "gpt-6.3-astra"
export const MODEL_ID = "gpt-6.3-astra"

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

export function isAstra63ShowcaseId(value: string): value is ShowcaseId {
  return Object.prototype.hasOwnProperty.call(showcaseTitles, value)
}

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

export const showcaseComponents: Record<ShowcaseId, ComponentType> = {
  "raw-baseline": RawBaseline,
  "design-logic": DesignLogic,
  "design-craft": DesignCraft,
  "impeccable-full-flow": ImpeccableFullFlow,
  "ux-pro-reference": UxProReference,
  "concept-builder": ConceptBuilder,
  "design-impeccable": DesignImpeccable,
  "design-plus-craft": DesignPlusCraft,
  "product-polish-chain": ProductPolishChain,
  "craft-product-chain": CraftProductChain,
}
