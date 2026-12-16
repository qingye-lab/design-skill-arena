"use client"

import { useState } from "react"
import { AlertCircle, Check, Download, LoaderCircle, RotateCcw, Save } from "lucide-react"

import {
  BRIEF_MAX,
  VARIANT_IDS,
  formatDelta,
  formatPercent,
  formatReach,
  rovingKeys,
  useStudio,
  type ControlKey,
  type ExportFormat,
  type Studio,
  type StudioSpec,
  type VariantId,
} from "./core"

/*
 * design-craft: one center, nothing by accident.
 * The center is a relationship, not a card: the direction on the poster and its numbers,
 * read against the other two on a common scale. So the poster leads, and directly under it
 * the three directions share columns and baselines (Reach / CTR / Conversion), bars start at
 * zero on one scale per metric. Everything else is a quiet reading column.
 * Colour roles: ink #16202E, glaze #F4F6F8, cobalt (action, selection) #1D3F8C, soft cobalt
 * #DCE4F3, hairline #C9D1DE, muted #55627A, seal red #B8321F (failure only).
 * Chinese: Songti for display, PingFang for text, 1.75 body leading, ~34 characters per line,
 * no tracking on Han characters, tabular numerals in every column.
 */

const spec: StudioSpec = {
  showcaseId: "design-craft",
  product: "「一盏」青花旅行盖碗",
  tagline: "一次泡一人份，随身带走的青花",
  launch: "5 月 20 日预售",
  brief:
    "「一盏」是一只能放进通勤包的青花盖碗：景德镇釉下青花，配硅胶防烫外套与防漏盖，容量 150ml，一次泡一人份。5 月 20 日开启预售，首批 2,000 只，预售价 268 元。希望让一个人喝茶这件事，看起来像一种从容的日常。",
  audiences: [
    { id: "tea", label: "新中式茶饮爱好者", hint: "愿为器物付费", size: 260000, lift: { ctr: 1.15, conversion: 1.18 } },
    { id: "office", label: "办公室泡茶族", hint: "通勤，自带杯", size: 410000, lift: { ctr: 1.05, conversion: 1.1 } },
    { id: "gift", label: "节日送礼人群", hint: "决策周期长", size: 150000, lift: { ctr: 0.92, conversion: 1.3 } },
  ],
  variants: [
    {
      id: "A",
      name: "出门也泡茶",
      strategy: "功能理性：随身、防漏、一人份",
      kicker: "新品预售",
      headline: "一盏茶，随身带走。",
      body: "景德镇釉下青花，配防烫外套和防漏盖，放进通勤包也不洒。为{audience}做的一人份泡法：150ml，三泡刚好。",
      cta: "预售价 268 元，限量 2,000 只",
      proof: ["防漏盖，包内倒置 30 分钟不渗", "硅胶外套耐温 120 摄氏度", "150ml，一人份三泡"],
      lift: {},
    },
    {
      id: "B",
      name: "青花是日常",
      strategy: "审美主张：传统青花进入当代生活",
      kicker: "青花，不止在博古架上",
      headline: "青花不必供着，用起来才好看。",
      body: "一笔一笔手绘的缠枝纹，被做成能放进包里的尺寸。{tone}的物件，不需要仪式感，也不输仪式感。",
      cta: "查看三款纹样",
      proof: ["三款手绘纹样：缠枝、云气、冰梅", "每只由彩绘师落款", "限量编号，附窑口证书"],
      lift: { reach: 1.18, ctr: 1.12, conversion: 0.9 },
    },
    {
      id: "C",
      name: "一个人的从容",
      strategy: "情感叙事：独处与片刻休息",
      kicker: "给下午三点的自己",
      headline: "给自己留十分钟，泡一盏。",
      body: "不需要茶席，也不需要等人。会议之间掀开盖子，热气升起来，下午就换了个节奏。",
      cta: "预约 5 月 20 日预售",
      proof: ["十分钟，一泡好茶", "开盖即闻香，盖碗原理不变", "自用或送人，附手写笺"],
      lift: { reach: 0.86, ctr: 0.95, conversion: 1.28 },
    },
  ],
  recent: ["Brief 已导入：「一盏」预售计划", "纹样与釉色参考已整理", "渠道排期草稿：小红书与邮件"],
}

const SERIF = '"Songti SC","Noto Serif CJK SC","Source Han Serif SC",serif'
const SANS = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC",system-ui,sans-serif'

const PETALS: Record<VariantId, number> = { A: 8, B: 12, C: 6 }

type Poster = { bg: string; fg: string; ring: string; sub: string; chip: string }
const POSTERS: Record<string, Poster> = {
  minimal: { bg: "#F4F6F8", fg: "#16202E", ring: "#1D3F8C", sub: "#55627A", chip: "#1D3F8C" },
  editorial: { bg: "#DCE4F3", fg: "#16202E", ring: "#1D3F8C", sub: "#33425E", chip: "#16202E" },
  pop: { bg: "#1D3F8C", fg: "#FFFFFF", ring: "#FFFFFF", sub: "#D5DEF2", chip: "#B8321F" },
  soft: { bg: "linear-gradient(135deg,#E8EEF8 0%,#F7F8FA 60%,#EAF0F7 100%)", fg: "#16202E", ring: "#4F6DB5", sub: "#4B5873", chip: "#1D3F8C" },
}

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3F8C]"

export default function DesignCraft() {
  const m = useStudio(spec)
  const [format, setFormat] = useState<ExportFormat>("md")
  const p = POSTERS[m.rendered.style.id] ?? POSTERS.minimal

  return (
    <div className="dc-root min-h-screen bg-[#F4F6F8] text-[#16202E]" style={{ fontFamily: SANS }}>
      <style>{`
        .dc-serif { font-family: ${SERIF}; }
        .dc-num { font-variant-numeric: tabular-nums; }
        .dc-fade { animation: dc-fade 200ms cubic-bezier(.22,1,.36,1) both; }
        @keyframes dc-fade { from { opacity: 0; transform: translateY(3px); } to { opacity: 1; transform: none; } }
        .dc-balance { text-wrap: balance; }
        .dc-pretty { text-wrap: pretty; }
        @media (prefers-reduced-motion: reduce) {
          .dc-fade { animation: none; }
          .dc-bar, .dc-prog { transition: none !important; }
        }
      `}</style>

      <header className="border-b border-[#C9D1DE] bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-3 sm:px-6 lg:px-10">
          <p className="min-w-0 text-[15px]">
            <span className="dc-serif text-lg font-bold">Muse</span>
            <span className="ml-2 text-[#55627A]">AI Campaign Studio</span>
          </p>
          <p className="min-w-0 text-sm text-[#55627A]">
            <span className="font-semibold text-[#16202E]">{m.modelName}</span>
            <span className="mx-2 text-[#C9D1DE]" aria-hidden>|</span>
            <span>技能组合 {m.chain}</span>
          </p>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1440px] gap-10 px-4 py-8 sm:px-6 lg:grid-cols-[20.5rem_minmax(0,1fr)] lg:gap-12 lg:px-10">
        <div className="order-2 min-w-0 space-y-7 lg:order-1">
          <BriefField m={m} />
          <Audience m={m} />
          <Grid m={m} control="channel" legend="投放渠道" />
          <Grid m={m} control="tone" legend="语气" />
          <Grid m={m} control="style" legend="视觉风格" />
          <label className="flex items-start gap-2.5 text-sm leading-6 text-[#55627A]">
            <input type="checkbox" checked={m.failNext} onChange={(e) => m.setFailNext(e.target.checked)} className={`mt-1 size-4 accent-[#1D3F8C] ${FOCUS}`} />
            <span>下次 Generate 模拟失败，用于查看错误与重试。</span>
          </label>
        </div>

        <div className="order-1 min-w-0 space-y-10 lg:order-2">
          <section aria-label="创意预览" className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] xl:gap-10">
            <PosterView m={m} p={p} />
            <div className="min-w-0 space-y-5">
              <Explain m={m} />
              <Actions m={m} format={format} setFormat={setFormat} />
              <Feedback m={m} />
            </div>
          </section>

          <Compare m={m} />

          <section aria-labelledby="dc-log" className="max-w-xl">
            <h2 id="dc-log" className="text-base font-bold">最近活动</h2>
            <ul className="mt-2 divide-y divide-[#C9D1DE] border-y border-[#C9D1DE]">
              {m.log.map((e) => (
                <li key={e.id} className="flex items-start justify-between gap-4 py-2.5 text-sm leading-6">
                  <span className={`min-w-0 break-words ${e.kind === "error" || e.kind === "check" ? "text-[#B8321F]" : ""}`}>{e.text}</span>
                  <span className="dc-num shrink-0 text-[#55627A]">{e.at}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  )
}

function PosterView({ m, p }: { m: Studio; p: Poster }) {
  const r = m.rendered
  const n = PETALS[m.variant]
  return (
    <div
      role="group"
      aria-label={`方向 ${m.variant} 的创意预览，第 ${m.run} 稿`}
      aria-busy={m.loading}
      className="relative min-w-0 overflow-hidden rounded-[4px] border border-[#C9D1DE]"
      style={{ background: p.bg, color: p.fg }}
    >
      <div key={`${m.variant}-${m.run}-${m.rendered.style.id}`} className={`dc-fade grid min-h-[30rem] gap-6 p-6 sm:p-10 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:items-center ${m.loading ? "opacity-55" : ""}`}>
        <div className="min-w-0">
          <p className="text-sm font-semibold" style={{ color: p.sub }}>{r.kicker}</p>
          <h1 className="dc-serif dc-balance mt-3 break-words text-[2.15rem] font-bold leading-[1.28] sm:text-[2.75rem]">{r.headline}</h1>
          <p className="dc-pretty mt-4 max-w-[34em] break-words text-[15px] leading-[1.8]" style={{ color: p.sub }}>{r.body}</p>
          <p className="mt-6 inline-block max-w-full break-words px-4 py-2.5 text-[15px] font-semibold text-white" style={{ background: p.chip }}>{r.cta}</p>
        </div>
        <svg viewBox="-100 -100 200 200" role="img" aria-label="青花盖碗俯视纹样" className="mx-auto aspect-square w-full max-w-[17rem] md:max-w-none">
          <g fill="none" stroke={p.ring} strokeLinecap="round">
            <circle r="92" strokeWidth="2.5" />
            <circle r="84" strokeWidth="0.8" />
            <circle r="30" strokeWidth="2" />
            <circle r="9" strokeWidth="2" fill={p.ring} fillOpacity="0.9" />
            {Array.from({ length: n }, (_, i) => (
              <ellipse key={i} cx="0" cy="-57" rx="12" ry="24" strokeWidth="1.6" transform={`rotate(${(360 / n) * i})`} />
            ))}
            {Array.from({ length: n }, (_, i) => (
              <circle key={`d${i}`} cx="0" cy="-86.5" r="1.4" fill={p.ring} stroke="none" transform={`rotate(${(360 / n) * i + 360 / n / 2})`} />
            ))}
          </g>
        </svg>
      </div>
      {m.loading ? (
        <div className="absolute inset-x-0 bottom-0 bg-white/85 px-6 py-3 text-sm text-[#16202E]" role="status">
          <p className="flex items-center gap-2 font-semibold">
            <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden /> {m.stages[m.stage]}，第 {m.stage + 1} 步，共 {m.stages.length} 步
          </p>
          <div className="mt-2 h-1 overflow-hidden bg-[#C9D1DE]">
            <div className="dc-prog h-full bg-[#1D3F8C] transition-[width] duration-500" style={{ width: `${((m.stage + 1) / m.stages.length) * 100}%` }} />
          </div>
        </div>
      ) : null}
    </div>
  )
}

function Explain({ m }: { m: Studio }) {
  const r = m.rendered
  return (
    <div className="space-y-3">
      <h2 className="dc-serif text-xl font-bold">方向 {r.variant.id}，{r.variant.name}</h2>
      <p className="dc-pretty text-[15px] leading-7 text-[#33425E]">{r.variant.strategy}。</p>
      <dl className="space-y-2.5 text-sm leading-6">
        <div>
          <dt className="font-semibold">{r.channel.label}版式</dt>
          <dd className="text-[#55627A]">{r.channel.detail}</dd>
        </div>
        <div>
          <dt className="font-semibold">{r.tone.label}的口吻</dt>
          <dd className="text-[#55627A]">「{r.tone.detail}」</dd>
        </div>
        <div>
          <dt className="font-semibold">给 {r.audience.label}</dt>
          <dd className="text-[#55627A]">{r.proof.join("；")}。</dd>
        </div>
      </dl>
    </div>
  )
}

function Actions({ m, format, setFormat }: { m: Studio; format: ExportFormat; setFormat: (f: ExportFormat) => void }) {
  const failed = m.phase === "error"
  const base = `inline-flex min-h-11 items-center justify-center gap-2 px-4 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${FOCUS}`
  return (
    <div className="space-y-3">
      <button type="button" onClick={m.generate} disabled={m.loading} className={`${base} w-full bg-[#1D3F8C] text-white hover:bg-[#16327A]`}>
        {m.loading ? <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden /> : failed ? <RotateCcw className="size-4" aria-hidden /> : null}
        {m.loading ? "生成中" : failed ? "重试" : "Generate"}
      </button>
      <div className="grid grid-cols-2 gap-3">
        <button type="button" onClick={m.save} disabled={m.loading} className={`${base} border border-[#1D3F8C] text-[#1D3F8C] hover:bg-[#DCE4F3]`}>
          <Save className="size-4" aria-hidden /> Save
        </button>
        <div className="flex min-w-0">
          <button type="button" onClick={() => m.exportPack(format)} disabled={m.loading} className={`${base} min-w-0 flex-1 border border-[#1D3F8C] text-[#1D3F8C] hover:bg-[#DCE4F3]`}>
            <Download className="size-4" aria-hidden /> Export
          </button>
          <select
            aria-label="导出格式"
            value={format}
            onChange={(e) => setFormat(e.target.value as ExportFormat)}
            className={`min-h-11 w-[4.5rem] border border-l-0 border-[#1D3F8C] bg-white px-1 text-sm text-[#1D3F8C] ${FOCUS}`}
          >
            <option value="md">.md</option>
            <option value="json">.json</option>
          </select>
        </div>
      </div>
    </div>
  )
}

function Feedback({ m }: { m: Studio }) {
  const save =
    m.saveStatus === "saved" ? "已保存到本机浏览器" : m.saveStatus === "dirty" ? "有未保存的修改" : "尚未保存"
  return (
    <div className="space-y-2 text-sm leading-6" aria-live="polite">
      {m.phase === "error" && m.error ? (
        <div role="alert" className="border-l-4 border-[#B8321F] bg-white py-2 pl-3 pr-2">
          <p className="flex items-start gap-1.5 font-semibold text-[#B8321F]"><AlertCircle className="mt-1 size-4 shrink-0" aria-hidden /> 没有生成新稿</p>
          <p className="mt-0.5 break-words text-[#33425E]">{m.error} 当前显示的仍是第 {m.run} 稿。</p>
        </div>
      ) : null}
      {m.notice && m.phase !== "error" ? (
        <p className={`flex items-start gap-1.5 break-words ${m.notice.tone === "error" ? "font-semibold text-[#B8321F]" : "text-[#33425E]"}`}>
          {m.notice.tone === "success" ? <Check className="mt-1 size-4 shrink-0 text-[#1D3F8C]" aria-hidden /> : null}
          {m.notice.text}
        </p>
      ) : null}
      <p className="text-[#55627A]">{m.statusText}。{save}。</p>
    </div>
  )
}

function Compare({ m }: { m: Studio }) {
  const max = {
    reach: Math.max(...VARIANT_IDS.map((id) => m.forecasts[id].reach)),
    ctr: Math.max(...VARIANT_IDS.map((id) => m.forecasts[id].ctr)),
    conversion: Math.max(...VARIANT_IDS.map((id) => m.forecasts[id].conversion)),
  }
  const rows = [
    { key: "reach" as const, name: "Reach", fmt: (f: Studio["forecast"]) => formatReach(f.reach), range: (f: Studio["forecast"]) => `${formatReach(f.reachRange[0])} 至 ${formatReach(f.reachRange[1])}` },
    { key: "ctr" as const, name: "CTR", fmt: (f: Studio["forecast"]) => formatPercent(f.ctr), range: (f: Studio["forecast"]) => `${formatPercent(f.ctrRange[0])} 至 ${formatPercent(f.ctrRange[1])}` },
    { key: "conversion" as const, name: "Conversion", fmt: (f: Studio["forecast"]) => formatPercent(f.conversion), range: (f: Studio["forecast"]) => `${formatPercent(f.conversionRange[0])} 至 ${formatPercent(f.conversionRange[1])}` },
  ]
  return (
    <section aria-labelledby="dc-compare">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="dc-compare" className="dc-serif text-xl font-bold">三个方向，同一把尺</h2>
        <p className="text-sm text-[#55627A]">模拟数据，非真实投放结果。柱长从 0 起算，同一指标共用比例。</p>
      </div>
      <div role="tablist" aria-label="创意方向" data-roving className="mt-4 grid grid-cols-3 gap-x-3 border-b border-[#16202E] sm:gap-x-8">
        {VARIANT_IDS.map((id) => {
          const v = spec.variants.find((x) => x.id === id)!
          const on = id === m.variant
          return (
            <button
              key={id}
              role="tab"
              id={`dc-tab-${id}`}
              aria-selected={on}
              tabIndex={on ? 0 : -1}
              data-roving-item={id}
              onClick={() => m.setVariant(id)}
              onKeyDown={(e) => rovingKeys(e, VARIANT_IDS, m.variant, m.setVariant)}
              className={`-mb-px min-w-0 border-b-[3px] px-0 pb-2 pt-1 text-left transition-colors ${FOCUS} ${on ? "border-[#1D3F8C]" : "border-transparent hover:border-[#C9D1DE]"}`}
            >
              <span className={`dc-serif block text-2xl font-bold ${on ? "text-[#1D3F8C]" : "text-[#55627A]"}`}>{id}</span>
              <span className={`block break-words text-[13px] leading-5 sm:text-sm ${on ? "font-semibold" : "text-[#55627A]"}`}>{v.name}</span>
            </button>
          )
        })}
      </div>
      <div role="tabpanel" aria-labelledby={`dc-tab-${m.variant}`} className="divide-y divide-[#C9D1DE]">
        {rows.map((row) => (
          <div key={row.key} className="py-4">
            <p className="text-sm font-semibold">{row.name}</p>
            <div className="mt-2 grid grid-cols-3 gap-x-3 sm:gap-x-8">
              {VARIANT_IDS.map((id) => {
                const f = m.forecasts[id]
                const v = f[row.key]
                const on = id === m.variant
                return (
                  <div key={id} className="min-w-0">
                    <div className="h-2 bg-[#DCE4F3]">
                      <div className={`dc-bar h-full transition-[width] duration-500 ${on ? "bg-[#1D3F8C]" : "bg-[#8CA0CC]"}`} style={{ width: `${(v / max[row.key]) * 100}%` }} />
                    </div>
                    <p className={`dc-num mt-1.5 text-lg ${on ? "font-bold" : "font-medium text-[#33425E]"}`}>{row.fmt(f)}</p>
                    <p className="dc-num break-words text-xs leading-5 text-[#55627A]">{id === "A" ? "基准" : `相对 A ${formatDelta(v, m.forecasts.A[row.key])}`}</p>
                    {on ? <p className="dc-num hidden break-words text-xs leading-5 text-[#55627A] sm:block">区间 {row.range(f)}</p> : null}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function BriefField({ m }: { m: Studio }) {
  const bad = Boolean(m.briefError)
  return (
    <div>
      <label htmlFor="dc-brief" className="block text-base font-bold">Brief</label>
      <textarea
        id="dc-brief"
        rows={8}
        value={m.settings.brief}
        onChange={(e) => m.setField("brief", e.target.value)}
        onBlur={m.touchBrief}
        aria-invalid={bad}
        aria-describedby="dc-brief-note"
        className={`mt-2 w-full resize-y border bg-white p-3 text-[15px] leading-[1.75] ${FOCUS} ${bad ? "border-[#B8321F]" : "border-[#C9D1DE]"}`}
      />
      <div id="dc-brief-note" className="mt-1.5 flex items-start justify-between gap-3 text-sm leading-6">
        {bad ? <p role="alert" className="min-w-0 break-words font-semibold text-[#B8321F]">{m.briefError}</p> : <p className="text-[#55627A]">产品、受众、上线日期，三样写全即可。</p>}
        <span className={`dc-num shrink-0 ${bad ? "text-[#B8321F]" : "text-[#55627A]"}`}>{m.briefCount} / {BRIEF_MAX}</span>
      </div>
    </div>
  )
}

function Audience({ m }: { m: Studio }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-base font-bold">目标受众</legend>
      <div className="divide-y divide-[#C9D1DE] border-y border-[#C9D1DE]">
        {m.options.audience.map((o) => (
          <label key={o.id} className="group relative flex min-h-11 cursor-pointer items-center gap-3 py-2">
            <input type="radio" name="dc-audience" value={o.id} checked={m.settings.audience === o.id} onChange={() => m.setField("audience", o.id)} className="peer sr-only" />
            <span className="grid size-4 shrink-0 place-items-center rounded-full border border-[#55627A] peer-checked:border-[#1D3F8C] peer-checked:bg-[#1D3F8C] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#1D3F8C]" aria-hidden>
              <span className="size-1.5 rounded-full bg-white" />
            </span>
            <span className="min-w-0 flex-1 text-sm font-medium leading-5 group-hover:text-[#1D3F8C]">{o.label}</span>
            <span className="shrink-0 text-xs text-[#55627A]">{o.hint}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Grid({ m, control, legend }: { m: Studio; control: ControlKey; legend: string }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-base font-bold">{legend}</legend>
      <div className="grid grid-cols-2 border-l border-t border-[#C9D1DE]">
        {m.options[control].map((o) => (
          <label key={o.id} className="relative min-w-0">
            <input type="radio" name={`dc-${control}`} value={o.id} checked={m.settings[control] === o.id} onChange={() => m.setField(control, o.id)} className="peer sr-only" />
            <span className="flex min-h-11 items-center justify-center border-b border-r border-[#C9D1DE] bg-white px-2 text-center text-sm leading-5 transition-colors hover:bg-[#EEF2F9] peer-checked:bg-[#1D3F8C] peer-checked:font-semibold peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-2 peer-focus-visible:outline-[#16202E] peer-checked:peer-focus-visible:outline-white">
              {o.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
