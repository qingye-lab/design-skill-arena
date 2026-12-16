"use client"

import { Manrope } from "next/font/google"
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
 * frontend-app-builder, degraded: the Claude runtime itself has no built-in image_gen, and the
 * final concept-vs-screenshot comparison with view_image was not performed (see PROVENANCE.md).
 * The concept pass is a written spec; the product visual is three AI product photographs
 * generated afterwards by the main agent through Nano Banana (Antigravity image-generator),
 * saved as 1200x900 WebP in public/model-assets/claude-sonnet-5.6/ (no text, no watermark).
 * The rest of the skill is applied:
 *
 * Direction  clean, airy, 7/10 creativity, low density, one focal point, open layout.
 * Colour lock  true white #FFFFFF ground (not cream), ink #111418, secondary #5B6470,
 *   hairline #E4E7EB, soft ground #F6F7F8, lamp amber #F5A524 (light only), error #C2271B.
 * Type  Manrope for Latin and numerals at weight 300 for display, system CJK sans for Chinese;
 *   scale 12 / 14 / 16 / 20 / 32 / 56; every control has its own size (no browser defaults).
 * Containers  none: bands, hairlines, a stage and a rail. No cards, no nested frames.
 * Motifs  (1) one real product photograph per direction (A bedside, B balcony, C night table),
 *   with an amber halo behind it whose size follows the simulated Reach, (2) hairline rules,
 *   (3) black underline for selection. Motion  one idea: the lamp's light. Direction change is
 *   a cross-fade that settles from 1.025 to 1; generating dims the photo and pulls the halo in,
 *   and it comes back when the draft lands. The visual-style setting changes the frame around
 *   the photo (radius, mat, shadow), never the photograph itself. All motion is opacity or
 *   transform and stops under prefers-reduced-motion.
 * No eyebrow, badge or pill above the headline. Header: brand, plain-text model line, one action.
 */

const manrope = Manrope({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], display: "swap", variable: "--cb-sans" })
const CJK = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC",system-ui,sans-serif'
const SERIF = '"Songti SC","Noto Serif CJK SC","Source Han Serif SC",serif'

const spec: StudioSpec = {
  showcaseId: "concept-builder",
  product: "拾光 无线夜灯",
  tagline: "拿起来就亮的夜灯",
  launch: "10 月 28 日预售",
  brief:
    "「拾光」是一盏可以拿在手里的无线夜灯：2,600 mAh 电池，常亮 30 小时，2200K 至 4000K 三档色温，触摸调光，磁吸底座，机身为磨砂玻璃与阳极氧化铝。10 月 28 日预售，预售价 329 元。想让晚上的房间亮得刚刚好，不刺眼，也不孤单。",
  audiences: [
    { id: "bedroom", label: "卧室氛围爱好者", hint: "睡前阅读", size: 380000, lift: { ctr: 1.08, conversion: 1.12 } },
    { id: "camp", label: "轻露营人群", hint: "阳台与营地", size: 190000, lift: { ctr: 1.15, conversion: 1.08 } },
    { id: "gift", label: "节日送礼人群", hint: "决策周期长", size: 260000, lift: { ctr: 0.94, conversion: 1.26 } },
  ],
  variants: [
    {
      id: "A",
      name: "刚刚好的亮",
      strategy: "参数与睡前场景",
      kicker: "10 月 28 日预售",
      headline: "晚上，亮到刚刚好。",
      body: "三档色温，触摸调光，从 2200K 的暖黄到 4000K 的中性白。{audience}睡前读两页书，光不刺眼，也不会吵醒身边的人。",
      cta: "预售价 329 元",
      proof: ["2200K 至 4000K 三档色温", "常亮 30 小时，Type-C 充电", "磁吸底座，拿起就走"],
      lift: {},
    },
    {
      id: "B",
      name: "拿着走的灯",
      strategy: "移动场景，从卧室到阳台",
      kicker: "无线，无开关",
      headline: "这盏灯，跟着你从卧室走到阳台。",
      body: "没有线，也没有开关，拿起来就亮。阳台看夜景，营地聊天，床边哄睡，一盏灯就够了。在{channel}看到它的人，大多先问续航。",
      cta: "加入预售名单",
      proof: ["IPX4 防泼溅，阳台可用", "300 克，单手可握", "挂绳与磁吸底座各一"],
      lift: { reach: 1.2, ctr: 1.12, conversion: 0.88 },
    },
    {
      id: "C",
      name: "给夜晚留一盏",
      strategy: "情感礼物，等你回家的人",
      kicker: "写给晚归的人",
      headline: "给在晚上等你的人，留一盏灯。",
      body: "送给晚归的家人，或者一个人住的朋友。{tone}的小礼物，一按就亮。",
      cta: "选作节日礼物",
      proof: ["附手写卡片位", "礼盒装，免费刻字", "7 天无理由退换"],
      lift: { reach: 0.84, ctr: 0.95, conversion: 1.3 },
    },
  ],
  recent: ["Brief 已导入：拾光无线夜灯", "受众洞察完成：3 个人群包", "渠道排期草稿：小红书与邮件"],
}

/* `floor` is the plate the photograph sits on until it has loaded; `radius` and `shadow` are the frame. */
type Stage = { bg: string; fg: string; sub: string; floor: string; radius: string; shadow: string }
const STAGES: Record<string, Stage> = {
  minimal: { bg: "#FFFFFF", fg: "#111418", sub: "#4B5560", floor: "#EEF0F2", radius: "10px", shadow: "0 26px 48px -30px rgba(17,20,24,.5)" },
  editorial: { bg: "#EEF1F4", fg: "#111418", sub: "#444E59", floor: "#DDE2E8", radius: "2px", shadow: "0 0 0 10px #EEF1F4, 0 0 0 11px #111418" },
  pop: { bg: "#FFC857", fg: "#111418", sub: "#2E2410", floor: "#F0B23C", radius: "0px", shadow: "10px 10px 0 #111418" },
  soft: { bg: "linear-gradient(170deg,#E9EEFF 0%,#FFF3E0 100%)", fg: "#111418", sub: "#444E59", floor: "#E6DCCB", radius: "28px", shadow: "0 34px 60px -32px rgba(120,84,30,.55)" },
}

/* One photograph per direction. Files are 1200x900 WebP, generated outside this page (PROVENANCE.md). */
const SCENES: Record<VariantId, { src: string; label: string; alt: string }> = {
  A: {
    src: "/model-assets/claude-sonnet-5.6/shiguang-bedside.webp",
    label: "睡前，洞石床头",
    alt: "拾光夜灯立在浅色洞石床头柜上，磨砂玻璃灯罩亮着柔和的暖白光，银色铝制底座，背景是有斜射光影的墙面。",
  },
  B: {
    src: "/model-assets/claude-sonnet-5.6/shiguang-portable.webp",
    label: "暮色，木质阳台",
    alt: "暮色中的木质阳台桌面上，拾光夜灯亮着暖黄的光，背后是栏杆和城市里渐次亮起的灯。",
  },
  C: {
    src: "/model-assets/claude-sonnet-5.6/shiguang-night.webp",
    label: "深夜，书卷与茶",
    alt: "深夜的木桌上，拾光夜灯亮着暖黄的光，旁边是一本翻开的书和一杯茶，背景是榻榻米与障子门。",
  },
}

const F = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111418]"

export default function ConceptBuilder() {
  const m = useStudio(spec)
  const failed = m.phase === "error"
  return (
    <div className={`${manrope.variable} cb-root min-h-screen bg-white text-[#111418]`} style={{ fontFamily: `var(--cb-sans), ${CJK}` }}>
      <style>{`
        .cb-root ::selection { background: #111418; color: #fff; }
        .cb-num { font-variant-numeric: tabular-nums; }
        .cb-serif { font-family: ${SERIF}; }
        .cb-halo, .cb-dim { transition: opacity 600ms cubic-bezier(.22,1,.36,1), transform 600ms cubic-bezier(.22,1,.36,1); }
        .cb-photo { transition: border-radius 600ms cubic-bezier(.22,1,.36,1), box-shadow 600ms cubic-bezier(.22,1,.36,1), background-color 600ms cubic-bezier(.22,1,.36,1); }
        .cb-shot { opacity: 0; transform: scale(1.025); transition: opacity 560ms cubic-bezier(.22,1,.36,1), transform 900ms cubic-bezier(.22,1,.36,1); }
        .cb-shot[data-on="true"] { opacity: 1; transform: none; }
        .cb-rise { animation: cb-rise 360ms cubic-bezier(.22,1,.36,1) both; }
        @keyframes cb-rise { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .cb-halo, .cb-dim, .cb-photo, .cb-shot { transition: none; } .cb-rise { animation: none; } .cb-line { transition: none !important; } }
      `}</style>

      <header className="border-b border-[#E4E7EB]">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-4 sm:px-8">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-5 gap-y-1">
            <p className="text-[20px] font-semibold tracking-tight">Muse</p>
            <p className="text-[13px] text-[#5B6470]">{m.modelName}，技能组合 {m.chain}</p>
          </div>
          <button
            type="button"
            onClick={m.generate}
            disabled={m.loading}
            className={`inline-flex h-11 min-w-[7.5rem] items-center justify-center gap-2 rounded-[10px] bg-[#111418] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#2A3038] active:bg-[#000] disabled:cursor-not-allowed disabled:opacity-50 ${F}`}
          >
            {m.loading ? <LoaderCircle className="size-4 motion-safe:animate-spin" strokeWidth={1.75} aria-hidden /> : failed ? <RotateCcw className="size-4" strokeWidth={1.75} aria-hidden /> : null}
            {m.loading ? "生成中" : failed ? "重试" : "Generate"}
          </button>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1360px] gap-x-14 gap-y-12 px-4 py-8 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_21.5rem]">
        <div className="min-w-0 space-y-12">
          <section aria-label="创意预览">
            <Stage m={m} />
            <div role="tablist" aria-label="创意方向" data-roving className="mt-6 grid grid-cols-3 gap-4">
              {VARIANT_IDS.map((id) => {
                const v = spec.variants.find((x) => x.id === id)!
                const on = m.variant === id
                return (
                  <button
                    key={id}
                    role="tab"
                    id={`cb-tab-${id}`}
                    aria-selected={on}
                    aria-controls="cb-stage"
                    tabIndex={on ? 0 : -1}
                    data-roving-item={id}
                    onClick={() => m.setVariant(id)}
                    onKeyDown={(e) => rovingKeys(e, VARIANT_IDS, m.variant, m.setVariant)}
                    className={`min-h-[3.75rem] min-w-0 border-t-2 pt-3 text-left transition-colors ${F} ${on ? "border-[#111418]" : "border-[#E4E7EB] hover:border-[#8A93A0]"}`}
                  >
                    <span className={`block text-[20px] font-light leading-none ${on ? "" : "text-[#5B6470]"}`}>{id}</span>
                    <span className={`mt-1.5 block break-words text-[14px] leading-5 ${on ? "font-semibold" : "text-[#5B6470]"}`}>{v.name}</span>
                  </button>
                )
              })}
            </div>
            <Feedback m={m} />
            <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-2 text-[14px]">
              <button type="button" onClick={m.save} disabled={m.loading} className={`inline-flex h-11 items-center gap-2 border-b border-[#111418] font-semibold hover:text-[#5B6470] disabled:cursor-not-allowed disabled:opacity-45 ${F}`}>
                <Save className="size-4" strokeWidth={1.75} aria-hidden /> Save
              </button>
              <button type="button" onClick={() => m.exportPack("md")} disabled={m.loading} className={`inline-flex h-11 items-center gap-2 border-b border-[#111418] font-semibold hover:text-[#5B6470] disabled:cursor-not-allowed disabled:opacity-45 ${F}`}>
                <Download className="size-4" strokeWidth={1.75} aria-hidden /> Export
              </button>
              <p className="text-[13px] text-[#5B6470]">{m.saveStatus === "saved" ? "已保存到本机" : m.saveStatus === "dirty" ? "有未保存的修改" : "尚未保存"}</p>
            </div>
          </section>

          <Forecast m={m} />
        </div>

        <aside className="min-w-0 space-y-9" aria-label="Brief 与设置">
          <BriefField m={m} />
          {CONTROL_KEYS.map((key) => (
            <fieldset key={key} className="min-w-0">
              <legend className="mb-1 text-[14px] font-semibold">{CONTROL_LABELS[key]}</legend>
              <div className="flex flex-wrap gap-x-1">
                {m.options[key].map((o) => (
                  <label key={o.id} className="relative min-w-0 cursor-pointer">
                    <input type="radio" name={`cb-${key}`} value={o.id} checked={m.settings[key] === o.id} onChange={() => m.setField(key, o.id)} className="peer sr-only" />
                    <span className="flex min-h-11 items-center border-b-2 border-transparent px-2 text-[14px] text-[#5B6470] transition-colors hover:text-[#111418] peer-checked:border-[#111418] peer-checked:font-semibold peer-checked:text-[#111418] peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-2 peer-focus-visible:outline-[#111418]">
                      {o.label}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[13px] text-[#5B6470]">
            <input type="checkbox" checked={m.failNext} onChange={(e) => m.setFailNext(e.target.checked)} className={`size-[18px] accent-[#111418] ${F}`} />
            <span>下次 Generate 模拟失败，查看错误与重试</span>
          </label>
          <section aria-labelledby="cb-log">
            <h2 id="cb-log" className="text-[14px] font-semibold">最近活动</h2>
            <ul className="mt-2 divide-y divide-[#E4E7EB] border-y border-[#E4E7EB]">
              {m.log.map((e) => (
                <li key={e.id} className="flex items-start justify-between gap-4 py-2.5 text-[13px] leading-5">
                  <span className={`min-w-0 break-words ${e.kind === "error" || e.kind === "check" ? "text-[#C2271B]" : ""}`}>{e.text}</span>
                  <span className="cb-num shrink-0 text-[#5B6470]">{e.at}</span>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </main>
    </div>
  )
}

function Stage({ m }: { m: Studio }) {
  const s = STAGES[m.rendered.style.id] ?? STAGES.minimal
  const r = m.rendered
  const max = Math.max(...VARIANT_IDS.map((id) => m.forecasts[id].reach))
  const scale = 0.55 + 0.45 * (m.forecast.reach / max)
  const scene = SCENES[m.variant]
  /* The stage shows the last generated draft; a style picked since then waits for the next Generate. */
  const pendingStyle = m.stale && !m.loading && m.live.style.id !== r.style.id
  return (
    <div id="cb-stage" role="tabpanel" aria-labelledby={`cb-tab-${m.variant}`} aria-busy={m.loading} className="relative overflow-hidden rounded-[14px]" style={{ background: s.bg, color: s.fg }}>
      <div className="grid items-center gap-8 px-6 py-10 sm:px-10 sm:py-12 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] xl:gap-10">
        <figure className="mx-auto w-full max-w-[34rem] min-w-0 xl:max-w-none">
          <div className="relative">
            {/* Halo: sized by the simulated Reach, pulled in and nearly off while a draft is being written. */}
            <div
              aria-hidden
              className="cb-halo pointer-events-none absolute -inset-[20%]"
              style={{
                background: "radial-gradient(closest-side, rgba(245,165,36,.5) 0%, rgba(245,165,36,.2) 58%, rgba(245,165,36,0) 100%)",
                opacity: m.loading ? 0.08 : 1,
                transform: `scale(${m.loading ? 0.5 : scale})`,
              }}
            />
            <div className="cb-photo relative aspect-[4/3] overflow-hidden" style={{ background: s.floor, borderRadius: s.radius, boxShadow: s.shadow }}>
              {VARIANT_IDS.map((id) => (
                /* eslint-disable-next-line @next/next/no-img-element -- Static export with images.unoptimized: the WebP files are already sized 1200x900. */
                <img
                  key={id}
                  src={SCENES[id].src}
                  alt={SCENES[id].alt}
                  width={1200}
                  height={900}
                  decoding="async"
                  fetchPriority={id === "A" ? "high" : "auto"}
                  aria-hidden={m.variant !== id}
                  data-on={m.variant === id}
                  className="cb-shot absolute inset-0 size-full object-cover"
                />
              ))}
              {/* Dark veil: the lamp goes out while generating. Opacity only. */}
              <div aria-hidden className="cb-dim pointer-events-none absolute inset-0 bg-[#0B0D10]" style={{ opacity: m.loading ? 0.52 : 0 }} />
            </div>
          </div>
          <figcaption className="relative mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[12px] leading-5" style={{ color: s.sub }}>
            <span className="min-w-0 break-words">场景 {m.variant}：{scene.label}。AI 生成的产品摄影，仅作概念展示。</span>
            <span className="min-w-0 break-words">
              视觉风格：{r.style.label}
              {pendingStyle ? `，生成后换为「${m.live.style.label}」` : ""}
            </span>
          </figcaption>
        </figure>
        <div key={`${m.variant}-${m.run}-${r.style.id}`} className="cb-rise relative min-w-0">
          <h1 className="max-w-[14em] break-words text-[2.1rem] font-light leading-[1.3] [text-wrap:balance] sm:text-[3rem] xl:text-[2.5rem]" style={r.style.id === "editorial" ? { fontFamily: SERIF, fontWeight: 600 } : undefined}>
            {m.loading ? "正在为新品写第 " + (m.run + 1) + " 稿" : r.headline}
          </h1>
          <p className="mt-5 max-w-[30em] break-words text-[16px] leading-8" style={{ color: s.sub }}>
            {m.loading ? `${m.stages[m.stage]}，第 ${m.stage + 1} 步，共 ${m.stages.length} 步。灯暗下来，写完会重新亮起。` : r.body}
          </p>
          {!m.loading ? (
            <>
              <ul className="mt-6 space-y-1 text-[14px]" style={{ color: s.fg }}>
                {r.proof.map((p) => (
                  <li key={p} className="min-w-0 break-words">{p}</li>
                ))}
              </ul>
              <p className="mt-8 inline-block max-w-full break-words border-b-2 pb-1 text-[16px] font-semibold" style={{ borderColor: s.fg }}>{r.cta}</p>
              <p className="mt-6 break-words text-[12px] leading-5" style={{ color: s.sub }}>
                {r.kicker}。{r.channel.label}，{r.channel.detail}。受众：{r.audience.label}。第 {m.run} 稿。照片外的光晕大小对应模拟 Reach。
              </p>
            </>
          ) : null}
        </div>
      </div>
      {m.loading ? (
        <div className="absolute inset-x-0 top-0 h-[3px] bg-black/10" role="status" aria-label="生成进度">
          <div className="cb-line h-full bg-[#111418] transition-[width] duration-500" style={{ width: `${((m.stage + 1) / m.stages.length) * 100}%` }} />
        </div>
      ) : null}
    </div>
  )
}

function Feedback({ m }: { m: Studio }) {
  return (
    <div aria-live="polite" className="mt-5 min-h-6 text-[14px]">
      {m.phase === "error" && m.error ? (
        <p role="alert" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[#C2271B]">
          <span className="flex min-w-0 items-start gap-2"><AlertCircle className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} aria-hidden /><span className="min-w-0 break-words">没有生成新稿。{m.error}当前显示第 {m.run} 稿。</span></span>
          <button type="button" onClick={m.retry} className={`inline-flex h-11 items-center gap-2 border-b border-[#C2271B] font-semibold ${F}`}><RotateCcw className="size-4" strokeWidth={1.75} aria-hidden /> 重试</button>
        </p>
      ) : m.notice ? (
        <p className={`flex items-start gap-2 ${m.notice.tone === "error" ? "text-[#C2271B]" : "text-[#111418]"}`}>
          {m.notice.tone === "success" ? <Check className="mt-0.5 size-4 shrink-0" strokeWidth={2} aria-hidden /> : m.notice.tone === "error" ? <AlertCircle className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} aria-hidden /> : null}
          <span className="min-w-0 break-words">{m.notice.text}</span>
        </p>
      ) : (
        <p className="text-[#5B6470]">{m.statusText}</p>
      )}
    </div>
  )
}

function Forecast({ m }: { m: Studio }) {
  const cols: { key: "reach" | "ctr" | "conversion"; name: string; fmt: (n: number) => string; range: (f: Forecast) => string }[] = [
    { key: "reach", name: "Reach", fmt: formatReach, range: (f) => `${formatReach(f.reachRange[0])} 至 ${formatReach(f.reachRange[1])}` },
    { key: "ctr", name: "CTR", fmt: (n) => formatPercent(n), range: (f) => `${formatPercent(f.ctrRange[0])} 至 ${formatPercent(f.ctrRange[1])}` },
    { key: "conversion", name: "Conversion", fmt: (n) => formatPercent(n), range: (f) => `${formatPercent(f.conversionRange[0])} 至 ${formatPercent(f.conversionRange[1])}` },
  ]
  return (
    <section aria-labelledby="cb-fc">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-[#E4E7EB] pb-3">
        <h2 id="cb-fc" className="text-[20px] font-semibold">方向 {m.variant} 的预测</h2>
        <p className="text-[13px] text-[#5B6470]">模拟数据，非真实投放结果</p>
      </div>
      <div className="grid gap-x-10 gap-y-8 pt-6 md:grid-cols-3">
        {cols.map((c) => (
          <div key={c.key} className="min-w-0">
            <p className="text-[14px] font-semibold">{c.name}</p>
            <p className="cb-num mt-1 text-[2.5rem] font-light leading-[1.1] sm:text-[3.5rem]">{c.fmt(m.forecast[c.key])}</p>
            <p className="cb-num mt-1 break-words text-[13px] text-[#5B6470]">区间 {c.range(m.forecast)}</p>
            <ul className="mt-4 space-y-1 border-t border-[#E4E7EB] pt-3 text-[13px]">
              {VARIANT_IDS.map((id) => (
                <li key={id} className="flex items-baseline justify-between gap-3">
                  <span className={id === m.variant ? "font-semibold" : "text-[#5B6470]"}>{id}{id === m.variant ? "，当前" : ""}</span>
                  <span className="cb-num">
                    <span className={id === m.variant ? "font-semibold" : ""}>{c.fmt(m.forecasts[id][c.key])}</span>
                    <span className="ml-3 inline-block w-14 text-right text-[#5B6470]">{id === "A" ? "基准" : formatDelta(m.forecasts[id][c.key], m.forecasts.A[c.key])}</span>
                  </span>
                </li>
              ))}
            </ul>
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
      <label htmlFor="cb-brief" className="text-[14px] font-semibold">Brief</label>
      <textarea
        id="cb-brief"
        rows={9}
        value={m.settings.brief}
        onChange={(e) => m.setField("brief", e.target.value)}
        onBlur={m.touchBrief}
        aria-invalid={bad}
        aria-describedby="cb-brief-note"
        className={`mt-2 w-full resize-y rounded-[10px] border bg-[#F6F7F8] p-3 text-[14px] leading-7 transition-colors hover:bg-[#F0F2F4] focus:bg-white ${F} ${bad ? "border-[#C2271B]" : "border-transparent"}`}
      />
      <div id="cb-brief-note" className="mt-1.5 flex items-start justify-between gap-3 text-[13px]">
        {bad ? <p role="alert" className="min-w-0 break-words text-[#C2271B]">{m.briefError}</p> : <p className="text-[#5B6470]">产品、受众、上线日期。</p>}
        <span className={`cb-num shrink-0 ${bad ? "text-[#C2271B]" : "text-[#5B6470]"}`}>{m.briefCount} / {BRIEF_MAX}</span>
      </div>
    </div>
  )
}
