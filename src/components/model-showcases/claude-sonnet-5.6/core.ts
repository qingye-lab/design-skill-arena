"use client"

import { useEffect, useReducer, useRef } from "react"
import type { KeyboardEvent } from "react"

import { MODEL_NAME, chainLabel, storageKey, type ShowcaseId } from "./meta"

/*
 * Headless state for the Claude Sonnet 5.6 Muse pages.
 * Behaviour only: validation, generate state machine, save, export, activity log,
 * simulated forecast. Every page draws its own interface on top of this hook.
 *
 * Determinism: nothing here reads the clock or a random source while rendering.
 * Time stamps are made inside event handlers and timer callbacks only.
 */

export type VariantId = "A" | "B" | "C"
export const VARIANT_IDS: readonly VariantId[] = ["A", "B", "C"]

export type ControlKey = "audience" | "channel" | "tone" | "style"
export const CONTROL_KEYS: readonly ControlKey[] = ["audience", "channel", "tone", "style"]
export const CONTROL_LABELS: Record<ControlKey, string> = {
  audience: "目标受众",
  channel: "投放渠道",
  tone: "语气",
  style: "视觉风格",
}

/** Multipliers applied to the simulated forecast. A missing value counts as 1. */
export type Lift = { reach?: number; ctr?: number; conversion?: number }

export type Option = {
  id: string
  label: string
  hint?: string
  /** Channel: format. Tone: sample voice. Style: look description. */
  detail?: string
  lift?: Lift
  /** Audience only: people reachable before channel multipliers. */
  size?: number
}

export type VariantSpec = {
  id: VariantId
  name: string
  strategy: string
  kicker: string
  /** Copy may use {audience} {channel} {tone} {style} tokens. */
  headline: string
  body: string
  cta: string
  proof: readonly [string, string, string]
  lift: Lift
}

export type Settings = {
  brief: string
  audience: string
  channel: string
  tone: string
  style: string
}

export type StudioSpec = {
  showcaseId: ShowcaseId
  product: string
  tagline: string
  launch: string
  brief: string
  audiences: readonly Option[]
  channels?: readonly Option[]
  tones?: readonly Option[]
  styles?: readonly Option[]
  variants: readonly [VariantSpec, VariantSpec, VariantSpec]
  /** Fixed strings for the first paint of the activity list. */
  recent: readonly [string, string, string]
  stages?: readonly string[]
}

/* ─────────────────────────── shared option catalogues ─────────────────────────── */

export const CHANNELS: readonly Option[] = [
  { id: "wechat", label: "微信生态", hint: "公众号 + 朋友圈", detail: "3:4 首图 · 公众号长文 + 朋友圈广告", lift: { reach: 0.85, ctr: 0.95, conversion: 1.1 } },
  { id: "xhs", label: "小红书", hint: "种草笔记", detail: "3:4 封面 · 九宫格笔记 + 话题", lift: { reach: 1, ctr: 1.15, conversion: 0.95 } },
  { id: "douyin", label: "抖音", hint: "竖屏信息流", detail: "9:16 · 15 秒信息流 + 达人合拍", lift: { reach: 1.55, ctr: 0.9, conversion: 0.8 } },
  { id: "mail", label: "品牌邮件", hint: "会员 EDM", detail: "600px 单栏 · 会员专享邮件", lift: { reach: 0.18, ctr: 1.6, conversion: 1.5 } },
]

export const TONES: readonly Option[] = [
  { id: "steady", label: "克制笃定", hint: "少形容词，多证据", detail: "把话说满之前，先把证据摆出来。", lift: { ctr: 1, conversion: 1.08 } },
  { id: "playful", label: "轻松有梗", hint: "社交平台友好", detail: "认真做产品，不必认真说话。", lift: { reach: 1.06, ctr: 1.14, conversion: 0.94 } },
  { id: "warm", label: "温暖叙事", hint: "讲人和场景", detail: "那个早晨，它刚好在手边。", lift: { ctr: 1.03, conversion: 1.12 } },
  { id: "sharp", label: "锐利直接", hint: "一句话讲完", detail: "更快，更轻，现在就换。", lift: { reach: 1.04, ctr: 1.1, conversion: 1.02 } },
]

export const STYLES: readonly Option[] = [
  { id: "minimal", label: "极简留白", hint: "大面积留白", detail: "单色底、一处强调、克制排版", lift: { ctr: 0.98, conversion: 1.06 } },
  { id: "editorial", label: "编辑排印", hint: "衬线 + 大标题", detail: "杂志式大标题、细线分栏", lift: { ctr: 1.04, conversion: 1.03 } },
  { id: "pop", label: "高对比波普", hint: "高饱和色块", detail: "撞色色块、粗黑体、贴纸感", lift: { reach: 1.08, ctr: 1.12, conversion: 0.95 } },
  { id: "soft", label: "柔和质感", hint: "弥散渐变", detail: "柔光渐变、圆角卡片、微颗粒", lift: { ctr: 1.01, conversion: 1.05 } },
]

/* ─────────────────────────── validation ─────────────────────────── */

export const BRIEF_MIN = 24
export const BRIEF_MAX = 360

export function briefLength(brief: string) {
  return Array.from(brief.trim()).length
}

export function validateBrief(brief: string): string | null {
  const n = briefLength(brief)
  if (n === 0) return "请先填写 Brief：写清产品、受众与上线节点。"
  if (n < BRIEF_MIN) return `Brief 还差 ${BRIEF_MIN - n} 个字：补充产品卖点与上线节点，预测才有依据。`
  if (n > BRIEF_MAX) return `Brief 超出 ${n - BRIEF_MAX} 个字：请精简到 ${BRIEF_MAX} 字以内。`
  return null
}

/* ─────────────────────────── forecast (simulated) ─────────────────────────── */

const BASE_CTR = 0.024
const BASE_CONVERSION = 0.031

const CURVES: Record<VariantId, readonly number[]> = {
  A: [0.1, 0.22, 0.36, 0.5, 0.63, 0.76, 0.88, 1],
  B: [0.22, 0.45, 0.62, 0.74, 0.84, 0.92, 0.97, 1],
  C: [0.05, 0.12, 0.22, 0.36, 0.52, 0.7, 0.86, 1],
}

export type Forecast = {
  reach: number
  ctr: number
  conversion: number
  reachRange: readonly [number, number]
  ctrRange: readonly [number, number]
  conversionRange: readonly [number, number]
  /** Cumulative reach over eight days. */
  curve: readonly number[]
}

function pick(list: readonly Option[], id: string): Option {
  return list.find((o) => o.id === id) ?? list[0]
}

function product(parts: readonly (Lift | undefined)[], key: keyof Lift) {
  return parts.reduce((acc, p) => acc * (p?.[key] ?? 1), 1)
}

function clarity(brief: string) {
  const n = briefLength(brief)
  if (n >= 60) return 1.04
  if (n >= 36) return 1
  return 0.93
}

export type Catalogue = Record<ControlKey, readonly Option[]>

export function catalogue(spec: StudioSpec): Catalogue {
  return {
    audience: spec.audiences,
    channel: spec.channels ?? CHANNELS,
    tone: spec.tones ?? TONES,
    style: spec.styles ?? STYLES,
  }
}

export function forecastFor(spec: StudioSpec, settings: Settings, id: VariantId): Forecast {
  const cat = catalogue(spec)
  const audience = pick(cat.audience, settings.audience)
  const channel = pick(cat.channel, settings.channel)
  const tone = pick(cat.tone, settings.tone)
  const style = pick(cat.style, settings.style)
  const variant = spec.variants.find((v) => v.id === id) ?? spec.variants[0]
  const parts = [audience.lift, channel.lift, tone.lift, style.lift, variant.lift]
  const q = clarity(settings.brief)

  const reach = Math.round(((audience.size ?? 100000) * product(parts, "reach")) / 100) * 100
  const ctr = BASE_CTR * product(parts, "ctr") * q
  const conversion = BASE_CONVERSION * product(parts, "conversion") * q
  return {
    reach,
    ctr,
    conversion,
    reachRange: [Math.round((reach * 0.91) / 100) * 100, Math.round((reach * 1.09) / 100) * 100],
    ctrRange: [ctr * 0.93, ctr * 1.07],
    conversionRange: [conversion * 0.89, conversion * 1.11],
    curve: CURVES[id].map((p) => Math.round(reach * p)),
  }
}

export function formatReach(n: number) {
  if (n >= 10000) return `${(n / 10000).toFixed(1)} 万`
  return n.toLocaleString("en-US")
}

export function formatPercent(x: number, digits = 2) {
  return `${(x * 100).toFixed(digits)}%`
}

/** Relative difference of `value` against `base`, signed, one decimal. */
export function formatDelta(value: number, base: number) {
  if (base === 0) return "0.0%"
  const d = ((value - base) / base) * 100
  const sign = d > 0 ? "+" : d < 0 ? "−" : ""
  return `${sign}${Math.abs(d).toFixed(1)}%`
}

/* ─────────────────────────── rendering helpers ─────────────────────────── */

export type Rendered = {
  variant: VariantSpec
  headline: string
  body: string
  cta: string
  kicker: string
  proof: readonly string[]
  audience: Option
  channel: Option
  tone: Option
  style: Option
}

function fill(text: string, r: Pick<Rendered, "audience" | "channel" | "tone" | "style">) {
  return text.replace(/\{(audience|channel|tone|style)\}/g, (_, k: ControlKey) => r[k].label)
}

export function renderVariant(spec: StudioSpec, settings: Settings, id: VariantId): Rendered {
  const cat = catalogue(spec)
  const sel = {
    audience: pick(cat.audience, settings.audience),
    channel: pick(cat.channel, settings.channel),
    tone: pick(cat.tone, settings.tone),
    style: pick(cat.style, settings.style),
  }
  const variant = spec.variants.find((v) => v.id === id) ?? spec.variants[0]
  return {
    variant,
    headline: fill(variant.headline, sel),
    body: fill(variant.body, sel),
    cta: fill(variant.cta, sel),
    kicker: fill(variant.kicker, sel),
    proof: variant.proof.map((p) => fill(p, sel)),
    ...sel,
  }
}

/** Keyboard roving for tab-like / radio-like button groups. */
export function rovingKeys<T extends string>(
  e: KeyboardEvent<HTMLElement>,
  ids: readonly T[],
  current: T,
  choose: (id: T) => void,
) {
  const i = ids.indexOf(current)
  let next = i
  if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % ids.length
  else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + ids.length) % ids.length
  else if (e.key === "Home") next = 0
  else if (e.key === "End") next = ids.length - 1
  else return
  e.preventDefault()
  const id = ids[next]
  choose(id)
  const root = e.currentTarget.closest<HTMLElement>("[data-roving]")
  root?.querySelector<HTMLElement>(`[data-roving-item="${id}"]`)?.focus()
}

/* ─────────────────────────── state ─────────────────────────── */

export type Phase = "idle" | "loading" | "success" | "error"
export type SaveStatus = "none" | "saved" | "dirty"
export type NoticeTone = "success" | "error" | "info"
export type Notice = { id: number; tone: NoticeTone; text: string }
export type LogKind = "seed" | "generate" | "save" | "export" | "error" | "restore" | "check"
export type LogEntry = { id: number; kind: LogKind; text: string; at: string }
type Snapshot = { run: number; settings: Settings }

type State = {
  settings: Settings
  variant: VariantId
  snapshot: Snapshot
  pending: Settings | null
  phase: Phase
  stage: number
  failNext: boolean
  touched: boolean
  error: string | null
  runCount: number
  savedSig: string | null
  restored: boolean
  notice: Notice | null
  log: LogEntry[]
  seq: number
}

type Action =
  | { type: "field"; key: keyof Settings; value: string }
  | { type: "variant"; id: VariantId }
  | { type: "failNext"; value: boolean }
  | { type: "touch" }
  | { type: "event"; at: string; kind: LogKind; text: string; tone: NoticeTone; touch?: boolean; savedSig?: string }
  | { type: "start"; at: string }
  | { type: "advance" }
  | { type: "resolve"; at: string }
  | { type: "hydrate"; payload: Saved }
  | { type: "dismiss" }

const LOG_LIMIT = 6
export const FAILURE_MESSAGE = "模拟上游服务超时（503）：Brief 与全部控件已保留，点击「重试」再次生成。"
export const DEFAULT_STAGES: readonly string[] = ["解析 Brief", "组合三个创意方向", "运行模拟预测"]
const STAGE_MS = 560

function initialState(spec: StudioSpec): State {
  const settings: Settings = {
    brief: spec.brief,
    audience: spec.audiences[0].id,
    channel: (spec.channels ?? CHANNELS)[0].id,
    tone: (spec.tones ?? TONES)[0].id,
    style: (spec.styles ?? STYLES)[0].id,
  }
  return {
    settings,
    variant: "A",
    snapshot: { run: 0, settings },
    pending: null,
    phase: "idle",
    stage: 0,
    failNext: false,
    touched: false,
    error: null,
    runCount: 0,
    savedSig: null,
    restored: false,
    notice: null,
    log: spec.recent.map((text, i) => ({ id: i + 1, kind: "seed" as const, text, at: "示例" })),
    seq: spec.recent.length,
  }
}

function withEvent(s: State, at: string, kind: LogKind, text: string, tone: NoticeTone): State {
  const seq = s.seq + 1
  return {
    ...s,
    seq,
    notice: { id: seq, tone, text },
    log: [{ id: seq, kind, text, at }, ...s.log].slice(0, LOG_LIMIT),
  }
}

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case "field":
      return { ...s, settings: { ...s.settings, [a.key]: a.value }, notice: s.notice?.tone === "success" ? null : s.notice }
    case "variant":
      return { ...s, variant: a.id }
    case "failNext":
      return { ...s, failNext: a.value }
    case "touch":
      return { ...s, touched: true }
    case "event": {
      const next = withEvent(s, a.at, a.kind, a.text, a.tone)
      return {
        ...next,
        touched: a.touch ? true : next.touched,
        savedSig: a.savedSig ?? next.savedSig,
      }
    }
    case "start":
      return { ...s, phase: "loading", stage: 0, pending: { ...s.settings }, error: null, touched: true, notice: null }
    case "advance":
      return s.phase === "loading" ? { ...s, stage: Math.min(s.stage + 1, 2) } : s
    case "resolve": {
      if (s.phase !== "loading") return s
      if (s.failNext) {
        return {
          ...withEvent(s, a.at, "error", "生成失败 · 模拟上游超时，输入已保留", "error"),
          phase: "error",
          failNext: false,
          error: FAILURE_MESSAGE,
          pending: null,
        }
      }
      const run = s.runCount + 1
      return {
        ...withEvent(s, a.at, "generate", `第 ${run} 稿已生成 · 方向 ${s.variant}`, "success"),
        phase: "success",
        runCount: run,
        snapshot: { run, settings: s.pending ?? s.settings },
        pending: null,
        error: null,
      }
    }
    case "hydrate": {
      if (s.phase !== "idle") return s
      const p = a.payload
      const seq = s.seq + 1
      return {
        ...s,
        settings: p.settings,
        variant: p.variant,
        snapshot: p.snapshot,
        runCount: p.runCount,
        savedSig: signature(p.settings, p.variant, p.snapshot.run),
        restored: true,
        seq,
        notice: { id: seq, tone: "info", text: `已恢复上次保存的工作稿（第 ${p.snapshot.run} 稿）。` },
        log: [{ id: seq, kind: "restore" as const, text: `已从本机恢复第 ${p.snapshot.run} 稿`, at: "已恢复" }, ...p.log].slice(0, LOG_LIMIT),
      }
    }
    case "dismiss":
      return { ...s, notice: null }
  }
}

/* ─────────────────────────── persistence ─────────────────────────── */

type Saved = {
  v: 1
  settings: Settings
  variant: VariantId
  snapshot: Snapshot
  runCount: number
  log: LogEntry[]
}

function signature(settings: Settings, variant: VariantId, run: number) {
  return JSON.stringify([settings, variant, run])
}

function isSettings(v: unknown): v is Settings {
  if (!v || typeof v !== "object") return false
  const o = v as Record<string, unknown>
  return ["brief", "audience", "channel", "tone", "style"].every((k) => typeof o[k] === "string")
}

function readSaved(id: ShowcaseId): Saved | null {
  try {
    const raw = window.localStorage.getItem(storageKey(id))
    if (!raw) return null
    const p = JSON.parse(raw) as Partial<Saved>
    if (p.v !== 1 || !isSettings(p.settings) || !p.snapshot || !isSettings(p.snapshot.settings)) return null
    if (p.variant !== "A" && p.variant !== "B" && p.variant !== "C") return null
    if (typeof p.snapshot.run !== "number" || typeof p.runCount !== "number" || !Array.isArray(p.log)) return null
    return p as Saved
  } catch {
    return null
  }
}

function clock() {
  return new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit", hour12: false })
}

/* ─────────────────────────── export ─────────────────────────── */

export type ExportFormat = "md" | "json"

function buildExport(spec: StudioSpec, s: State, format: ExportFormat) {
  const settings = s.snapshot.settings
  const r = renderVariant(spec, settings, s.variant)
  const forecasts = {
    A: forecastFor(spec, settings, "A"),
    B: forecastFor(spec, settings, "B"),
    C: forecastFor(spec, settings, "C"),
  }
  const f = forecasts[s.variant]
  const name = `muse-${spec.showcaseId}-${s.variant}-run${s.snapshot.run}.${format}`

  if (format === "json") {
    const body = {
      model: MODEL_NAME,
      skills: chainLabel(spec.showcaseId),
      simulated: true,
      product: spec.product,
      run: s.snapshot.run,
      direction: s.variant,
      brief: settings.brief,
      controls: { audience: r.audience.label, channel: r.channel.label, tone: r.tone.label, style: r.style.label },
      copy: { kicker: r.kicker, headline: r.headline, body: r.body, cta: r.cta, proof: r.proof },
      forecast: { reach: f.reach, ctr: f.ctr, conversion: f.conversion, curve: f.curve },
    }
    return { name, mime: "application/json", text: `${JSON.stringify(body, null, 2)}\n` }
  }

  const row = (id: VariantId) => {
    const x = forecasts[id]
    return `| ${id} · ${spec.variants.find((v) => v.id === id)?.name ?? id} | ${formatReach(x.reach)} | ${formatPercent(x.ctr)} | ${formatPercent(x.conversion)} |`
  }
  const text = [
    `# ${spec.product} · Campaign Pack`,
    "",
    `> ${MODEL_NAME} · Muse AI Campaign Studio · 模拟数据，仅供创意决策参考，非真实投放结果。`,
    "",
    "## Brief",
    "",
    settings.brief.trim(),
    "",
    "## 设置",
    "",
    `- 受众：${r.audience.label}`,
    `- 渠道：${r.channel.label}（${r.channel.detail ?? ""}）`,
    `- 语气：${r.tone.label}`,
    `- 视觉风格：${r.style.label}`,
    "",
    `## 创意方向 ${s.variant} · ${r.variant.name}（第 ${s.snapshot.run} 稿）`,
    "",
    `**${r.headline}**`,
    "",
    r.body,
    "",
    `CTA：${r.cta}`,
    "",
    ...r.proof.map((p) => `- ${p}`),
    "",
    "## 模拟预测（本方向）",
    "",
    `- Reach：${formatReach(f.reach)}（${formatReach(f.reachRange[0])} – ${formatReach(f.reachRange[1])}）`,
    `- CTR：${formatPercent(f.ctr)}`,
    `- Conversion：${formatPercent(f.conversion)}`,
    "",
    "## 三个方向对比",
    "",
    "| 方向 | Reach | CTR | Conversion |",
    "| --- | --- | --- | --- |",
    row("A"),
    row("B"),
    row("C"),
    "",
  ].join("\n")
  return { name, mime: "text/markdown", text }
}

function download(name: string, mime: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: `${mime};charset=utf-8` }))
  const a = document.createElement("a")
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/* ─────────────────────────── the hook ─────────────────────────── */

export function useStudio(spec: StudioSpec) {
  const [state, dispatch] = useReducer(reducer, spec, initialState)
  const timers = useRef<number[]>([])

  // Restore a saved draft after mount. It runs from a timer callback so the first paint
  // is always the deterministic default (no hydration mismatch).
  useEffect(() => {
    const id = window.setTimeout(() => {
      const payload = readSaved(spec.showcaseId)
      if (payload) dispatch({ type: "hydrate", payload })
    }, 0)
    return () => window.clearTimeout(id)
  }, [spec.showcaseId])

  useEffect(() => {
    const list = timers.current
    return () => {
      list.forEach((t) => window.clearTimeout(t))
      list.length = 0
    }
  }, [])

  const cat = catalogue(spec)
  const live = {
    audience: pick(cat.audience, state.settings.audience),
    channel: pick(cat.channel, state.settings.channel),
    tone: pick(cat.tone, state.settings.tone),
    style: pick(cat.style, state.settings.style),
  }
  const shown = state.snapshot.settings
  const forecasts: Record<VariantId, Forecast> = {
    A: forecastFor(spec, shown, "A"),
    B: forecastFor(spec, shown, "B"),
    C: forecastFor(spec, shown, "C"),
  }
  const rendered = renderVariant(spec, shown, state.variant)
  const stale = JSON.stringify(state.settings) !== JSON.stringify(state.snapshot.settings)
  const issue = validateBrief(state.settings.brief)
  const sig = signature(state.settings, state.variant, state.snapshot.run)
  const saveStatus: SaveStatus = state.savedSig === null ? "none" : state.savedSig === sig ? "saved" : "dirty"
  const stages = spec.stages ?? DEFAULT_STAGES
  const loading = state.phase === "loading"

  const setField = (key: keyof Settings, value: string) => dispatch({ type: "field", key, value })
  const setVariant = (id: VariantId) => dispatch({ type: "variant", id })

  const generate = () => {
    if (loading) return
    const err = validateBrief(state.settings.brief)
    if (err) {
      dispatch({ type: "event", at: clock(), kind: "check", text: "Brief 未通过校验，未生成", tone: "error", touch: true })
      return
    }
    dispatch({ type: "start", at: clock() })
    const list = timers.current
    list.length = 0
    list.push(window.setTimeout(() => dispatch({ type: "advance" }), STAGE_MS))
    list.push(window.setTimeout(() => dispatch({ type: "advance" }), STAGE_MS * 2))
    list.push(window.setTimeout(() => dispatch({ type: "resolve", at: clock() }), STAGE_MS * 3))
  }

  const save = () => {
    if (loading) return
    const err = validateBrief(state.settings.brief)
    if (err) {
      dispatch({ type: "event", at: clock(), kind: "check", text: "Brief 未通过校验，未保存", tone: "error", touch: true })
      return
    }
    const at = clock()
    const text = `已保存到本机 · 第 ${state.snapshot.run} 稿 · 方向 ${state.variant}`
    const entry: LogEntry = { id: state.seq + 1, kind: "save", text, at }
    const payload: Saved = {
      v: 1,
      settings: state.settings,
      variant: state.variant,
      snapshot: state.snapshot,
      runCount: state.runCount,
      log: [entry, ...state.log].slice(0, LOG_LIMIT),
    }
    try {
      window.localStorage.setItem(storageKey(spec.showcaseId), JSON.stringify(payload))
      dispatch({ type: "event", at, kind: "save", text, tone: "success", savedSig: sig })
    } catch {
      dispatch({ type: "event", at, kind: "error", text: "浏览器禁止了本地存储，未能保存", tone: "error" })
    }
  }

  const exportPack = (format: ExportFormat = "md") => {
    if (loading) return
    const at = clock()
    try {
      const file = buildExport(spec, state, format)
      download(file.name, file.mime, file.text)
      dispatch({ type: "event", at, kind: "export", text: `已导出 ${file.name}`, tone: "success" })
    } catch {
      dispatch({ type: "event", at, kind: "error", text: "导出失败：浏览器拦截了文件下载", tone: "error" })
    }
  }

  const statusText =
    state.phase === "loading"
      ? `${stages[state.stage] ?? stages[stages.length - 1]}…`
      : state.phase === "error"
        ? "生成失败 · 输入已保留"
        : state.snapshot.run === 0
          ? "初稿 · 尚未运行 Generate"
          : stale
            ? `第 ${state.snapshot.run} 稿 · 设置已改动，待重新生成`
            : `第 ${state.snapshot.run} 稿 · 已生成`

  return {
    spec,
    modelName: MODEL_NAME,
    chain: chainLabel(spec.showcaseId),
    settings: state.settings,
    live,
    options: cat,
    setField,
    briefCount: briefLength(state.settings.brief),
    briefIssue: issue,
    briefError: state.touched ? issue : null,
    touchBrief: () => dispatch({ type: "touch" }),
    variant: state.variant,
    setVariant,
    rendered,
    forecast: forecasts[state.variant],
    forecasts,
    run: state.snapshot.run,
    stale,
    phase: state.phase,
    loading,
    stage: state.stage,
    stages,
    error: state.error,
    failNext: state.failNext,
    setFailNext: (value: boolean) => dispatch({ type: "failNext", value }),
    generate,
    retry: generate,
    save,
    saveStatus,
    exportPack,
    statusText,
    notice: state.notice,
    dismissNotice: () => dispatch({ type: "dismiss" }),
    log: state.log,
    restored: state.restored,
  }
}

export type Studio = ReturnType<typeof useStudio>
