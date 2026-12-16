"use client"

import { useRef } from "react"
import { Plus_Jakarta_Sans } from "next/font/google"
import { AlertCircle, Check, Clock, Download, Leaf, LoaderCircle, Package, RotateCcw, Save, Soup, Wheat } from "lucide-react"

import {
  BRIEF_MAX,
  CONTROL_KEYS,
  CONTROL_LABELS,
  VARIANT_IDS,
  formatDelta,
  formatPercent,
  formatReach,
  rovingKeys,
  useStudio,
  type Studio,
  type StudioSpec,
  type VariantId,
} from "./core"

/*
 * ui-ux-pro-max: the search tool was run twice (see PROVENANCE.md). The first design-system query
 * returned a storytelling pattern + brutalism, which does not fit a workbench, so it was retried
 * with a tool-oriented query. The retry returned Flat Design: teal #0D9488 primary, action orange
 * #EA580C, ground #F0FDFA, ink #134E4A, border #99F6E4, destructive #DC2626, Plus Jakarta Sans,
 * no shadows or gradients, 150-200ms transitions, one primary CTA per screen.
 * Applied rules: 44px targets, inline validation on blur, error below the field wired with
 * aria-describedby, focusable error summary after a failed submit, loading as skeleton + aria-busy
 * + progress, error recovery with a retry, charts with direct labels, forecast line with a
 * confidence band, dashed secondary series and a visible data table fallback.
 */

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--ux-sans" })
const CJK = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC",system-ui,sans-serif'
const SERIF = '"Songti SC","Noto Serif CJK SC","Source Han Serif SC",serif'

const spec: StudioSpec = {
  showcaseId: "ux-pro-reference",
  product: "鲜序「一人食」周配盒",
  tagline: "一人份，15 分钟，不浪费",
  launch: "6 月 3 日上线",
  brief:
    "鲜序「一人食」周配盒：每周四冷链送达 5 份一人份半成品食材，蔬菜已切配、酱料已调好，15 分钟上桌，不加防腐剂。6 月 3 日上线，首周体验价 99 元（原价 168 元）。让一个人吃饭也能吃得认真。",
  audiences: [
    { id: "solo", label: "独居上班族", hint: "晚餐常点外卖", size: 520000, lift: { ctr: 1.06, conversion: 1.12 } },
    { id: "fit", label: "健身增肌人群", hint: "关注热量与蛋白质", size: 240000, lift: { ctr: 1.16, conversion: 1.24 } },
    { id: "student", label: "新手下厨的学生", hint: "预算敏感", size: 330000, lift: { ctr: 1.02, conversion: 0.82 } },
  ],
  variants: [
    {
      id: "A",
      name: "15 分钟上桌",
      strategy: "效率理性：半成品食材，15 分钟吃上热饭",
      kicker: "6 月 3 日上线",
      headline: "下班回家，15 分钟吃上热饭。",
      body: "食材已切配，酱料已调好，一人份刚刚好。不用再为「买一整把葱」发愁，{audience}的工作日晚餐可以这样简单。",
      cta: "首周体验价 99 元",
      proof: ["每周四冷链送达 5 份", "15 分钟上桌，食材已切配", "不加防腐剂"],
      lift: {},
    },
    {
      id: "B",
      name: "不再浪费",
      strategy: "价值主张：按一人量配好，用多少送多少",
      kicker: "一人份的好处",
      headline: "一个人吃饭，也不用扔掉半棵白菜。",
      body: "每份食材按一人量配好，用多少送多少。{tone}地说一句：好好吃饭，不需要排场。",
      cta: "领取首周 99 元体验价",
      proof: ["每份刚好一人量", "菜谱卡标注热量与蛋白质", "任何一周都可以跳过"],
      lift: { reach: 1.15, ctr: 1.1, conversion: 0.9 },
    },
    {
      id: "C",
      name: "吃饱也吃好",
      strategy: "健康场景：热量与蛋白质看得见",
      kicker: "按目标选择周配",
      headline: "每餐 30 克蛋白，吃出你想要的样子。",
      body: "每份食材都标注热量与蛋白质，搭配了{audience}常用的训练日菜谱，不用再自己算。",
      cta: "按目标选择周配",
      proof: ["每份 30 克蛋白质", "训练日与休息日两套菜谱", "可按热量目标调整份量"],
      lift: { reach: 0.85, ctr: 0.96, conversion: 1.3 },
    },
  ],
  recent: ["Brief 已导入：鲜序一人食周配盒", "受众洞察完成：3 个人群包", "渠道排期草稿：小红书与微信"],
}

const ICONS = [Package, Clock, Leaf]
const SERIES: Record<VariantId, string> = { A: "#0D9488", B: "#EA580C", C: "#475569" }

type Look = { bg: string; fg: string; sub: string; chip: string; chipFg: string; rule: string; serif?: boolean }
const LOOKS: Record<string, Look> = {
  minimal: { bg: "#FFFFFF", fg: "#134E4A", sub: "#3F5B59", chip: "#0D9488", chipFg: "#000000", rule: "#99F6E4" },
  editorial: { bg: "#E1F5F0", fg: "#0F3F3B", sub: "#2F5551", chip: "#134E4A", chipFg: "#FFFFFF", rule: "#134E4A", serif: true },
  pop: { bg: "#EA580C", fg: "#000000", sub: "#2A1205", chip: "#000000", chipFg: "#FFFFFF", rule: "#000000" },
  soft: { bg: "#CCF1EA", fg: "#134E4A", sub: "#2C5A56", chip: "#134E4A", chipFg: "#FFFFFF", rule: "#0D9488" },
}

const FOCUS = "focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#134E4A]"
const CARD = "min-w-0 rounded-xl border-2 border-[#99F6E4] bg-white p-5 sm:p-6"

export default function UxProReference() {
  const m = useStudio(spec)
  const summary = useRef<HTMLDivElement>(null)

  const onGenerate = () => {
    const invalid = Boolean(m.briefIssue)
    m.generate()
    if (invalid) window.setTimeout(() => summary.current?.focus(), 0)
  }

  return (
    <div className={`${jakarta.variable} ux-root min-h-screen bg-[#F0FDFA] text-[#134E4A]`} style={{ fontFamily: `var(--ux-sans), ${CJK}` }}>
      <style>{`
        .ux-root ::selection { background: #0D9488; color: #000; }
        .ux-num { font-variant-numeric: tabular-nums; }
        .ux-serif { font-family: ${SERIF}; }
        .ux-skel { background: linear-gradient(90deg, #CCF1EA 0%, #E8FAF6 50%, #CCF1EA 100%); background-size: 200% 100%; animation: ux-shimmer 1.2s linear infinite; }
        .ux-pop { animation: ux-pop 180ms ease-out both; }
        @keyframes ux-shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
        @keyframes ux-pop { from { opacity: 0; transform: scale(0.985); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .ux-skel, .ux-pop { animation: none; } .ux-bar { transition: none !important; } }
      `}</style>

      <header className="bg-[#134E4A] text-white">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
          <p className="text-lg font-bold">Muse <span className="text-sm font-medium text-[#99F6E4]">AI Campaign Studio</span></p>
          <p className="flex flex-wrap items-center gap-2 text-sm">
            <span className="rounded-md bg-[#99F6E4] px-2.5 py-1 font-semibold text-[#134E4A]">{m.modelName}</span>
            <span className="rounded-md border border-[#99F6E4]/60 px-2.5 py-1">{m.chain}</span>
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-[1360px] space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div className="min-w-0">
            <h1 className="break-words text-[1.75rem] font-bold leading-tight sm:text-4xl">{spec.product}</h1>
            <p className="mt-1.5 text-base text-[#3F5B59]">{spec.tagline}，{spec.launch}</p>
          </div>
          <Actions m={m} onGenerate={onGenerate} />
        </div>

        <Status m={m} summary={summary} />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <section className={CARD} aria-labelledby="ux-h-brief">
            <h2 id="ux-h-brief" className="text-lg font-bold"><span className="mr-2 inline-grid size-7 place-items-center rounded-full bg-[#0D9488] text-sm text-black" aria-hidden>1</span>Brief 与设置</h2>
            <BriefForm m={m} />
          </section>
          <section className={CARD} aria-labelledby="ux-h-prev">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="ux-h-prev" className="text-lg font-bold"><span className="mr-2 inline-grid size-7 place-items-center rounded-full bg-[#0D9488] text-sm text-black" aria-hidden>2</span>创意方向</h2>
              <div role="tablist" aria-label="创意方向" data-roving className="grid min-w-0 grid-cols-3 gap-1 rounded-xl bg-[#E1F5F0] p-1">
                {VARIANT_IDS.map((id) => {
                  const on = m.variant === id
                  return (
                    <button
                      key={id}
                      role="tab"
                      id={`ux-tab-${id}`}
                      aria-selected={on}
                      aria-controls="ux-panel"
                      tabIndex={on ? 0 : -1}
                      data-roving-item={id}
                      onClick={() => m.setVariant(id)}
                      onKeyDown={(e) => rovingKeys(e, VARIANT_IDS, m.variant, m.setVariant)}
                      className={`min-h-11 min-w-[3.25rem] cursor-pointer rounded-lg px-3 text-sm font-bold transition-colors duration-150 ${FOCUS} ${on ? "bg-[#134E4A] text-white" : "text-[#134E4A] hover:bg-[#CCF1EA] active:bg-[#99F6E4]"}`}
                    >
                      {id}
                    </button>
                  )
                })}
              </div>
            </div>
            <p className="mt-2 text-sm text-[#3F5B59]">方向 {m.variant}，{m.rendered.variant.name}。{m.rendered.variant.strategy}。</p>
            <div id="ux-panel" role="tabpanel" aria-labelledby={`ux-tab-${m.variant}`} aria-busy={m.loading} className="mt-4">
              <Preview m={m} />
            </div>
          </section>
        </div>

        <section className={CARD} aria-labelledby="ux-h-fc">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="ux-h-fc" className="text-lg font-bold"><span className="mr-2 inline-grid size-7 place-items-center rounded-full bg-[#0D9488] text-sm text-black" aria-hidden>3</span>模拟预测</h2>
            <p className="rounded-md bg-[#FFEDD5] px-2.5 py-1 text-sm font-semibold text-[#7C2D12]">模拟数据，非真实投放结果</p>
          </div>
          <Forecast m={m} />
        </section>

        <section className={CARD} aria-labelledby="ux-h-log">
          <h2 id="ux-h-log" className="text-lg font-bold">最近活动</h2>
          <ul className="mt-3 divide-y-2 divide-[#E1F5F0]">
            {m.log.map((e) => (
              <li key={e.id} className="flex items-start justify-between gap-4 py-2.5 text-[15px]">
                <span className={`min-w-0 break-words ${e.kind === "error" || e.kind === "check" ? "font-semibold text-[#B91C1C]" : ""}`}>{e.text}</span>
                <span className="ux-num shrink-0 text-sm text-[#3F5B59]">{e.at}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}

function Actions({ m, onGenerate }: { m: Studio; onGenerate: () => void }) {
  const failed = m.phase === "error"
  const base = `inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg px-5 text-[15px] font-bold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-45 ${FOCUS}`
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" onClick={onGenerate} disabled={m.loading} className={`${base} bg-[#EA580C] text-black hover:bg-[#F97316] active:bg-[#C2410C]`}>
        {m.loading ? <LoaderCircle className="size-[18px] motion-safe:animate-spin" aria-hidden /> : failed ? <RotateCcw className="size-[18px]" aria-hidden /> : null}
        {m.loading ? "生成中" : failed ? "重试" : "Generate"}
      </button>
      <button type="button" onClick={m.save} disabled={m.loading} className={`${base} border-2 border-[#134E4A] bg-white hover:bg-[#CCF1EA] active:bg-[#99F6E4]`}>
        <Save className="size-[18px]" aria-hidden /> Save
      </button>
      <button type="button" onClick={() => m.exportPack("md")} disabled={m.loading} className={`${base} border-2 border-[#134E4A] bg-white hover:bg-[#CCF1EA] active:bg-[#99F6E4]`}>
        <Download className="size-[18px]" aria-hidden /> Export
      </button>
    </div>
  )
}

function Status({ m, summary }: { m: Studio; summary: React.RefObject<HTMLDivElement | null> }) {
  return (
    <div aria-live="polite" className="space-y-3">
      {m.briefError ? (
        <div ref={summary} role="alert" tabIndex={-1} aria-labelledby="ux-err-title" className="rounded-xl border-2 border-[#DC2626] bg-[#FEF2F2] p-4 text-[#7F1D1D] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#134E4A]">
          <h2 id="ux-err-title" className="flex items-center gap-2 text-base font-bold"><AlertCircle className="size-5 shrink-0" aria-hidden /> 有 1 个问题需要处理</h2>
          <p className="mt-1 text-[15px]"><a href="#ux-brief" className="font-semibold underline underline-offset-2 hover:no-underline">Brief：</a>{m.briefError}</p>
        </div>
      ) : null}
      {m.phase === "error" && m.error ? (
        <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-[#DC2626] bg-[#FEF2F2] p-4 text-[#7F1D1D]">
          <p className="flex min-w-0 flex-1 basis-64 items-start gap-2 text-[15px]"><AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden /><span className="min-w-0 break-words"><strong>没有生成新稿。</strong>{m.error}</span></p>
          <button type="button" onClick={m.retry} className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg bg-[#DC2626] px-4 text-[15px] font-bold text-white transition-colors duration-150 hover:bg-[#B91C1C] ${FOCUS}`}><RotateCcw className="size-[18px]" aria-hidden /> 重试</button>
        </div>
      ) : null}
      {m.loading ? (
        <div role="status" className="rounded-xl border-2 border-[#99F6E4] bg-white p-4">
          <p className="flex items-center gap-2 text-[15px] font-semibold"><LoaderCircle className="size-[18px] motion-safe:animate-spin" aria-hidden /> {m.stages[m.stage]}，第 {m.stage + 1} 步，共 {m.stages.length} 步</p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#CCF1EA]" aria-hidden>
            <div className="ux-bar h-full rounded-full bg-[#0D9488] transition-[width] duration-300" style={{ width: `${((m.stage + 1) / m.stages.length) * 100}%` }} />
          </div>
        </div>
      ) : null}
      {m.notice && m.phase !== "error" && !m.loading ? (
        <p className={`flex items-start gap-2 rounded-xl border-2 px-4 py-3 text-[15px] ${m.notice.tone === "success" ? "border-[#0D9488] bg-[#E1F5F0]" : m.notice.tone === "error" ? "border-[#DC2626] bg-[#FEF2F2] text-[#7F1D1D]" : "border-[#99F6E4] bg-white"}`}>
          {m.notice.tone === "success" ? <Check className="mt-0.5 size-5 shrink-0" aria-hidden /> : null}
          <span className="min-w-0 break-words">{m.notice.text}</span>
        </p>
      ) : null}
    </div>
  )
}

function BriefForm({ m }: { m: Studio }) {
  const bad = Boolean(m.briefError)
  return (
    <div className="mt-4 space-y-5">
      <div>
        <label htmlFor="ux-brief" className="mb-1.5 block text-[15px] font-semibold">Brief</label>
        <textarea
          id="ux-brief"
          rows={7}
          value={m.settings.brief}
          onChange={(e) => m.setField("brief", e.target.value)}
          onBlur={m.touchBrief}
          aria-invalid={bad}
          aria-describedby="ux-brief-msg"
          className={`w-full resize-y rounded-lg border-2 bg-white p-3 text-[15px] leading-7 transition-colors duration-150 hover:border-[#0D9488] ${FOCUS} ${bad ? "border-[#DC2626]" : "border-[#99F6E4]"}`}
        />
        <div id="ux-brief-msg" className="mt-1.5 flex items-start justify-between gap-3 text-sm">
          {bad ? <p className="min-w-0 break-words font-semibold text-[#B91C1C]">{m.briefError}</p> : <p className="text-[#3F5B59]">写清产品、受众和上线日期，离开输入框时检查。</p>}
          <span className={`ux-num shrink-0 ${bad ? "text-[#B91C1C]" : "text-[#3F5B59]"}`}>{m.briefCount} / {BRIEF_MAX}</span>
        </div>
      </div>
      {CONTROL_KEYS.map((key) => (
        <fieldset key={key} className="min-w-0">
          <legend className="mb-1.5 text-[15px] font-semibold">{CONTROL_LABELS[key]}</legend>
          <div className="flex flex-wrap gap-2">
            {m.options[key].map((o) => (
              <label key={o.id} className="relative min-w-0 cursor-pointer">
                <input type="radio" name={`ux-${key}`} value={o.id} checked={m.settings[key] === o.id} onChange={() => m.setField(key, o.id)} className="peer sr-only" />
                <span className="flex min-h-11 items-center rounded-lg border-2 border-[#99F6E4] bg-white px-3.5 text-sm font-medium transition-colors duration-150 hover:bg-[#E1F5F0] active:bg-[#CCF1EA] peer-checked:border-[#134E4A] peer-checked:bg-[#134E4A] peer-checked:text-white peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#134E4A]">
                  {o.label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg bg-[#E1F5F0] px-3 text-sm">
        <input type="checkbox" checked={m.failNext} onChange={(e) => m.setFailNext(e.target.checked)} className={`size-5 accent-[#0D9488] ${FOCUS}`} />
        <span>下次 Generate 模拟失败，查看错误与重试。</span>
      </label>
    </div>
  )
}

function Preview({ m }: { m: Studio }) {
  const r = m.rendered
  const k = LOOKS[r.style.id] ?? LOOKS.minimal
  if (m.loading) {
    return (
      <div className="grid min-h-[24rem] content-start gap-3 rounded-xl border-2 border-[#99F6E4] p-6" aria-label="正在生成预览">
        <div className="ux-skel h-5 w-1/4 rounded" />
        <div className="ux-skel h-10 w-5/6 rounded" />
        <div className="ux-skel h-10 w-2/3 rounded" />
        <div className="ux-skel mt-2 h-4 w-full rounded" />
        <div className="ux-skel h-4 w-11/12 rounded" />
        <div className="ux-skel mt-4 h-11 w-48 rounded-lg" />
      </div>
    )
  }
  return (
    <article key={`${m.variant}-${m.run}-${r.style.id}`} className="ux-pop min-h-[24rem] rounded-xl border-2 p-6 sm:p-9" style={{ background: k.bg, color: k.fg, borderColor: k.rule }}>
      <p className="text-sm font-bold" style={{ color: k.sub }}>{r.kicker}</p>
      <h3 className={`mt-2 max-w-[16em] break-words text-[1.9rem] font-bold leading-[1.28] sm:text-[2.5rem] ${k.serif ? "ux-serif" : ""}`}>{r.headline}</h3>
      <p className="mt-4 max-w-[34em] break-words text-base leading-7" style={{ color: k.sub }}>{r.body}</p>
      <ul className="mt-5 grid gap-2.5 sm:grid-cols-3">
        {r.proof.map((p, i) => {
          const Icon = ICONS[i] ?? Wheat
          return (
            <li key={p} className="flex min-w-0 items-start gap-2 text-sm font-medium">
              <Icon className="mt-0.5 size-[18px] shrink-0" aria-hidden />
              <span className="min-w-0 break-words">{p}</span>
            </li>
          )
        })}
      </ul>
      <p className="mt-6 inline-flex max-w-full items-center gap-2 rounded-lg px-5 py-3 text-[15px] font-bold" style={{ background: k.chip, color: k.chipFg }}>
        <Soup className="size-[18px] shrink-0" aria-hidden />
        <span className="min-w-0 break-words">{r.cta}</span>
      </p>
      <p className="mt-4 break-words text-sm" style={{ color: k.sub }}>
        {r.channel.label}，{r.channel.detail}。受众：{r.audience.label}。第 {m.run} 稿{m.stale ? "，设置已改动，点击 Generate 更新" : ""}。
      </p>
    </article>
  )
}

function Forecast({ m }: { m: Studio }) {
  const metrics = [
    { key: "reach" as const, name: "Reach", fmt: formatReach },
    { key: "ctr" as const, name: "CTR", fmt: (n: number) => formatPercent(n) },
    { key: "conversion" as const, name: "Conversion", fmt: (n: number) => formatPercent(n) },
  ]
  return (
    <div className="mt-4 space-y-8">
      <div className="grid gap-4 md:grid-cols-3">
        {metrics.map((mt) => {
          const max = Math.max(...VARIANT_IDS.map((id) => m.forecasts[id][mt.key]))
          const f = m.forecast
          const range = mt.key === "reach" ? f.reachRange : mt.key === "ctr" ? f.ctrRange : f.conversionRange
          return (
            <div key={mt.key} className="min-w-0 rounded-xl bg-[#E1F5F0] p-4">
              <p className="text-sm font-semibold">{mt.name}，方向 {m.variant}</p>
              <p className="ux-num mt-1 text-[2rem] font-bold leading-tight">{mt.fmt(f[mt.key])}</p>
              <p className="ux-num text-sm text-[#3F5B59]">模拟区间 {mt.fmt(range[0])} 至 {mt.fmt(range[1])}，相对 A {m.variant === "A" ? "基准" : formatDelta(f[mt.key], m.forecasts.A[mt.key])}</p>
              <ul className="mt-3 space-y-1.5">
                {VARIANT_IDS.map((id) => (
                  <li key={id} className="grid grid-cols-[1.25rem_minmax(0,1fr)_4.25rem] items-center gap-2 text-sm">
                    <span className={`font-bold ${id === m.variant ? "" : "text-[#3F5B59]"}`}>{id}</span>
                    <span className="h-3 overflow-hidden rounded-sm bg-white">
                      <span className="ux-bar block h-full rounded-sm transition-[width] duration-300" style={{ width: `${(m.forecasts[id][mt.key] / max) * 100}%`, background: id === m.variant ? SERIES[id] : "#8FB5B0" }} />
                    </span>
                    <span className="ux-num text-right font-semibold">{mt.fmt(m.forecasts[id][mt.key])}</span>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Line m={m} />
        <div className="min-w-0 overflow-x-auto">
          <table className="w-full min-w-[20rem] border-collapse text-sm">
            <caption className="mb-2 text-left text-[15px] font-semibold">数据表：三个方向的模拟预测</caption>
            <thead>
              <tr className="border-b-2 border-[#134E4A] text-left">
                <th scope="col" className="py-2 pr-2">方向</th>
                <th scope="col" className="py-2 text-right">Reach</th>
                <th scope="col" className="py-2 text-right">CTR</th>
                <th scope="col" className="py-2 text-right">Conversion</th>
              </tr>
            </thead>
            <tbody>
              {VARIANT_IDS.map((id) => {
                const f = m.forecasts[id]
                return (
                  <tr key={id} className={`border-b border-[#99F6E4] ${id === m.variant ? "bg-[#E1F5F0] font-semibold" : ""}`}>
                    <th scope="row" className="py-2.5 pr-2 text-left font-semibold">{id}，{spec.variants.find((v) => v.id === id)?.name}</th>
                    <td className="ux-num py-2.5 text-right">{formatReach(f.reach)}</td>
                    <td className="ux-num py-2.5 text-right">{formatPercent(f.ctr)}</td>
                    <td className="ux-num py-2.5 text-right">{formatPercent(f.conversion)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function Line({ m }: { m: Studio }) {
  const W = 520
  const H = 250
  const L = 46
  const R = 14
  const T = 16
  const B = 32
  const top = Math.ceil(Math.max(...VARIANT_IDS.map((id) => m.forecasts[id].curve[7] * 1.09)) / 50000) * 50000
  const x = (i: number) => L + (i / 7) * (W - L - R)
  const y = (v: number) => T + (1 - v / top) * (H - T - B)
  const sel = m.forecasts[m.variant].curve
  const upper = sel.map((v, i) => `${x(i).toFixed(1)},${y(v * 1.09).toFixed(1)}`)
  const lower = sel.map((v, i) => `${x(i).toFixed(1)},${y(v * 0.91).toFixed(1)}`).reverse()
  return (
    <figure className="min-w-0">
      <figcaption className="mb-1 text-[15px] font-semibold">8 天累计 Reach，实线为当前方向，阴影为模拟区间</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`累计 Reach 折线图，方向 ${m.variant} 第 8 天约 ${formatReach(sel[7])}，数据见右侧或下方表格`} className="h-auto w-full">
        {[0, 0.25, 0.5, 0.75, 1].map((p) => (
          <g key={p}>
            <line x1={L} x2={W - R} y1={y(p * top)} y2={y(p * top)} stroke="#CCF1EA" strokeWidth="1.5" />
            <text x={L - 8} y={y(p * top) + 4} textAnchor="end" fontSize="12" fill="#3F5B59">{p === 0 ? "0" : `${(p * top) / 10000} 万`}</text>
          </g>
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <text key={i} x={x(i)} y={H - 10} textAnchor="middle" fontSize="12" fill="#3F5B59">第 {i + 1} 天</text>
        ))}
        <polygon points={[...upper, ...lower].join(" ")} fill={SERIES[m.variant]} fillOpacity="0.15" />
        {VARIANT_IDS.filter((id) => id !== m.variant).map((id) => (
          <g key={id}>
            <polyline points={m.forecasts[id].curve.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")} fill="none" stroke={SERIES[id]} strokeWidth="2" strokeDasharray="6 5" strokeLinecap="round" />
            <text x={x(7) - 6} y={y(m.forecasts[id].curve[7]) - 8} textAnchor="end" fontSize="12" fontWeight="700" fill={SERIES[id]}>{id} {formatReach(m.forecasts[id].curve[7])}</text>
          </g>
        ))}
        <polyline points={sel.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")} fill="none" stroke={SERIES[m.variant]} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x={x(7) - 6} y={y(sel[7] * 1.09) - 8} textAnchor="end" fontSize="13" fontWeight="700" fill={SERIES[m.variant]}>{m.variant} {formatReach(sel[7])}</text>
      </svg>
    </figure>
  )
}
