import { describe, expect, it } from "vitest"
import { existsSync, readFileSync } from "node:fs"
import path from "node:path"

import { skills } from "@/data/skills"
import { allModels, showcases } from "@/data/showcases"
import { messages } from "@/i18n"

const orthogonalModels = [
  "GPT-6.3 Astra",
  "Gemini 4 Neon",
  "Claude Sonnet 5.6",
]
const legacyModels = [
  "Opus 5.5",
  "GPT-6 Sol",
  "GPT-6 Luna",
  "Hy4",
  "DeepSeek V4.1 flash",
  "GPT-5.5",
  "Qwen 3.7 Max",
  "Kimi 2.7 Code",
  "Gemini 3.1 Pro",
  "GPT 5.6 Sol",
  "Kimi K3",
  "Qwen 3.8 Max",
  "GLM 5.3 Flash",
  "DeepSeek V4 flash 0731",
  "GPT 6 Astra",
  "Fable 5.1",
  "GLM 5.2",
  "Claude Opus 4.8",
  "Claude Opus 5",
  "Claude sonnet 5",
]
const expectedModels = [...orthogonalModels, ...legacyModels]
const newestModelsFirst = [
  "GPT-6.3 Astra",
  "Gemini 4 Neon",
  "Claude Sonnet 5.6",
  "Opus 5.5",
  "GPT-6 Sol",
  "GPT-6 Luna",
  "Hy4",
  "DeepSeek V4.1 flash",
  "Fable 5.1",
  "GPT 6 Astra",
  "Claude Opus 5",
  "Claude sonnet 5",
  "DeepSeek V4 flash 0731",
  "GLM 5.3 Flash",
  "Qwen 3.8 Max",
  "Kimi K3",
  "GPT 5.6 Sol",
  "Gemini 3.1 Pro",
  "Claude Opus 4.8",
  "GLM 5.2",
  "Kimi 2.7 Code",
  "Qwen 3.7 Max",
  "GPT-5.5",
]

describe("showcases", () => {
  it("keeps all model showcase collections", () => {
    expect(showcases).toHaveLength(orthogonalModels.length * 10 + legacyModels.length * 18)
  })

  it("keeps 10 orthogonal showcases for new models and 18 for legacy models", () => {
    expect(new Set(showcases.map((item) => item.model))).toEqual(new Set(expectedModels))
    orthogonalModels.forEach((model) => {
      expect(showcases.filter((item) => item.model === model)).toHaveLength(10)
    })
    legacyModels.forEach((model) => {
      expect(showcases.filter((item) => item.model === model)).toHaveLength(18)
    })
  })

  it("has stable unique ids", () => {
    const ids = showcases.map((item) => item.id)

    expect(new Set(ids).size).toBe(ids.length)
  })

  it("orders filters and gallery with newest design-craft models first", () => {
    expect(allModels).toEqual(newestModelsFirst)
    expect(showcases.slice(0, orthogonalModels.length).map((item) => item.title)).toEqual(
      orthogonalModels.map(() => "Design Craft")
    )
    expect(showcases.slice(0, orthogonalModels.length).map((item) => item.model)).toEqual(orthogonalModels)
    const designLogicWorks = showcases.filter((item) => (item.sourceUrl ?? item.id) === "design-logic")
    expect(designLogicWorks.map((item) => item.model)).toEqual(newestModelsFirst)
  })

  it("points gallery covers to existing compressed images", () => {
    showcases.forEach((item) => {
      const [screenshotPath, query] = item.screenshots.desktop.split("?")

      expect(screenshotPath.endsWith(".webp")).toBe(true)
      expect(query).toMatch(/^v=[0-9a-f]{12}$/)
      expect(existsSync(path.join(process.cwd(), "public", screenshotPath.replace(/^\/+/, "")))).toBe(true)
    })
  })

  it("allows voting for every registered model slug", () => {
    const votesSource = readFileSync(path.join(process.cwd(), "functions/api/votes.js"), "utf8")
    const modelSlugs = new Set(
      showcases.map((item) => {
        const sourceId = item.sourceUrl ?? item.id

        return item.id.endsWith(`-${sourceId}`) ? item.id.slice(0, -(sourceId.length + 1)) : item.id
      })
    )

    modelSlugs.forEach((slug) => {
      expect(votesSource).toContain(`"${slug}"`)
    })
  })

  it("keeps homepage actions and skill summaries localized", () => {
    expect(messages["en-US"].common.prompt).toBe("View prompt")
    expect(messages["en-US"].common.skillsSummary).toBe("Skills summary")
    expect(messages["en-US"].common.copyPrompt).toBe("Copy prompt")
    expect(skills.every((skill) => skill.summaryEn?.trim())).toBe(true)
  })
})
