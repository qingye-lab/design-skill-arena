"use client"

import { useState } from "react"
import { IBM_Plex_Sans } from "next/font/google"
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Check,
  Download,
  LayoutDashboard,
  LineChart,
  LoaderCircle,
  RotateCcw,
  Save,
  ScrollText,
  SlidersHorizontal,
} from "lucide-react"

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
 * impeccable, Operate mode: the visitor completes a task, so the page is a working product of
 * its category (rail, toolbar, panels, tabs, a sortable table, a real chart) and the world only
 * lends type, palette, density and one signature move.
 * World: an outdoor shell jacket. Palette: spruce rail #0F3D3E, cool ground #F2F5F4, panel white,
 * hairline #D5DEDC, ink #14211F, muted #4A5F5C, action ember #C84B1F, selection teal #0F766E.
 * Type: one family (IBM Plex Sans + system CJK), fixed scale 12/13/14/16/18/22, tabular numerals.
 * Signature move: contour lines (topographic map) under the creative, re-drawn per direction.
 * Elevation is a hairline border only. Loading is skeletons, not a centred spinner.
 */

const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", variable: "--if-sans" })
const CJK = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC",system-ui,sans-serif'
const SERIF = '"Songti SC","Noto Serif CJK SC","Source Han Serif SC",serif'

const spec: StudioSpec = {
  showcaseId: "impeccable-full-flow",
  product: "极昼 三层防水冲锋衣",
  tagline: "398 克，三层全压胶，下雨天照常出发",
  launch: "9 月 12 日发售",
  brief:
    "「极昼」是一件 398 克的三层全压胶冲锋衣：20K 防水、20K 透气，主体面料为再生尼龙，可收纳进自带胸袋。9 月 12 日发售，定价 2,380 元。秋季徒步季前，让周末徒步和城市通勤两类人群记住「轻到可以一直带着」。",
  audiences: [
    { id: "hiker", label: "周末徒步者", hint: "每月出行 2 次以上", size: 280000, lift: { ctr: 1.14, conversion: 1.16 } },
    { id: "commuter", label: "城市通勤雨天族", hint: "人群大，客单价低", size: 520000, lift: { ctr: 0.98, conversion: 0.9 } },
    { id: "climber", label: "户外进阶玩家", hint: "看参数，信测评", size: 120000, lift: { ctr: 1.2, conversion: 1.32 } },
  ],
  variants: [
    {
      id: "A",
      name: "轻到忘了它",
      strategy: "产品卖点：重量与防水参数",
      kicker: "极昼，9 月 12 日发售",
      headline: "398 克，下雨也不用多带一件。",
      body: "三层全压胶，20K 防水，20K 透气。折起来是一个胸袋，穿上是给{audience}的一层可靠。",
      cta: "9 月 12 日发售，2,380 元",
      proof: ["三层全压胶，缝线无需额外封胶", "398 克（M 码），收纳进胸袋", "主体面料为再生尼龙"],
      lift: {},
    },
    {
      id: "B",
      name: "雨天也出发",
      strategy: "场景行动：把天气预报变成出发的理由",
      kicker: "首发清单与雨天路线",
      headline: "预报有雨，周末照常出发。",
      body: "把「看天气再说」换成「穿上就走」。极昼在{channel}上线首发清单，附 6 条低山雨天路线。",
      cta: "查看雨天路线与首发清单",
      proof: ["6 条低山雨天路线", "首发清单含配套防水背包罩", "购买即送路线电子手册"],
      lift: { reach: 1.2, ctr: 1.13, conversion: 0.88 },
    },
    {
      id: "C",
      name: "参数摊开看",
      strategy: "进阶人群：公开测试方法，支持对比",
      kicker: "完整测试报告",
      headline: "三层、全压胶、398 克，参数都摊开给你看。",
      body: "防水 20K，透气 20K，防水拉链。每个数字都有测试方法，欢迎对比之后再下单。",
      cta: "查看完整测试报告",
      proof: ["20K / 20K 测试方法公开", "腋下大开口拉链，通风快", "帽檐钢丝可更换，三种造型"],
      lift: { reach: 0.82, ctr: 0.94, conversion: 1.34 },
    },
  ],
  recent: ["Brief 已导入：极昼秋季发售", "受众洞察完成：3 个人群包", "渠道排期草稿：小红书与邮件"],
}

const WORLD: Record<string, { bg: string; fg: string; sub: string; line: string; chip: string; chipFg: string; serif?: boolean }> = {
  minimal: { bg: "#FFFFFF", fg: "#14211F", sub: "#4A5F5C", line: "#0F766E", chip: "#14211F", chipFg: "#FFFFFF" },
  editorial: { bg: "#EAF0EE", fg: "#14211F", sub: "#35514D", line: "#0F3D3E", chip: "#0F3D3E", chipFg: "#FFFFFF", serif: true },
  pop: { bg: "#C84B1F", fg: "#FFFFFF", sub: "#FFE9DF", line: "#FFFFFF", chip: "#14211F", chipFg: "#FFFFFF" },
  soft: { bg: "linear-gradient(160deg,#DDEEEA 0%,#F2F5F4 70%)", fg: "#14211F", sub: "#35514D", line: "#0F766E", chip: "#0F766E", chipFg: "#FFFFFF" },
}

function contours(phase: number) {
  const out: string[] = []
  for (let k = 1; k <= 9; k++) {
    const pts: string[] = []
    for (let i = 0; i <= 48; i++) {
      const a = (i / 48) * Math.PI * 2
      const wob = 1 + 0.14 * Math.sin(a * 3 + phase + k * 0.35) + 0.07 * Math.sin(a * 5 - phase * 1.3 + k * 0.2)
      const r = k * 22 * wob
      pts.push(`${(Math.cos(a) * r * 1.5).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`)
    }
    out.push(`M${pts.join("L")}Z`)
  }
  return out
}

const PHASE: Record<VariantId, number> = { A: 0.4, B: 2.1, C: 4.0 }
const F = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
type SortKey = "reach" | "ctr" | "conversion"

export default function ImpeccableFullFlow() {
  const m = useStudio(spec)
  return (
    <div
      className={`${sans.variable} if-root min-h-screen bg-[#F2F5F4] text-[#14211F] lg:grid lg:grid-cols-[13.5rem_minmax(0,1fr)]`}
      style={{ fontFamily: `var(--if-sans), ${CJK}` }}
    >
      <style>{`
        .if-root ::selection { background: #0F766E; color: #fff; }
        .if-root textarea, .if-root input[type="text"] { caret-color: #C84B1F; }
        .if-root { scrollbar-color: #9DB3AF transparent; scrollbar-width: thin; }
        .if-num { font-variant-numeric: tabular-nums; }
        .if-serif { font-family: ${SERIF}; }
        .if-skel { background: linear-gradient(90deg, #E2EAE8 0%, #F2F5F4 50%, #E2EAE8 100%); background-size: 200% 100%; animation: if-shimmer 1.3s linear infinite; }
        .if-line { transition: opacity 180ms ease-out; }
        @keyframes if-shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
        @media (prefers-reduced-motion: reduce) { .if-skel { animation: none; } .if-line, .if-bar { transition: none !important; } }
      `}</style>

      <Rail m={m} />

      <div className="min-w-0">
        <Toolbar m={m} />
        <div className="grid gap-5 p-4 sm:p-6 xl:grid-cols-[22.5rem_minmax(0,1fr)]">
          <BriefPanel m={m} />
          <div className="min-w-0 space-y-5">
            <Canvas m={m} />
            <Forecast m={m} />
            <Activity m={m} />
          </div>
        </div>
      </div>
    </div>
  )
}

function Rail({ m }: { m: Studio }) {
  const links = [
    { href: "#if-brief", label: "Brief 与设置", Icon: SlidersHorizontal },
    { href: "#if-canvas", label: "创意方向", Icon: LayoutDashboard },
    { href: "#if-forecast", label: "预测对比", Icon: LineChart },
    { href: "#if-activity", label: "最近活动", Icon: ScrollText },
  ]
  return (
    <aside className="bg-[#0F3D3E] text-[#E6F0EE] lg:sticky lg:top-0 lg:h-screen">
      <div className="flex items-center justify-between gap-4 px-4 py-3 lg:block lg:px-5 lg:py-5">
        <p className="text-lg font-semibold leading-tight">
          Muse
          <span className="block text-[13px] font-normal text-[#B9D2CD]">AI Campaign Studio</span>
        </p>
        <p className="text-right text-xs text-[#B9D2CD] lg:mt-6 lg:text-left">
          <span className="block text-[#E6F0EE]">{m.modelName}</span>
          <span className="block break-words">{m.chain}</span>
        </p>
      </div>
      <nav aria-label="工作区" className="flex gap-1 overflow-x-auto px-2 pb-2 lg:mt-4 lg:block lg:space-y-0.5 lg:overflow-visible lg:px-3 lg:pb-0">
        {links.map(({ href, label, Icon }) => (
          <a
            key={href}
            href={href}
            className="flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-sm text-[#D4E5E1] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
          >
            <Icon className="size-4 shrink-0" strokeWidth={1.75} aria-hidden />
            {label}
          </a>
        ))}
      </nav>
    </aside>
  )
}

function Toolbar({ m }: { m: Studio }) {
  const exported = m.log.some((e) => e.kind === "export")
  const steps = [
    { label: "Brief", done: !m.briefIssue },
    { label: "Generate", done: m.run > 0 && !m.stale },
    { label: "Save", done: m.saveStatus === "saved" },
    { label: "Export", done: exported },
  ]
  const current = steps.findIndex((s) => !s.done)
  const failed = m.phase === "error"
  const btn = `inline-flex h-9 items-center gap-1.5 rounded-md px-3.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${F}`
  return (
    <div className="sticky top-0 z-10 border-b border-[#D5DEDC] bg-[#F2F5F4]/95 px-4 py-3 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <h1 className="break-words text-[22px] font-semibold leading-tight">{spec.product}</h1>
          <p className="mt-0.5 break-words text-[13px] text-[#4A5F5C]">新品发布 / {spec.launch} / {spec.tagline}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={m.generate} disabled={m.loading} className={`${btn} bg-[#C84B1F] text-white hover:bg-[#B04119] active:bg-[#9A3914]`}>
            {m.loading ? <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden /> : failed ? <RotateCcw className="size-4" aria-hidden /> : null}
            {m.loading ? "生成中" : failed ? "重试" : "Generate"}
          </button>
          <button type="button" onClick={m.save} disabled={m.loading} className={`${btn} border border-[#9DB3AF] bg-white hover:bg-[#E8EFED] active:bg-[#DCE6E3]`}>
            <Save className="size-4" strokeWidth={1.75} aria-hidden /> Save
          </button>
          <button type="button" onClick={() => m.exportPack("md")} disabled={m.loading} className={`${btn} border border-[#9DB3AF] bg-white hover:bg-[#E8EFED] active:bg-[#DCE6E3]`}>
            <Download className="size-4" strokeWidth={1.75} aria-hidden /> Export
          </button>
        </div>
      </div>
      <ol aria-label="工作流进度" className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[13px]">
        {steps.map((s, i) => (
          <li key={s.label} aria-current={i === current ? "step" : undefined} className={`flex items-center gap-1.5 ${s.done ? "text-[#0F766E]" : i === current ? "font-semibold text-[#14211F]" : "text-[#4A5F5C]"}`}>
            <span className={`grid size-[18px] place-items-center rounded-full border text-[11px] ${s.done ? "border-[#0F766E] bg-[#0F766E] text-white" : i === current ? "border-[#14211F]" : "border-[#9DB3AF]"}`} aria-hidden>
              {s.done ? <Check className="size-3" strokeWidth={3} /> : i + 1}
            </span>
            {s.label}
            <span className="sr-only">{s.done ? "，已完成" : i === current ? "，当前步骤" : "，待办"}</span>
          </li>
        ))}
        <li className="text-[#4A5F5C]" aria-live="polite">{m.loading ? `${m.stages[m.stage]}，第 ${m.stage + 1}/${m.stages.length} 步` : m.statusText}</li>
      </ol>
    </div>
  )
}

function Panel({ id, title, aside, children }: { id: string; title: string; aside?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28 min-w-0 rounded-xl border border-[#D5DEDC] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E3EAE8] px-4 py-3">
        <h2 id={`${id}-h`} className="text-base font-semibold">{title}</h2>
        {aside}
      </div>
      <div className="p-4">{children}</div>
    </section>
  )
}

function BriefPanel({ m }: { m: Studio }) {
  const bad = Boolean(m.briefError)
  return (
    <Panel id="if-brief" title="Brief 与设置">
      <div className="space-y-4">
        <div>
          <label htmlFor="if-brief-in" className="mb-1 block text-sm font-medium">Brief</label>
          <textarea
            id="if-brief-in"
            rows={8}
            value={m.settings.brief}
            onChange={(e) => m.setField("brief", e.target.value)}
            onBlur={m.touchBrief}
            aria-invalid={bad}
            aria-describedby="if-brief-help"
            className={`w-full resize-y rounded-md border bg-white p-2.5 text-sm leading-6 hover:border-[#6E8782] ${F} ${bad ? "border-[#B42318]" : "border-[#9DB3AF]"}`}
          />
          <div id="if-brief-help" className="mt-1 flex items-start justify-between gap-3 text-[13px]">
            {bad ? (
              <p role="alert" className="flex min-w-0 items-start gap-1 text-[#B42318]"><AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden /><span className="break-words">{m.briefError}</span></p>
            ) : (
              <p className="text-[#4A5F5C]">产品、受众、上线日期。</p>
            )}
            <span className={`if-num shrink-0 ${bad ? "text-[#B42318]" : "text-[#4A5F5C]"}`}>{m.briefCount} / {BRIEF_MAX}</span>
          </div>
        </div>
        {CONTROL_KEYS.map((key) => {
          const cur = m.options[key].find((o) => o.id === m.settings[key])
          return (
            <div key={key}>
              <label htmlFor={`if-${key}`} className="mb-1 block text-sm font-medium">{CONTROL_LABELS[key]}</label>
              <select
                id={`if-${key}`}
                value={m.settings[key]}
                onChange={(e) => m.setField(key, e.target.value)}
                className={`h-9 w-full rounded-md border border-[#9DB3AF] bg-white px-2 text-sm hover:border-[#6E8782] ${F}`}
              >
                {m.options[key].map((o) => (
                  <option key={o.id} value={o.id}>{o.label}</option>
                ))}
              </select>
              {cur?.hint ? <p className="mt-1 text-[13px] text-[#4A5F5C]">{cur.hint}</p> : null}
            </div>
          )
        })}
        <label className="flex items-start gap-2 border-t border-[#E3EAE8] pt-3 text-[13px] text-[#4A5F5C]">
          <input type="checkbox" checked={m.failNext} onChange={(e) => m.setFailNext(e.target.checked)} className={`mt-0.5 size-4 accent-[#0F766E] ${F}`} />
          <span>下次 Generate 模拟失败，用于查看错误与重试，输入会保留。</span>
        </label>
      </div>
    </Panel>
  )
}

function Canvas({ m }: { m: Studio }) {
  const w = WORLD[m.rendered.style.id] ?? WORLD.minimal
  const r = m.rendered
  return (
    <Panel
      id="if-canvas"
      title="创意方向"
      aside={
        m.saveStatus === "saved" ? (
          <span className="flex items-center gap-1 text-[13px] text-[#067647]"><Check className="size-3.5" aria-hidden /> 已保存</span>
        ) : (
          <span className="text-[13px] text-[#4A5F5C]">{m.saveStatus === "dirty" ? "有未保存的修改" : "尚未保存"}</span>
        )
      }
    >
      <div role="tablist" aria-label="创意方向" data-roving className="flex flex-wrap gap-1 border-b border-[#D5DEDC]">
        {VARIANT_IDS.map((id) => {
          const v = spec.variants.find((x) => x.id === id)!
          const on = m.variant === id
          return (
            <button
              key={id}
              role="tab"
              id={`if-tab-${id}`}
              aria-selected={on}
              aria-controls="if-panel"
              tabIndex={on ? 0 : -1}
              data-roving-item={id}
              onClick={() => m.setVariant(id)}
              onKeyDown={(e) => rovingKeys(e, VARIANT_IDS, m.variant, m.setVariant)}
              className={`-mb-px flex h-10 items-center gap-2 border-b-2 px-3 text-sm transition-colors ${F} focus-visible:outline-offset-[-2px] ${on ? "border-[#C84B1F] font-semibold" : "border-transparent text-[#4A5F5C] hover:bg-[#EEF3F1] hover:text-[#14211F]"}`}
            >
              <span className="if-num grid size-5 place-items-center rounded bg-[#0F3D3E] text-xs font-semibold text-white" aria-hidden>{id}</span>
              {v.name}
            </button>
          )
        })}
      </div>

      <div id="if-panel" role="tabpanel" aria-labelledby={`if-tab-${m.variant}`} aria-busy={m.loading} className="mt-4">
        {m.phase === "error" && m.error ? (
          <div role="alert" className="mb-3 flex flex-wrap items-start justify-between gap-3 rounded-md border border-[#F1B8B2] bg-[#FEF3F2] p-3 text-sm text-[#7A271A]">
            <p className="flex min-w-0 flex-1 basis-60 items-start gap-2"><AlertCircle className="mt-0.5 size-4 shrink-0 text-[#B42318]" aria-hidden /><span className="min-w-0 break-words"><strong className="font-semibold">没有生成新稿。</strong>{m.error}当前显示第 {m.run} 稿。</span></p>
            <button type="button" onClick={m.retry} className={`inline-flex h-8 items-center gap-1.5 rounded-md border border-[#B42318] bg-white px-3 text-sm font-medium text-[#B42318] hover:bg-[#FEF3F2] ${F}`}><RotateCcw className="size-3.5" aria-hidden /> 重试</button>
          </div>
        ) : null}
        {m.notice && m.phase !== "error" ? (
          <p aria-live="polite" className={`mb-3 flex items-start gap-1.5 text-[13px] ${m.notice.tone === "error" ? "text-[#B42318]" : "text-[#0F766E]"}`}>
            {m.notice.tone === "success" ? <Check className="mt-0.5 size-3.5 shrink-0" aria-hidden /> : m.notice.tone === "error" ? <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden /> : null}
            <span className="min-w-0 break-words">{m.notice.text}</span>
          </p>
        ) : null}

        {m.loading ? (
          <div className="grid min-h-[22rem] gap-3 rounded-lg border border-[#D5DEDC] p-6" role="status" aria-label="正在生成">
            <div className="if-skel h-4 w-1/4 rounded" />
            <div className="if-skel h-9 w-4/5 rounded" />
            <div className="if-skel h-9 w-3/5 rounded" />
            <div className="if-skel mt-2 h-4 w-11/12 rounded" />
            <div className="if-skel h-4 w-10/12 rounded" />
            <div className="if-skel mt-3 h-10 w-52 rounded" />
          </div>
        ) : (
          <article className="relative min-h-[22rem] overflow-hidden rounded-lg border border-[#D5DEDC]" style={{ background: w.bg, color: w.fg }}>
            <svg aria-hidden viewBox="-260 -130 520 260" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 size-full opacity-[0.22]">
              <g fill="none" stroke={w.line} strokeWidth="1">
                {contours(PHASE[m.variant]).map((d, i) => (
                  <path key={i} d={d} />
                ))}
              </g>
            </svg>
            <div className="relative p-6 sm:p-9">
              <h3 className={`max-w-[18em] break-words text-[1.9rem] font-semibold leading-[1.25] sm:text-[2.4rem] ${w.serif ? "if-serif" : ""}`}>{r.headline}</h3>
              <p className="mt-4 max-w-[34em] break-words text-base leading-7" style={{ color: w.sub }}>{r.body}</p>
              <ul className="mt-5 grid gap-1.5 text-sm sm:grid-cols-3 sm:gap-3">
                {r.proof.map((p) => (
                  <li key={p} className="min-w-0 break-words border-t pt-2" style={{ borderColor: w.line }}>{p}</li>
                ))}
              </ul>
              <p className="mt-6 inline-block max-w-full break-words rounded-md px-4 py-2.5 text-sm font-semibold" style={{ background: w.chip, color: w.chipFg }}>{r.cta}</p>
              <p className="mt-5 break-words text-[13px]" style={{ color: w.sub }}>
                {r.kicker}。{r.channel.label}，{r.channel.detail}。受众：{r.audience.label}。第 {m.run} 稿。
              </p>
            </div>
          </article>
        )}
        {m.stale && !m.loading ? <p className="mt-2 text-[13px] text-[#8A5A00]">Brief 或设置已改动，点击 Generate 更新预览。</p> : null}
      </div>
    </Panel>
  )
}

function Forecast({ m }: { m: Studio }) {
  const [sort, setSort] = useState<{ key: SortKey | null; dir: 1 | -1 }>({ key: null, dir: -1 })
  const ids = [...VARIANT_IDS]
  if (sort.key) {
    const k = sort.key
    ids.sort((a, b) => (m.forecasts[a][k] - m.forecasts[b][k]) * sort.dir)
  }
  const toggle = (key: SortKey) => setSort((s) => (s.key === key ? { key, dir: s.dir === -1 ? 1 : -1 } : { key, dir: -1 }))
  const cols: { key: SortKey; label: string; fmt: (n: number) => string }[] = [
    { key: "reach", label: "Reach", fmt: formatReach },
    { key: "ctr", label: "CTR", fmt: (n) => formatPercent(n) },
    { key: "conversion", label: "Conversion", fmt: (n) => formatPercent(n) },
  ]
  return (
    <Panel id="if-forecast" title="预测对比" aside={<span className="rounded bg-[#FDF3D8] px-2 py-0.5 text-xs font-medium text-[#6B4A00]">模拟数据</span>}>
      <div className="grid gap-6 2xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="min-w-0 overflow-x-auto">
          <table className="w-full min-w-[19rem] border-collapse text-sm">
            <caption className="sr-only">三个创意方向的模拟预测，可按列排序，选择一行切换方向</caption>
            <thead>
              <tr className="border-b border-[#D5DEDC] text-left text-[13px] text-[#4A5F5C]">
                <th scope="col" className="py-2 pr-2 font-medium">方向</th>
                {cols.map((c) => (
                  <th key={c.key} scope="col" className="px-1 py-1 text-right font-medium" aria-sort={sort.key === c.key ? (sort.dir === 1 ? "ascending" : "descending") : "none"}>
                    <button type="button" onClick={() => toggle(c.key)} className={`ml-auto inline-flex h-8 items-center gap-1 rounded px-1.5 hover:bg-[#EEF3F1] hover:text-[#14211F] ${F}`}>
                      {c.label}
                      {sort.key === c.key ? (sort.dir === 1 ? <ArrowUp className="size-3.5" aria-hidden /> : <ArrowDown className="size-3.5" aria-hidden />) : <ArrowUpDown className="size-3.5 opacity-50" aria-hidden />}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ids.map((id) => {
                const f = m.forecasts[id]
                const on = id === m.variant
                const v = spec.variants.find((x) => x.id === id)!
                return (
                  <tr key={id} onClick={() => m.setVariant(id)} className={`cursor-pointer border-b border-[#E3EAE8] transition-colors ${on ? "bg-[#E4F1EE]" : "hover:bg-[#F2F5F4]"}`}>
                    <th scope="row" className="py-2 pr-2 text-left font-normal">
                      <label className="relative flex min-h-9 cursor-pointer items-center gap-2">
                        <input type="radio" name="if-variant" checked={on} onChange={() => m.setVariant(id)} className="peer sr-only" aria-label={`方向 ${id}，${v.name}`} />
                        <span className={`if-num grid size-5 shrink-0 place-items-center rounded text-xs font-semibold peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#0F766E] ${on ? "bg-[#0F3D3E] text-white" : "bg-[#DCE6E3]"}`} aria-hidden>{id}</span>
                        <span className={`min-w-0 break-words ${on ? "font-semibold" : ""}`}>{v.name}</span>
                      </label>
                    </th>
                    {cols.map((c) => (
                      <td key={c.key} className="if-num px-2 py-2 text-right align-top">
                        <span className={on ? "font-semibold" : ""}>{c.fmt(f[c.key])}</span>
                        <span className="block text-xs text-[#4A5F5C]">{id === "A" ? "基准" : formatDelta(f[c.key], m.forecasts.A[c.key])}</span>
                      </td>
                    ))}
                  </tr>
                )
              })}
            </tbody>
          </table>
          <p className="mt-2 text-[13px] text-[#4A5F5C]">本方向 Reach 模拟区间 {formatReach(m.forecast.reachRange[0])} 至 {formatReach(m.forecast.reachRange[1])}。涨跌幅相对方向 A。</p>
        </div>
        <ReachChart m={m} />
      </div>
    </Panel>
  )
}

function ReachChart({ m }: { m: Studio }) {
  const W = 480
  const H = 230
  const L = 44
  const R = 12
  const T = 14
  const B = 30
  const max = Math.max(...VARIANT_IDS.map((id) => m.forecasts[id].curve[7]))
  const top = Math.ceil(max / 50000) * 50000
  const x = (i: number) => L + (i / 7) * (W - L - R)
  const y = (v: number) => T + (1 - v / top) * (H - T - B)
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((p) => p * top)
  const color: Record<VariantId, string> = { A: "#0F766E", B: "#C84B1F", C: "#4B5FA8" }
  const summary = VARIANT_IDS.map((id) => `方向 ${id} 第 8 天累计 ${formatReach(m.forecasts[id].curve[7])}`).join("，")
  return (
    <figure className="min-w-0">
      <figcaption className="mb-1 text-sm font-medium">8 天累计 Reach，模拟</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`八天累计 Reach 折线图。${summary}`} className="h-auto w-full">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="#D5DEDC" strokeWidth="1" />
            <text x={L - 6} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#4A5F5C">{t === 0 ? "0" : `${t / 10000} 万`}</text>
          </g>
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <text key={i} x={x(i)} y={H - 10} textAnchor="middle" fontSize="11" fill="#4A5F5C">第 {i + 1} 天</text>
        ))}
        {VARIANT_IDS.map((id) => {
          const on = id === m.variant
          const pts = m.forecasts[id].curve.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")
          return (
            <g key={id} className="if-line" opacity={on ? 1 : 0.45}>
              <polyline points={pts} fill="none" stroke={color[id]} strokeWidth={on ? 3 : 1.75} strokeLinejoin="round" strokeLinecap="round" />
              <text x={x(7) - 4} y={y(m.forecasts[id].curve[7]) - 7} textAnchor="end" fontSize="12" fontWeight="600" fill={color[id]}>{id}</text>
            </g>
          )
        })}
      </svg>
    </figure>
  )
}

function Activity({ m }: { m: Studio }) {
  return (
    <Panel id="if-activity" title="最近活动">
      <ul className="divide-y divide-[#E3EAE8]">
        {m.log.map((e) => (
          <li key={e.id} className="flex items-start gap-3 py-2 text-sm">
            <span className={`mt-0.5 shrink-0 rounded px-1.5 py-0.5 text-xs font-medium ${e.kind === "error" || e.kind === "check" ? "bg-[#FEF3F2] text-[#B42318]" : e.kind === "seed" ? "bg-[#EEF3F1] text-[#4A5F5C]" : "bg-[#E4F1EE] text-[#0B5A54]"}`}>
              {e.kind === "generate" ? "生成" : e.kind === "save" ? "保存" : e.kind === "export" ? "导出" : e.kind === "error" ? "失败" : e.kind === "check" ? "校验" : e.kind === "restore" ? "恢复" : "示例"}
            </span>
            <span className="min-w-0 flex-1 break-words leading-6">{e.text}</span>
            <span className="if-num shrink-0 text-[13px] leading-6 text-[#4A5F5C]">{e.at}</span>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
