"use client"

import { Schibsted_Grotesk } from "next/font/google"
import { AlertCircle, Check, Download, LoaderCircle, RotateCcw, Save } from "lucide-react"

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
 * Roles. frontend-design decides the stance; impeccable (Operate) finishes the work.
 *
 * frontend-design: subject is a commuter backpack, so the vernacular is the metro map, not a
 *   SaaS dashboard. Three directions are three lines (orange A, blue B, green C), proof points are
 *   stops along a line, and the forecast is drawn as a line map. Avoided on purpose: cream + serif
 *   + clay, near-black + acid accent, broadsheet rules, identical rounded cards, caps eyebrows.
 *   Palette: ground #ECEEF1, panel #FFFFFF, ink #12161C, muted #596273, hairline #D6DAE1,
 *   line A #E8590C, line B #0057B8, line C #007A3D, error #C41E3A. Type: Schibsted Grotesk + CJK sans.
 *
 * impeccable, Operate: standard controls (tabs, select-like radio groups, text field, buttons),
 *   one primary action, every control has hover / focus / active / disabled states, loading is a
 *   skeleton, errors name the problem and the recovery, tabular numerals, selection / caret /
 *   scrollbar themed from the palette, 150-250ms motion that only conveys state, elevation is a
 *   hairline border only, no side stripes, no eyebrow above headings.
 */

const grotesk = Schibsted_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], display: "swap", variable: "--di-sans" })
const CJK = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC",system-ui,sans-serif'
const SERIF = '"Songti SC","Noto Serif CJK SC","Source Han Serif SC",serif'

const spec: StudioSpec = {
  showcaseId: "design-impeccable",
  product: "环线 通勤双肩包",
  tagline: "进站刷卡，不用把包摘下来",
  launch: "11 月 6 日开售",
  brief:
    "「环线」是一只 20L 的通勤双肩包：左肩带内置透明刷卡窗，独立 16 寸电脑仓，防泼水再生面料，整包 780 克。11 月 6 日开售，首发价 299 元。希望让每天地铁通勤的人，觉得包终于跟上了自己的节奏。",
  audiences: [
    { id: "metro", label: "地铁通勤上班族", hint: "日均通勤 1.5 小时", size: 620000, lift: { ctr: 1.06, conversion: 1.1 } },
    { id: "campus", label: "研究生与实习生", hint: "预算 300 元内", size: 340000, lift: { ctr: 1.1, conversion: 0.96 } },
    { id: "trip", label: "短途出差人群", hint: "关注收纳与重量", size: 150000, lift: { ctr: 1.04, conversion: 1.24 } },
  ],
  variants: [
    {
      id: "A",
      name: "刷卡不摘包",
      strategy: "细节卖点：肩带刷卡窗",
      kicker: "11 月 6 日开售",
      headline: "进站刷卡，不用把包摘下来。",
      body: "左肩带内置透明刷卡窗，手腕一抬就过闸。20L 容量，独立 16 寸电脑仓，给{audience}每天都要重复一百次的小动作，找到更顺手的方式。",
      cta: "11 月 6 日开售，首发价 299 元",
      proof: ["肩带刷卡窗，手腕一抬过闸", "独立 16 寸电脑仓", "780 克，防泼水再生面料"],
      lift: {},
    },
    {
      id: "B",
      name: "通勤即环线",
      strategy: "社群玩法：晒通勤路线",
      kicker: "晒出你的环线",
      headline: "每天一圈环线，你的包该跟上节奏。",
      body: "早高峰背负带贴身折叠，晚高峰展开透气网格。在{channel}晒出你的通勤路线，抽首发礼盒。",
      cta: "晒通勤路线，赢首发礼盒",
      proof: ["背负带贴身折叠，早高峰不卡人", "透气网格背板", "路线海报一键生成"],
      lift: { reach: 1.2, ctr: 1.14, conversion: 0.86 },
    },
    {
      id: "C",
      name: "一天的计划",
      strategy: "出差场景：重量与收纳",
      kicker: "短途出差一只包",
      headline: "780 克，装下一台电脑和一天的计划。",
      body: "收纳按出差一天来分：电脑、充电器、一件换洗衣物、一份文件，各有各的位置。{tone}地说，轻一点，路就短一点。",
      cta: "查看出差收纳图",
      proof: ["一日出差收纳分区", "可套拉杆箱，不滑落", "拉链全程防泼水"],
      lift: { reach: 0.85, ctr: 0.95, conversion: 1.28 },
    },
  ],
  recent: ["Brief 已导入：环线通勤背包", "受众洞察完成：3 个人群包", "渠道排期草稿：小红书与微信"],
}

const LINE: Record<VariantId, string> = { A: "#E8590C", B: "#0057B8", C: "#007A3D" }
const TINT: Record<VariantId, string> = { A: "#FDE6D8", B: "#DCEAFB", C: "#D8F0E2" }

const F = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12161C]"
const PANEL = "min-w-0 rounded-xl border border-[#D6DAE1] bg-white"

export default function DesignImpeccable() {
  const m = useStudio(spec)
  return (
    <div className={`${grotesk.variable} di-root min-h-screen bg-[#ECEEF1] text-[#12161C]`} style={{ fontFamily: `var(--di-sans), ${CJK}` }}>
      <style>{`
        .di-root ::selection { background: #12161C; color: #fff; }
        .di-root textarea { caret-color: #E8590C; }
        .di-root { scrollbar-color: #A7AFBD transparent; scrollbar-width: thin; }
        .di-num { font-variant-numeric: tabular-nums; }
        .di-serif { font-family: ${SERIF}; }
        .di-skel { background: linear-gradient(90deg, #E3E6EB 0%, #F3F4F7 50%, #E3E6EB 100%); background-size: 200% 100%; animation: di-shimmer 1.3s linear infinite; }
        .di-in { animation: di-in 200ms ease-out both; }
        .di-line { stroke-dasharray: 1; stroke-dashoffset: 0; }
        @keyframes di-shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
        @keyframes di-in { from { opacity: 0; transform: translateY(3px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .di-skel, .di-in { animation: none; } .di-fade { transition: none !important; } }
      `}</style>

      <header className="border-b border-[#D6DAE1] bg-white">
        <div className="mx-auto flex max-w-[1480px] flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex gap-1" aria-hidden>
              {VARIANT_IDS.map((id) => (
                <span key={id} className="size-3 rounded-full" style={{ background: LINE[id] }} />
              ))}
            </span>
            <p className="text-[17px] font-bold">Muse <span className="text-[13px] font-medium text-[#596273]">AI Campaign Studio</span></p>
          </div>
          <p className="min-w-0 flex-1 basis-60 text-[13px] text-[#596273]">
            <span className="font-semibold text-[#12161C]">{m.modelName}</span>，技能组合 {m.chain}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Btn onClick={m.save} disabled={m.loading}><Save className="size-4" strokeWidth={1.75} aria-hidden /> Save</Btn>
            <Btn onClick={() => m.exportPack("md")} disabled={m.loading}><Download className="size-4" strokeWidth={1.75} aria-hidden /> Export</Btn>
            <button
              type="button"
              onClick={m.generate}
              disabled={m.loading}
              className={`inline-flex h-10 items-center gap-2 rounded-lg bg-[#12161C] px-5 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-[#2B323D] active:bg-black disabled:cursor-not-allowed disabled:opacity-50 ${F}`}
            >
              {m.loading ? <LoaderCircle className="size-4 motion-safe:animate-spin" strokeWidth={1.75} aria-hidden /> : m.phase === "error" ? <RotateCcw className="size-4" strokeWidth={1.75} aria-hidden /> : null}
              {m.loading ? "生成中" : m.phase === "error" ? "重试" : "Generate"}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1480px] gap-4 p-4 sm:p-6 lg:grid-cols-[19.5rem_minmax(0,1fr)] xl:grid-cols-[19.5rem_minmax(0,1fr)_24rem]">
        <section className={`${PANEL} order-2 p-4 lg:order-1 lg:row-span-2 xl:row-span-1`} aria-labelledby="di-set">
          <h2 id="di-set" className="text-[15px] font-bold">Brief 与设置</h2>
          <Settings m={m} />
        </section>

        <section className={`${PANEL} order-1 p-4 sm:p-5 lg:order-2`} aria-label="创意预览">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
            <div className="min-w-0">
              <h1 className="break-words text-[22px] font-bold leading-tight">{spec.product}</h1>
              <p className="mt-0.5 text-[13px] text-[#596273]">{spec.launch}，{spec.tagline}</p>
            </div>
            <p className="text-[13px] text-[#596273]" aria-live="polite">{m.loading ? `${m.stages[m.stage]}，第 ${m.stage + 1}/${m.stages.length} 步` : m.statusText}</p>
          </div>
          <div role="tablist" aria-label="创意方向" data-roving className="mt-4 grid grid-cols-3 gap-2">
            {VARIANT_IDS.map((id) => {
              const v = spec.variants.find((x) => x.id === id)!
              const on = m.variant === id
              return (
                <button
                  key={id}
                  role="tab"
                  id={`di-tab-${id}`}
                  aria-selected={on}
                  aria-controls="di-panel"
                  tabIndex={on ? 0 : -1}
                  data-roving-item={id}
                  onClick={() => m.setVariant(id)}
                  onKeyDown={(e) => rovingKeys(e, VARIANT_IDS, m.variant, m.setVariant)}
                  className={`flex min-h-12 min-w-0 items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-colors duration-150 ${F} ${on ? "border-[#12161C] bg-[#F5F6F8]" : "border-[#D6DAE1] hover:border-[#8D96A6] hover:bg-[#F8F9FA] active:bg-[#EDEFF2]"}`}
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-full text-[14px] font-bold text-white" style={{ background: LINE[id] }} aria-hidden>{id}</span>
                  <span className={`min-w-0 break-words text-[13px] leading-[1.35] sm:text-[14px] ${on ? "font-semibold" : "text-[#3A4352]"}`}>{v.name}</span>
                </button>
              )
            })}
          </div>
          <div id="di-panel" role="tabpanel" aria-labelledby={`di-tab-${m.variant}`} aria-busy={m.loading} className="mt-3">
            <Feedback m={m} />
            <Poster m={m} />
          </div>
        </section>

        <div className="order-3 grid min-w-0 content-start gap-4 lg:col-start-2 xl:col-start-3 xl:row-start-1">
          <section className={`${PANEL} p-4`} aria-labelledby="di-map">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="di-map" className="text-[15px] font-bold">预测线路图</h2>
              <span className="text-[12px] font-medium text-[#596273]">模拟数据，非真实投放结果</span>
            </div>
            <LineMap m={m} />
            <Metrics m={m} />
          </section>
          <section className={`${PANEL} p-4`} aria-labelledby="di-log">
            <h2 id="di-log" className="text-[15px] font-bold">最近活动</h2>
            <ul className="mt-2 divide-y divide-[#E4E7EC]">
              {m.log.map((e) => (
                <li key={e.id} className="flex items-start justify-between gap-3 py-2 text-[13px] leading-5">
                  <span className={`min-w-0 break-words ${e.kind === "error" || e.kind === "check" ? "text-[#C41E3A]" : ""}`}>{e.text}</span>
                  <span className="di-num shrink-0 text-[#596273]">{e.at}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  )
}

function Btn({ children, onClick, disabled }: { children: React.ReactNode; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex h-10 items-center gap-2 rounded-lg border border-[#B4BBC8] bg-white px-4 text-[14px] font-semibold transition-colors duration-150 hover:bg-[#F1F3F6] active:bg-[#E4E7EC] disabled:cursor-not-allowed disabled:opacity-50 ${F}`}
    >
      {children}
    </button>
  )
}

function Settings({ m }: { m: Studio }) {
  const bad = Boolean(m.briefError)
  return (
    <div className="mt-3 space-y-5">
      <div>
        <label htmlFor="di-brief" className="mb-1 block text-[13px] font-semibold">Brief</label>
        <textarea
          id="di-brief"
          rows={8}
          value={m.settings.brief}
          onChange={(e) => m.setField("brief", e.target.value)}
          onBlur={m.touchBrief}
          aria-invalid={bad}
          aria-describedby="di-brief-note"
          className={`w-full resize-y rounded-lg border bg-white p-2.5 text-[14px] leading-6 transition-colors duration-150 hover:border-[#8D96A6] ${F} ${bad ? "border-[#C41E3A]" : "border-[#B4BBC8]"}`}
        />
        <div id="di-brief-note" className="mt-1 flex items-start justify-between gap-3 text-[12px]">
          {bad ? (
            <p role="alert" className="flex min-w-0 items-start gap-1 text-[#C41E3A]"><AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden /><span className="break-words">{m.briefError}</span></p>
          ) : (
            <p className="text-[#596273]">产品、受众、上线日期。</p>
          )}
          <span className={`di-num shrink-0 ${bad ? "text-[#C41E3A]" : "text-[#596273]"}`}>{m.briefCount} / {BRIEF_MAX}</span>
        </div>
      </div>
      {CONTROL_KEYS.map((key) => (
        <fieldset key={key} className="min-w-0">
          <legend className="mb-1.5 text-[13px] font-semibold">{CONTROL_LABELS[key]}</legend>
          <div className="grid gap-1.5">
            {m.options[key].map((o) => (
              <label key={o.id} className="relative block min-w-0 cursor-pointer">
                <input type="radio" name={`di-${key}`} value={o.id} checked={m.settings[key] === o.id} onChange={() => m.setField(key, o.id)} className="peer sr-only" />
                <span className="flex min-h-9 items-center justify-between gap-2 rounded-lg border border-[#D6DAE1] px-2.5 text-[13px] transition-colors duration-150 hover:border-[#8D96A6] hover:bg-[#F8F9FA] active:bg-[#EDEFF2] peer-checked:border-[#12161C] peer-checked:bg-[#12161C] peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#12161C]">
                  <span className="min-w-0 break-words">{o.label}</span>
                  {o.hint ? <span className="hidden shrink-0 text-[11px] opacity-70 sm:inline">{o.hint}</span> : null}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <label className="flex cursor-pointer items-start gap-2 border-t border-[#E4E7EC] pt-3 text-[12px] text-[#596273]">
        <input type="checkbox" checked={m.failNext} onChange={(e) => m.setFailNext(e.target.checked)} className={`mt-0.5 size-4 accent-[#12161C] ${F}`} />
        <span>下次 Generate 模拟失败，查看错误与重试，输入会保留。</span>
      </label>
    </div>
  )
}

function Feedback({ m }: { m: Studio }) {
  if (m.phase === "error" && m.error) {
    return (
      <div role="alert" className="di-in mb-3 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#C41E3A]/40 bg-[#FDF0F2] p-3 text-[13px] text-[#7D1428]">
        <p className="flex min-w-0 flex-1 basis-56 items-start gap-2"><AlertCircle className="mt-0.5 size-4 shrink-0 text-[#C41E3A]" aria-hidden /><span className="min-w-0 break-words"><strong>没有生成新稿。</strong>{m.error}当前显示第 {m.run} 稿。</span></p>
        <button type="button" onClick={m.retry} className={`inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#C41E3A] bg-white px-3 text-[13px] font-semibold text-[#C41E3A] transition-colors duration-150 hover:bg-[#FDF0F2] ${F}`}><RotateCcw className="size-3.5" aria-hidden /> 重试</button>
      </div>
    )
  }
  if (m.notice && !m.loading) {
    return (
      <p aria-live="polite" className={`di-in mb-3 flex items-start gap-1.5 text-[13px] ${m.notice.tone === "error" ? "text-[#C41E3A]" : "text-[#12161C]"}`}>
        {m.notice.tone === "success" ? <Check className="mt-0.5 size-3.5 shrink-0 text-[#007A3D]" strokeWidth={2.5} aria-hidden /> : m.notice.tone === "error" ? <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden /> : null}
        <span className="min-w-0 break-words">{m.notice.text}</span>
      </p>
    )
  }
  if (m.stale && !m.loading) return <p className="mb-3 text-[13px] text-[#8A5300]">Brief 或设置已改动，点击 Generate 更新预览。{m.saveStatus === "dirty" ? "有未保存的修改。" : ""}</p>
  return <p className="mb-3 text-[13px] text-[#596273]">{m.saveStatus === "saved" ? "已保存到本机。" : m.saveStatus === "dirty" ? "有未保存的修改。" : "尚未保存。"}</p>
}

function Poster({ m }: { m: Studio }) {
  const r = m.rendered
  const c = LINE[m.variant]
  if (m.loading) {
    return (
      <div className="grid min-h-[27rem] content-start gap-3 rounded-lg border border-[#D6DAE1] p-6" role="status" aria-label="正在生成">
        <div className="di-skel h-9 w-4/5 rounded" />
        <div className="di-skel h-9 w-1/2 rounded" />
        <div className="di-skel mt-3 h-4 w-full rounded" />
        <div className="di-skel h-4 w-11/12 rounded" />
        <div className="di-skel mt-8 h-16 w-full rounded" />
      </div>
    )
  }
  const theme =
    r.style.id === "pop"
      ? { bg: c, fg: "#FFFFFF", sub: "#FFFFFF", line: "#FFFFFF", cta: "#FFFFFF", ctaFg: c }
      : r.style.id === "soft"
        ? { bg: TINT[m.variant], fg: "#12161C", sub: "#3A4352", line: c, cta: c, ctaFg: "#FFFFFF" }
        : r.style.id === "editorial"
          ? { bg: "#F4F5F7", fg: "#12161C", sub: "#3A4352", line: c, cta: "#12161C", ctaFg: "#FFFFFF" }
          : { bg: "#FFFFFF", fg: "#12161C", sub: "#3A4352", line: c, cta: c, ctaFg: "#FFFFFF" }
  return (
    <article key={`${m.variant}-${m.run}-${r.style.id}`} className="di-in min-h-[27rem] rounded-lg border border-[#D6DAE1] p-6 sm:p-8" style={{ background: theme.bg, color: theme.fg }}>
      <h3 className={`max-w-[17em] break-words text-[1.9rem] font-extrabold leading-[1.22] sm:text-[2.4rem] ${r.style.id === "editorial" ? "di-serif" : ""}`}>{r.headline}</h3>
      <p className="mt-4 max-w-[34em] break-words text-[16px] leading-7" style={{ color: theme.sub }}>{r.body}</p>
      <p className="mt-6 inline-flex max-w-full items-center rounded-lg px-5 py-3 text-[15px] font-bold" style={{ background: theme.cta, color: theme.ctaFg }}>
        <span className="min-w-0 break-words">{r.cta}</span>
      </p>
      <ol className="relative mt-9 grid grid-cols-3 gap-2" aria-label="卖点线路">
        <span className="absolute left-[8%] right-[8%] top-[9px] h-[3px] rounded-full" style={{ background: theme.line }} aria-hidden />
        {r.proof.map((p, i) => (
          <li key={p} className="relative min-w-0 text-center">
            <span className="relative mx-auto block size-[21px] rounded-full border-[3px] bg-white" style={{ borderColor: theme.line }} aria-hidden />
            <span className="sr-only">第 {i + 1} 站：</span>
            <span className="mt-2 block break-words text-[12px] font-medium leading-[1.45] sm:text-[13px]">{p}</span>
          </li>
        ))}
      </ol>
      <p className="mt-6 break-words text-[12px] leading-5" style={{ color: theme.sub }}>
        {r.kicker}。{r.channel.label}，{r.channel.detail}。受众：{r.audience.label}。第 {m.run} 稿。
      </p>
    </article>
  )
}

function LineMap({ m }: { m: Studio }) {
  const W = 420
  const H = 230
  const L = 12
  const R = 46
  const T = 16
  const B = 26
  const top = Math.ceil(Math.max(...VARIANT_IDS.map((id) => m.forecasts[id].curve[7])) / 50000) * 50000
  const x = (i: number) => L + (i / 7) * (W - L - R)
  const y = (v: number) => H - B - (v / top) * (H - T - B)
  const order = [...VARIANT_IDS.filter((id) => id !== m.variant), m.variant]
  return (
    <figure className="mt-3">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`三条线路表示三个方向的 8 天累计 Reach。当前方向 ${m.variant}，第 8 天约 ${formatReach(m.forecast.curve[7])}。数据见下方表格。`} className="h-auto w-full">
        {[0, 0.5, 1].map((p) => (
          <line key={p} x1={L} x2={W - R} y1={y(p * top)} y2={y(p * top)} stroke="#E4E7EC" strokeWidth="1" />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <text key={i} x={x(i)} y={H - 8} textAnchor="middle" fontSize="11" fill="#596273">{i + 1}</text>
        ))}
        {order.map((id) => {
          const on = id === m.variant
          const pts = m.forecasts[id].curve
          return (
            <g key={id} className="di-fade" opacity={on ? 1 : 0.5} style={{ transition: "opacity 200ms ease-out" }}>
              <polyline points={pts.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")} fill="none" stroke={LINE[id]} strokeWidth={on ? 7 : 4} strokeLinecap="round" strokeLinejoin="round" />
              {pts.map((v, i) => (
                <circle key={i} cx={x(i)} cy={y(v)} r={on ? 5.5 : 3.5} fill="#fff" stroke={LINE[id]} strokeWidth={on ? 3 : 2} />
              ))}
              <circle cx={x(7) + 20} cy={y(pts[7])} r="11" fill={LINE[id]} />
              <text x={x(7) + 20} y={y(pts[7]) + 4.5} textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">{id}</text>
            </g>
          )
        })}
      </svg>
      <figcaption className="text-[12px] text-[#596273]">横轴为发售后第 1 至 8 天，纵轴为累计 Reach，站点即每天。</figcaption>
    </figure>
  )
}

function Metrics({ m }: { m: Studio }) {
  return (
    <div className="mt-3 min-w-0 overflow-x-auto">
      <table className="w-full min-w-[17rem] border-collapse text-[13px]">
        <caption className="sr-only">三个方向的模拟预测，当前方向高亮</caption>
        <thead>
          <tr className="border-b border-[#B4BBC8] text-left text-[#596273]">
            <th scope="col" className="py-1.5 pr-2 font-medium">线路</th>
            <th scope="col" className="py-1.5 text-right font-medium">Reach</th>
            <th scope="col" className="py-1.5 text-right font-medium">CTR</th>
            <th scope="col" className="py-1.5 text-right font-medium">Conversion</th>
          </tr>
        </thead>
        <tbody>
          {VARIANT_IDS.map((id) => {
            const f = m.forecasts[id]
            const on = id === m.variant
            return (
              <tr key={id} onClick={() => m.setVariant(id)} className={`cursor-pointer border-b border-[#E4E7EC] transition-colors duration-150 ${on ? "bg-[#F5F6F8] font-semibold" : "hover:bg-[#F8F9FA]"}`}>
                <th scope="row" className="py-2 pr-2 text-left font-medium">
                  <span className="inline-flex items-center gap-2">
                    <span className="grid size-5 place-items-center rounded-full text-[11px] font-bold text-white" style={{ background: LINE[id] }} aria-hidden>{id}</span>
                    <span className="sr-only">方向 </span>{id}
                  </span>
                </th>
                <td className="di-num py-2 text-right">{formatReach(f.reach)}<span className="block text-[11px] font-normal text-[#596273]">{id === "A" ? "基准" : formatDelta(f.reach, m.forecasts.A.reach)}</span></td>
                <td className="di-num py-2 text-right">{formatPercent(f.ctr)}<span className="block text-[11px] font-normal text-[#596273]">{id === "A" ? "基准" : formatDelta(f.ctr, m.forecasts.A.ctr)}</span></td>
                <td className="di-num py-2 text-right">{formatPercent(f.conversion)}<span className="block text-[11px] font-normal text-[#596273]">{id === "A" ? "基准" : formatDelta(f.conversion, m.forecasts.A.conversion)}</span></td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <p className="mt-2 text-[12px] text-[#596273]">方向 {m.variant} 的 Reach 模拟区间 {formatReach(m.forecast.reachRange[0])} 至 {formatReach(m.forecast.reachRange[1])}。点击一行切换方向。</p>
    </div>
  )
}
