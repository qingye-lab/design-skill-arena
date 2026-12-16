import type { ComponentType } from "react"

import { ConceptBuilderShowcase } from "./concept-builder"
import { CraftProductChainShowcase } from "./craft-product-chain"
import { DesignCraftShowcase } from "./design-craft"
import { DesignImpeccableShowcase } from "./design-impeccable"
import { DesignLogicShowcase } from "./design-logic"
import { DesignPlusCraftShowcase } from "./design-plus-craft"
import { ImpeccableFullFlowShowcase } from "./impeccable-full-flow"
import { ProductPolishChainShowcase } from "./product-polish-chain"
import { RawBaselineShowcase } from "./raw-baseline"
import { UxProReferenceShowcase } from "./ux-pro-reference"

export const MODEL_NAME = "Gemini 4 Neon"
export const MODEL_SLUG = "gemini-4-neon"

export const showcaseIds = [
  "raw-baseline",
  "design-logic",
  "design-craft",
  "impeccable-full-flow",
  "ux-pro-reference",
  "concept-builder",
  "design-impeccable",
  "design-plus-craft",
  "product-polish-chain",
  "craft-product-chain",
] as const

export type Gemini4NeonShowcaseId = (typeof showcaseIds)[number]

export function isGemini4NeonShowcaseId(
  value: string
): value is Gemini4NeonShowcaseId {
  return (showcaseIds as readonly string[]).includes(value)
}

export const showcaseTitles: Record<Gemini4NeonShowcaseId, string> = {
  "raw-baseline": "Raw Baseline (none)",
  "design-logic": "Design Logic (frontend-design)",
  "design-craft": "Design Craft (design-craft)",
  "impeccable-full-flow": "Impeccable Full Flow (impeccable)",
  "ux-pro-reference": "UX Pro Reference (ui-ux-pro-max)",
  "concept-builder": "Concept Builder (frontend-app-builder)",
  "design-impeccable": "Design + Impeccable (frontend-design + impeccable)",
  "design-plus-craft": "Design + Craft (frontend-design + design-craft)",
  "product-polish-chain":
    "Product Polish Chain (impeccable + shadcn-best-practices + web-interface-guidelines)",
  "craft-product-chain":
    "Craft Product Chain (design-craft + shadcn-best-practices + web-interface-guidelines)",
}

export const showcaseComponents: Record<Gemini4NeonShowcaseId, ComponentType> = {
  "raw-baseline": RawBaselineShowcase,
  "design-logic": DesignLogicShowcase,
  "design-craft": DesignCraftShowcase,
  "impeccable-full-flow": ImpeccableFullFlowShowcase,
  "ux-pro-reference": UxProReferenceShowcase,
  "concept-builder": ConceptBuilderShowcase,
  "design-impeccable": DesignImpeccableShowcase,
  "design-plus-craft": DesignPlusCraftShowcase,
  "product-polish-chain": ProductPolishChainShowcase,
  "craft-product-chain": CraftProductChainShowcase,
}
