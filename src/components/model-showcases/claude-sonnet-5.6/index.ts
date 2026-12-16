import type { ComponentType } from "react"

import ConceptBuilder from "./concept-builder"
import CraftProductChain from "./craft-product-chain"
import DesignCraft from "./design-craft"
import DesignImpeccable from "./design-impeccable"
import DesignLogic from "./design-logic"
import DesignPlusCraft from "./design-plus-craft"
import ImpeccableFullFlow from "./impeccable-full-flow"
import ProductPolishChain from "./product-polish-chain"
import RawBaseline from "./raw-baseline"
import UxProReference from "./ux-pro-reference"
import type { ShowcaseId } from "./meta"

export {
  MODEL_ID,
  MODEL_NAME,
  MODEL_SLUG,
  chainLabel,
  isClaudeSonnet56ShowcaseId,
  showcaseIds,
  showcaseSkills,
  showcaseTitles,
  type ShowcaseId,
} from "./meta"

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
