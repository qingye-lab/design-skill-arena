"use client"

import { Spectral } from "next/font/google"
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
  type Forecast,
  type Studio,
  type StudioSpec,
  type VariantId,
} from "./core"

/*
 * Roles. frontend-design sets the stance; design-craft puts it into one centre and carries it through.
 *
 * Stance (frontend-design): the product is ink, so the colour is the content. Each direction is a
 *   full-height colour of the actual inks (blue-black, vermilion, jade) instead of a card on a grey
 *   page. No cream paper, no clay accent, no near-black + neon, no identical rounded cards.
 *   Palette: ground #ECEEEC, paper #F6F7F5, blue-black #1B2A47, vermilion #B3261E, jade #1F6F63,
 *   ink on paper #14191F, muted #566070. Type: Songti for display, Spectral for Latin numerals,
 *   PingFang for text. The memorable thing is the triptych; the rest stays quiet.
 *
 * Craft (design-craft): one centre = the selected direction, read against the other two. The three
 *   panels share one baseline of Reach / CTR / Conversion with one scale per metric, so the
 *   comparison is the layout. Selecting widens a panel (the object stays, nothing is swapped).
 *   Headlines in the narrow panels are set vertically (a Chinese convention that fits the ink).
 *   States: loading keeps the previous copy and shows real progress; failure keeps the input and
 *   says what did and did not happen; save shows pending vs confirmed; one authored moment, the
 *   ink soaking in after a successful Generate. Body 1.8 leading, ~34 characters per line.
 */

const spectral = Spectral({ subsets: ["latin"], weight: ["400", "600", "700"], display: "swap", variable: "--dp-num" })
const SANS = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC",system-ui,sans-serif'
const SERIF = '"Songti SC","Noto Serif CJK SC","Source Han Serif SC",serif'

const spec: StudioSpec = {
  showcaseId: "design-plus-craft",
  product: "「四时」钢笔墨水礼盒",
  tagline: "四色水性墨水，低渗透，写得慢也不洇",
  launch: "3 月 12 日预售",
  brief:
    "「四时」是一盒四色钢笔墨水：松烟蓝黑、朱砂、青碧、雾灰，各 30ml，水性染料配方，低渗透、不堵笔，适配 0.38 至 0.7 毫米笔尖。3 月 12 日预售，礼盒价 168 元。想让写字的人，在键盘之外多一个提笔的理由。",
  audiences: [
    { id: "pen", label: "钢笔爱好者", hint: "有三支以上钢笔", size: 150000, lift: { ctr: 1.2, conversion: 1.3 } },
    { id: "exam", label: "备考学生党", hint: "每天写满几页", size: 480000, lift: { ctr: 1.05, conversion: 0.9 } },
    { id: "gift", label: "文具送礼人群", hint: "毕业季与节日", size: 260000, lift: { ctr: 0.95, conversion: 1.2 } },
  ],
  variants: [
    {
      id: "A",
      name: "松烟蓝黑",
      strategy: "实用口碑：不洇，不堵笔",
      kicker: "3 月 12 日预售",
      headline: "写得慢一点，也不洇。",
      body: "低渗透水性染料，0.38 毫米笔尖在普通复印纸上也不透背。{audience}每天写的那几页，值得一瓶好用的墨水。",
      cta: "礼盒预售价 168 元",
      proof: ["低渗透，普通纸不透背", "不堵笔，清水可直接冲洗", "30ml 四瓶，约写 90 页"],
      lift: {},
    },
    {
      id: "B",
      name: "朱砂",
      strategy: "仪式感：给提笔一个理由",
      kicker: "四色四季",
      headline: "给键盘之外，留一个提笔的理由。",
      body: "松烟、朱砂、青碧、雾灰，四种颜色对应四个季节的心情。{tone}地说，字不必好看，颜色好看就够了。",
      cta: "查看四色色卡",
      proof: ["四色色卡，附手写便签", "每瓶独立编号", "礼盒可作书桌摆件"],
      lift: { reach: 1.2, ctr: 1.14, conversion: 0.9 },
    },
    {
      id: "C",
      name: "青碧",
      strategy: "送礼：给写字的人",
      kicker: "毕业季礼物",
      headline: "送给写字的人，一盒四季。",
      body: "不用猜笔，也不用猜纸，墨水是写字的人永远用得上的礼物。礼盒内留了贺卡位，可免费刻字。",
      cta: "选作毕业礼物",
      proof: ["贺卡位，免费刻字", "礼盒内附纸样一张", "7 天无理由退换"],
      lift: { reach: 0.84, ctr: 0.95, conversion: 1.28 },
    },
  ],
  recent: ["Brief 已导入：「四时」墨水礼盒", "色卡与纸样测试已整理", "渠道排期草稿：小红书与微信"],
}

const INK: Record<VariantId, string> = { A: "#1B2A47", B: "#B3261E", C: "#1F6F63" }
const PAPER = "#F6F7F5"
const F = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14191F]"

type MetricKey = "reach" | "ctr" | "conversion"
const METRICS: { key: MetricKey; name: string; fmt: (n: number) => string; range: (f: Forecast) => string }[] = [
  { key: "reach", name: "Reach", fmt: formatReach, range: (f) => `${formatReach(f.reachRange[0])} 至 ${formatReach(f.reachRange[1])}` },
  { key: "ctr", name: "CTR", fmt: (n) => formatPercent(n), range: (f) => `${formatPercent(f.ctrRange[0])} 至 ${formatPercent(f.ctrRange[1])}` },
  { key: "conversion", name: "Conversion", fmt: (n) => formatPercent(n), range: (f) => `${formatPercent(f.conversionRange[0])} 至 ${formatPercent(f.conversionRange[1])}` },
]

export default function DesignPlusCraft() {
  const m = useStudio(spec)
  return (
    <div className={`${spectral.variable} dp-root min-h-screen bg-[#ECEEEC] text-[#14191F]`} style={{ fontFamily: SANS }}>
      <style>{`
        .dp-root ::selection { background: #14191F; color: ${PAPER}; }
        .dp-serif { font-family: ${SERIF}; }
        .dp-num { font-family: var(--dp-num), ${SERIF}; font-variant-numeric: tabular-nums lining-nums; }
        .dp-vert { writing-mode: vertical-rl; text-orientation: mixed; }
        .dp-panel { transition: flex-grow 340ms cubic-bezier(.22,1,.36,1); }
        .dp-soak { animation: dp-soak 1000ms cubic-bezier(.22,1,.36,1) both; }
        .dp-fade { animation: dp-fade 260ms ease-out both; }
        @keyframes dp-soak { from { clip-path: circle(0% at 14% 92%); opacity: 0.9; } to { clip-path: circle(150% at 14% 92%); opacity: 0; } }
        @keyframes dp-fade { from { opacity: 0; } to { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .dp-panel { transition: none; } .dp-soak { display: none; } .dp-fade { animation: none; } .dp-bar { transition: none !important; } }
      `}</style>

      <header className="border-b border-[#14191F]/15">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-baseline justify-between gap-x-8 gap-y-1 px-4 py-3 sm:px-8">
          <p className="dp-serif text-[20px] font-bold">Muse <span className="text-[14px] font-normal text-[#566070]">AI Campaign Studio</span></p>
          <p className="text-[13px] text-[#566070]"><span className="font-semibold text-[#14191F]">{m.modelName}</span>，技能组合 {m.chain}</p>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1440px] gap-x-10 gap-y-10 px-4 py-6 sm:px-8 sm:py-9 lg:grid-cols-[21rem_minmax(0,1fr)]">
        <aside className="order-2 min-w-0 space-y-7 lg:order-1" aria-label="Brief 与设置">
          <Settings m={m} />
        </aside>

        <section className="order-1 min-w-0 space-y-5 lg:order-2" aria-label="创意方向对比">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div className="min-w-0">
              <h1 className="dp-serif break-words text-[1.7rem] font-bold leading-tight sm:text-[2rem]">{spec.product}</h1>
              <p className="mt-1 text-[14px] text-[#566070]">{spec.launch}，{spec.tagline}</p>
            </div>
            <Actions m={m} />
          </div>
          <Feedback m={m} />
          <div role="group" aria-label="创意方向，选择一个展开" data-roving className="flex flex-col gap-2 md:h-[41rem] md:flex-row md:gap-3">
            {VARIANT_IDS.map((id) => (
              <Panel key={id} m={m} id={id} />
            ))}
          </div>
          <p className="text-[12px] text-[#566070]">模拟数据，非真实投放结果。三个方向的同一指标共用一把尺，细条长度从 0 起算。涨跌幅相对方向 A。</p>

          <section aria-labelledby="dp-log" className="max-w-xl pt-3">
            <h2 id="dp-log" className="dp-serif text-[18px] font-bold">最近活动</h2>
            <ul className="mt-2 divide-y divide-[#14191F]/15 border-y border-[#14191F]/15">
              {m.log.map((e) => (
                <li key={e.id} className="flex items-start justify-between gap-4 py-2.5 text-[14px] leading-6">
                  <span className={`min-w-0 break-words ${e.kind === "error" || e.kind === "check" ? "text-[#B3261E]" : ""}`}>{e.text}</span>
                  <span className="dp-num shrink-0 text-[#566070]">{e.at}</span>
                </li>
              ))}
            </ul>
          </section>
        </section>
      </main>
    </div>
  )
}

function Actions({ m }: { m: Studio }) {
  const failed = m.phase === "error"
  const base = `inline-flex h-11 items-center justify-center gap-2 px-5 text-[14px] font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-45 ${F}`
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={m.generate} disabled={m.loading} className={`${base} bg-[#14191F] text-white hover:bg-[#2A323C] active:bg-black`}>
        {m.loading ? <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden /> : failed ? <RotateCcw className="size-4" aria-hidden /> : null}
        {m.loading ? "生成中" : failed ? "重试" : "Generate"}
      </button>
      <button type="button" onClick={m.save} disabled={m.loading} className={`${base} border border-[#14191F] hover:bg-white active:bg-[#E2E5E2]`}>
        <Save className="size-4" aria-hidden /> Save
      </button>
      <button type="button" onClick={() => m.exportPack("md")} disabled={m.loading} className={`${base} border border-[#14191F] hover:bg-white active:bg-[#E2E5E2]`}>
        <Download className="size-4" aria-hidden /> Export
      </button>
    </div>
  )
}

function Feedback({ m }: { m: Studio }) {
  const save = m.saveStatus === "saved" ? "已保存到本机浏览器" : m.saveStatus === "dirty" ? "有未保存的修改" : "尚未保存"
  return (
    <div aria-live="polite" className="min-h-6 text-[14px] leading-6">
      {m.loading ? (
        <div role="status">
          <p className="font-semibold">{m.stages[m.stage]}，第 {m.stage + 1} 步，共 {m.stages.length} 步。上一稿保持显示，写完后替换。</p>
          <div className="mt-1.5 h-[3px] bg-[#14191F]/15"><div className="dp-bar h-full bg-[#14191F] transition-[width] duration-500" style={{ width: `${((m.stage + 1) / m.stages.length) * 100}%` }} /></div>
        </div>
      ) : m.phase === "error" && m.error ? (
        <div role="alert" className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[#B3261E]">
          <p className="flex min-w-0 items-start gap-2"><AlertCircle className="mt-1 size-4 shrink-0" aria-hidden /><span className="min-w-0 break-words"><strong>没有生成新稿。</strong>{m.error}当前显示的仍是第 {m.run} 稿。</span></p>
          <button type="button" onClick={m.retry} className={`inline-flex h-11 items-center gap-1.5 border-b border-[#B3261E] font-semibold ${F}`}><RotateCcw className="size-4" aria-hidden /> 重试</button>
        </div>
      ) : m.notice ? (
        <p className={`flex items-start gap-2 ${m.notice.tone === "error" ? "text-[#B3261E]" : ""}`}>
          {m.notice.tone === "success" ? <Check className="mt-1 size-4 shrink-0 text-[#1F6F63]" strokeWidth={2.5} aria-hidden /> : null}
          <span className="min-w-0 break-words">{m.notice.text}</span>
        </p>
      ) : (
        <p className="text-[#566070]">{m.statusText}。{save}。</p>
      )}
    </div>
  )
}

function Panel({ m, id }: { m: Studio; id: VariantId }) {
  const on = m.variant === id
  const v = spec.variants.find((x) => x.id === id)!
  const r = m.rendered
  const style = m.rendered.style.id
  const f = m.forecasts[id]
  const bg =
    style === "soft"
      ? `linear-gradient(172deg, ${INK[id]} 0%, ${INK[id]}D9 100%)`
      : INK[id]
  return (
    <div
      className={`dp-panel relative min-w-0 overflow-hidden text-[#F6F7F5] md:basis-0 ${on ? "md:grow-[3.3]" : "md:grow-[1] md:cursor-pointer"}`}
      style={{ background: bg }}
      onClick={on ? undefined : () => m.setVariant(id)}
    >
      {style === "pop" ? <span className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-white/15" aria-hidden /> : null}
      {on && m.run > 0 && !m.loading ? <span key={m.run} className="dp-soak pointer-events-none absolute inset-0 bg-white/25" aria-hidden /> : null}

      <div className="relative flex h-full min-h-0 flex-col p-4 sm:p-5">
        <button
          type="button"
          aria-pressed={on}
          data-roving-item={id}
          onClick={() => m.setVariant(id)}
          onKeyDown={(e) => rovingKeys(e, VARIANT_IDS, m.variant, m.setVariant)}
          className="flex w-full min-w-0 items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <span className="dp-num grid size-9 shrink-0 place-items-center border border-white/70 text-[20px] font-semibold" aria-hidden>{id}</span>
          <span className="min-w-0">
            <span className="sr-only">方向 {id}，</span>
            <span className="dp-serif block break-words text-[17px] font-bold leading-tight">{v.name}</span>
            {on ? <span className="mt-0.5 block break-words text-[13px] leading-5 text-white/80">{v.strategy}</span> : null}
          </span>
        </button>

        {on ? (
          <div key={`${m.run}-${style}`} className="dp-fade mt-4 flex min-h-0 flex-1 flex-col md:mt-6" aria-busy={m.loading} aria-live="off">
            <h2 className={`dp-serif max-w-[14em] break-words font-bold leading-[1.28] ${style === "pop" ? "text-[2.3rem] sm:text-[3.3rem]" : "text-[1.95rem] sm:text-[2.6rem]"}`}>{r.headline}</h2>
            <p className="mt-4 max-w-[34em] break-words text-[15px] leading-[1.8] text-white/90">{r.body}</p>
            <ul className={`mt-5 grid gap-x-5 gap-y-2 text-[14px] leading-6 sm:grid-cols-3 ${style === "editorial" ? "border-y border-white/40 py-3" : ""}`}>
              {r.proof.map((p) => (
                <li key={p} className="min-w-0 break-words border-t border-white/35 pt-2 first:border-t-0 first:pt-0 sm:border-t sm:pt-2 sm:first:border-t sm:first:pt-2">{p}</li>
              ))}
            </ul>
            <p className="mt-6 inline-block max-w-full self-start break-words bg-[#F6F7F5] px-5 py-3 text-[15px] font-bold" style={{ color: INK[id] }}>{r.cta}</p>
            <p className="mt-4 break-words text-[12px] leading-5 text-white/75">{r.kicker}。{r.channel.label}，{r.channel.detail}。受众：{r.audience.label}。第 {m.run} 稿。{m.stale ? "设置已改动，点击 Generate 更新。" : ""}</p>
            <div className="min-h-4 flex-1" />
          </div>
        ) : (
          <p className="dp-serif dp-vert mt-4 hidden max-h-[19rem] overflow-hidden text-[1.35rem] font-bold leading-[1.5] text-white/90 md:block" aria-hidden>{v.headline.replace(/\{.*?\}/g, "")}</p>
        )}

        <dl className={`relative mt-5 grid gap-x-5 gap-y-3 border-t border-white/40 pt-4 ${on ? "grid-cols-3" : "grid-cols-3 md:grid-cols-1"}`}>
          {METRICS.map((mt) => {
            const max = Math.max(...VARIANT_IDS.map((x) => m.forecasts[x][mt.key]))
            return (
              <div key={mt.key} className="min-w-0">
                <dt className="text-[12px] text-white/75">{mt.name}</dt>
                <dd className={`dp-num mt-0.5 ${on ? "text-[1.55rem] font-semibold leading-tight sm:text-[2rem]" : "text-[15px] font-semibold md:text-[17px]"}`}>{mt.fmt(f[mt.key])}</dd>
                <dd className="mt-1 h-[3px] bg-white/25"><span className="dp-bar block h-full bg-white transition-[width] duration-500" style={{ width: `${(f[mt.key] / max) * 100}%` }} /></dd>
                <dd className="dp-num mt-1 break-words text-[11px] leading-4 text-white/80 sm:text-[12px]">
                  {id === "A" ? "基准" : `相对 A ${formatDelta(f[mt.key], m.forecasts.A[mt.key])}`}
                  {on ? <span className="hidden sm:block">区间 {mt.range(f)}</span> : null}
                </dd>
              </div>
            )
          })}
        </dl>
      </div>
    </div>
  )
}

function Settings({ m }: { m: Studio }) {
  const bad = Boolean(m.briefError)
  return (
    <>
      <div>
        <label htmlFor="dp-brief" className="dp-serif block text-[18px] font-bold">Brief</label>
        <textarea
          id="dp-brief"
          rows={9}
          value={m.settings.brief}
          onChange={(e) => m.setField("brief", e.target.value)}
          onBlur={m.touchBrief}
          aria-invalid={bad}
          aria-describedby="dp-brief-note"
          className={`mt-2 w-full resize-y border bg-white p-3 text-[15px] leading-[1.8] transition-colors duration-150 hover:border-[#14191F] ${F} ${bad ? "border-[#B3261E]" : "border-[#14191F]/35"}`}
        />
        <div id="dp-brief-note" className="mt-1.5 flex items-start justify-between gap-3 text-[13px] leading-5">
          {bad ? <p role="alert" className="min-w-0 break-words font-semibold text-[#B3261E]">{m.briefError}</p> : <p className="text-[#566070]">产品、受众、上线日期，三样写全。</p>}
          <span className={`dp-num shrink-0 ${bad ? "text-[#B3261E]" : "text-[#566070]"}`}>{m.briefCount} / {BRIEF_MAX}</span>
        </div>
      </div>
      {CONTROL_KEYS.map((key) => (
        <fieldset key={key} className="min-w-0">
          <legend className="dp-serif mb-2 text-[16px] font-bold">{CONTROL_LABELS[key]}</legend>
          <div className="flex flex-wrap gap-2">
            {m.options[key].map((o) => (
              <label key={o.id} className="relative min-w-0 cursor-pointer">
                <input type="radio" name={`dp-${key}`} value={o.id} checked={m.settings[key] === o.id} onChange={() => m.setField(key, o.id)} className="peer sr-only" />
                <span className="flex min-h-11 items-center border border-[#14191F]/35 bg-white px-3.5 text-[14px] leading-5 transition-colors duration-150 hover:border-[#14191F] active:bg-[#E2E5E2] peer-checked:border-[#14191F] peer-checked:bg-[#14191F] peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#14191F]">
                  {o.label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[13px] leading-5 text-[#566070]">
        <input type="checkbox" checked={m.failNext} onChange={(e) => m.setFailNext(e.target.checked)} className={`size-[18px] accent-[#14191F] ${F}`} />
        <span>下次 Generate 模拟失败，查看错误与重试。</span>
      </label>
    </>
  )
}
