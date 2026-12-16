"use client"

import { Barlow_Condensed } from "next/font/google"
import { AlertTriangle, ArrowDown, Check, Download, LoaderCircle, RotateCcw, Save } from "lucide-react"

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
  type ControlKey,
  type Studio,
  type StudioSpec,
} from "./core"

/*
 * Design plan (frontend-design): the subject is a bicycle tail light, so the page borrows
 * the vocabulary of road signage instead of a SaaS dashboard. A/B/C are exits on one
 * gantry sign; the forecast sits on blue information signs; reach is compared on lanes.
 * Palette: concrete #DCDDD8, sign white #F7F8F5, expressway green #0B6B4C,
 * reflective yellow #F5C400, info blue #0A4C9A, asphalt #23262B, warning red #C8372D.
 * Type: Barlow Condensed for numerals and Latin (highway lettering), system CJK sans for text.
 * The one bold move is the gantry sign; everything else stays flat and quiet.
 */

const display = Barlow_Condensed({ subsets: ["latin"], weight: ["500", "600", "700"], display: "swap", variable: "--dl-num" })
const CJK = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC",system-ui,sans-serif'
const SERIF = '"Songti SC","Noto Serif CJK SC","Source Han Serif SC",serif'

const spec: StudioSpec = {
  showcaseId: "design-logic",
  product: "夜航 N1 智能骑行尾灯",
  tagline: "感知后方 150 米来车，自动切换警示闪烁",
  launch: "4 月 9 日开售",
  brief:
    "夜航 N1 是一盏会自己判断的自行车尾灯：毫米波雷达感知后方 150 米来车，自动从常亮切换为警示闪烁；40 小时续航，Type-C 快充，IPX6 防水，首发价 189 元，4 月 9 日开售。通勤骑行季开始前，让夜骑的人记住「被看见」这件事。",
  audiences: [
    { id: "commuter", label: "夜骑通勤者", hint: "每天 8 公里以上", size: 320000, lift: { ctr: 1.12, conversion: 1.2 } },
    { id: "road", label: "公路骑行爱好者", hint: "周末长距离", size: 180000, lift: { ctr: 1.08, conversion: 1.1 } },
    { id: "ebike", label: "电动车与共享单车骑行者", hint: "人群大、客单价低", size: 900000, lift: { ctr: 0.85, conversion: 0.7 } },
  ],
  variants: [
    {
      id: "A",
      name: "先替你看见",
      strategy: "安全理性：雷达感知与自动闪烁",
      kicker: "新品 夜航 N1",
      headline: "后方 150 米，它先替你看见。",
      body: "毫米波雷达持续感知身后来车，车一靠近，尾灯就从常亮切换为警示闪烁。你只管看前面的路，{audience}的每一次夜骑都多一层提醒。",
      cta: "预约首发价 189 元",
      proof: ["雷达感知距离 150 米", "常亮转闪烁响应 0.3 秒", "40 小时续航，Type-C 快充"],
      lift: {},
    },
    {
      id: "B",
      name: "把城市骑亮",
      strategy: "品牌声量：夜骑社群与打卡",
      kicker: "夜骑打卡季",
      headline: "今晚，把城市骑亮一点。",
      body: "每一盏夜航都会在地图上点亮一段路。在{channel}发出你的夜骑路线，和三万名骑友一起，把通勤路亮成一条线。",
      cta: "加入夜骑打卡季",
      proof: ["夜骑路线自动生成光迹海报", "累计 20 公里解锁限定灯罩", "首批 3,000 台带社群编号"],
      lift: { reach: 1.28, ctr: 1.15, conversion: 0.8 },
    },
    {
      id: "C",
      name: "平安到家",
      strategy: "情感叙事：有人在等你到家",
      kicker: "写给晚归的骑行者",
      headline: "有人在等你平安到家。",
      body: "最好的安全装备，是让家里的人也安心。夜航会把行程共享给家人，到家那一刻亮一下，替你说「我到了」。",
      cta: "为家人预约一盏",
      proof: ["到家自动共享状态", "家庭双灯套装立减 40 元", "7 天无理由退换，包邮"],
      lift: { reach: 0.84, ctr: 0.9, conversion: 1.34 },
    },
  ],
  recent: ["Brief 已导入：夜航 N1 开售", "受众洞察完成：3 个人群包", "渠道排期草稿：小红书与微信"],
}

type Theme = { board: string; edge: string; muted: string; accent: string; idle: string; ring: string; serif?: boolean }
const THEMES: Record<string, Theme> = {
  minimal: { board: "bg-[#0B6B4C] text-[#F7F8F5]", edge: "border-[#F7F8F5]/90", muted: "text-[#F7F8F5]/80", accent: "bg-[#F5C400] text-[#23262B]", idle: "border-[#F7F8F5]/50 hover:bg-[#F7F8F5]/10", ring: "focus-visible:outline-[#F5C400]" },
  editorial: { board: "bg-[#F7F8F5] text-[#23262B]", edge: "border-[#0B6B4C]", muted: "text-[#23262B]/75", accent: "bg-[#0B6B4C] text-[#F7F8F5]", idle: "border-[#23262B]/30 hover:bg-[#0B6B4C]/10", ring: "focus-visible:outline-[#0A4C9A]", serif: true },
  pop: { board: "bg-[#F5C400] text-[#23262B]", edge: "border-[#23262B]", muted: "text-[#23262B]/80", accent: "bg-[#23262B] text-[#F5C400]", idle: "border-[#23262B]/50 hover:bg-[#23262B]/10", ring: "focus-visible:outline-[#23262B]" },
  soft: { board: "bg-gradient-to-br from-[#0A4C9A] to-[#0B6B4C] text-[#F7F8F5]", edge: "border-[#F7F8F5]/85", muted: "text-[#F7F8F5]/85", accent: "bg-[#F5C400] text-[#23262B]", idle: "border-[#F7F8F5]/50 hover:bg-[#F7F8F5]/10", ring: "focus-visible:outline-[#F5C400]" },
}

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A4C9A]"

export default function DesignLogic() {
  const m = useStudio(spec)
  const t = THEMES[m.rendered.style.id] ?? THEMES.minimal

  return (
    <div className={`${display.variable} dl-cjk min-h-screen bg-[#DCDDD8] text-[#23262B]`}>
      <style>{`
        .dl-cjk { font-family: ${CJK}; }
        .dl-num { font-family: var(--dl-num), ${CJK}; }
        .dl-serif { font-family: ${SERIF}; }
        .dl-swap { animation: dl-swap 240ms ease-out both; }
        .dl-sheen { animation: dl-sheen 1100ms ease-out 1 both; }
        .dl-stud { animation: dl-stud 900ms ease-in-out infinite; }
        @keyframes dl-swap { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
        @keyframes dl-sheen { from { transform: translateX(-120%); } to { transform: translateX(220%); } }
        @keyframes dl-stud { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }
        .dl-lane { background-image: repeating-linear-gradient(90deg, #F7F8F5 0 18px, transparent 18px 36px); background-size: 100% 2px; background-repeat: no-repeat; background-position: 0 50%; }
        @media (prefers-reduced-motion: reduce) {
          .dl-swap, .dl-sheen, .dl-stud { animation: none !important; }
          .dl-bar { transition: none !important; }
        }
      `}</style>

      <header className="bg-[#23262B] text-[#F7F8F5]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-6 lg:px-10">
          <p className="min-w-0 text-base font-semibold">
            <span className={`dl-num text-xl font-bold`}>Muse</span>
            <span className="ml-2 text-sm font-normal text-[#F7F8F5]/75">AI Campaign Studio</span>
          </p>
          <p className="flex flex-wrap items-center gap-2 text-sm">
            <span className="rounded bg-[#F7F8F5] px-2 py-0.5 font-semibold text-[#23262B]">{m.modelName}</span>
            <span className="rounded border border-[#F7F8F5]/40 px-2 py-0.5">{m.chain}</span>
          </p>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1440px] gap-8 px-4 py-6 sm:px-6 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-10 lg:px-10 lg:py-9">
        <aside className="order-2 min-w-0 space-y-6 lg:order-1" aria-label="Brief 与设置">
          <BriefBlock m={m} />
          {CONTROL_KEYS.map((k) => (
            <Choice key={k} m={m} control={k} />
          ))}
          <label className="flex items-start gap-2 text-sm text-[#23262B]/80">
            <input type="checkbox" className={`mt-1 size-4 accent-[#0B6B4C] ${focus}`} checked={m.failNext} onChange={(e) => m.setFailNext(e.target.checked)} />
            <span>下次 Generate 模拟失败，用来查看错误与重试</span>
          </label>
        </aside>

        <div className="order-1 min-w-0 space-y-8 lg:order-2">
          <section aria-label="创意预览">
            <div className={`relative overflow-hidden rounded-[22px] p-2 shadow-[0_2px_0_#23262B33] ${t.board}`}>
              <div className={`relative rounded-[16px] border-2 ${t.edge} p-4 sm:p-7`}>
                <div role="tablist" aria-label="创意方向" data-roving className="grid grid-cols-3 gap-2 sm:gap-3">
                  {VARIANT_IDS.map((id) => {
                    const v = spec.variants.find((x) => x.id === id)!
                    const on = m.variant === id
                    return (
                      <button
                        key={id}
                        role="tab"
                        id={`dl-tab-${id}`}
                        aria-selected={on}
                        aria-controls="dl-panel"
                        tabIndex={on ? 0 : -1}
                        data-roving-item={id}
                        onClick={() => m.setVariant(id)}
                        onKeyDown={(e) => rovingKeys(e, VARIANT_IDS, m.variant, m.setVariant)}
                        className={`relative flex min-w-0 flex-col items-start gap-1 rounded-lg border-2 p-2 text-left transition-colors sm:flex-row sm:items-center sm:gap-3 sm:p-3 focus-visible:outline-2 focus-visible:outline-offset-2 ${t.ring} ${on ? `${t.edge} ${t.accent}` : t.idle}`}
                      >
                        <span className={`dl-num text-3xl font-bold leading-none sm:text-4xl`} aria-hidden>{id}</span>
                        <span className="min-w-0">
                          <span className="block text-[11px] leading-tight opacity-80 sm:text-xs">出口 {id}</span>
                          <span className="block break-words text-sm font-semibold leading-tight sm:text-base">{v.name}</span>
                        </span>
                        {on ? <ArrowDown className="absolute -bottom-[1.1rem] left-1/2 size-5 -translate-x-1/2 fill-current" aria-hidden /> : null}
                      </button>
                    )
                  })}
                </div>

                <div id="dl-panel" role="tabpanel" aria-labelledby={`dl-tab-${m.variant}`} aria-busy={m.loading} className="relative mt-7 min-h-[22rem] sm:mt-9">
                  <div key={`${m.variant}-${m.run}`} className={`dl-swap grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-10 ${m.loading ? "opacity-30" : ""}`}>
                    <div className="min-w-0">
                      <p className={`text-sm font-semibold ${t.muted}`}>{m.rendered.kicker}</p>
                      <h1 className={`mt-2 break-words text-[2.1rem] font-extrabold leading-[1.18] tracking-[0.04em] sm:text-5xl lg:text-[3.4rem] ${t.serif ? "dl-serif" : ""}`}>
                        {m.rendered.headline}
                      </h1>
                      <p className={`mt-4 max-w-[34em] break-words text-base leading-8 ${t.muted}`}>{m.rendered.body}</p>
                      <p className={`mt-6 inline-flex max-w-full items-center gap-3 rounded-lg px-4 py-3 text-base font-bold ${t.accent}`}>
                        <span className="break-words">{m.rendered.cta}</span>
                        <span className={`dl-num text-sm font-semibold opacity-80`}>{spec.launch}</span>
                      </p>
                    </div>
                    <ul className="min-w-0 space-y-2 self-end">
                      {m.rendered.proof.map((p) => (
                        <li key={p} className={`flex items-start gap-3 rounded-lg border ${t.edge} px-3 py-2.5 text-sm font-semibold`}>
                          <span className={`mt-1.5 size-2.5 shrink-0 rounded-sm ${t.accent}`} aria-hidden />
                          <span className="min-w-0 break-words">{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className={`mt-6 break-words text-xs leading-5 ${t.muted}`}>
                    {m.rendered.channel.label}，{m.rendered.channel.detail}。受众：{m.rendered.audience.label}。{m.rendered.variant.strategy}。
                  </p>
                  {m.stale && !m.loading ? (
                    <p className={`mt-1 inline-block rounded px-2 py-0.5 text-xs font-bold ${t.accent}`}>设置已改动，点击 Generate 更新预览</p>
                  ) : null}
                  {m.loading ? <Studs m={m} /> : null}
                  {m.phase === "error" ? <Fault m={m} /> : null}
                </div>
                {m.run > 0 ? <span key={m.run} className="dl-sheen pointer-events-none absolute inset-y-0 left-0 w-1/4 -skew-x-12 bg-white/20" aria-hidden /> : null}
              </div>
            </div>

            <Toolbar m={m} />
          </section>

          <section aria-labelledby="dl-forecast" className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="dl-forecast" className="text-lg font-bold">预测指标</h2>
              <p className="rounded bg-[#F5C400] px-2 py-0.5 text-xs font-bold">模拟数据，非真实投放结果</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <InfoSign name="Reach" value={formatReach(m.forecast.reach)} range={`${formatReach(m.forecast.reachRange[0])} 至 ${formatReach(m.forecast.reachRange[1])}`} delta={formatDelta(m.forecast.reach, m.forecasts.A.reach)} />
              <InfoSign name="CTR" value={formatPercent(m.forecast.ctr)} range={`${formatPercent(m.forecast.ctrRange[0])} 至 ${formatPercent(m.forecast.ctrRange[1])}`} delta={formatDelta(m.forecast.ctr, m.forecasts.A.ctr)} />
              <InfoSign name="Conversion" value={formatPercent(m.forecast.conversion)} range={`${formatPercent(m.forecast.conversionRange[0])} 至 ${formatPercent(m.forecast.conversionRange[1])}`} delta={formatDelta(m.forecast.conversion, m.forecasts.A.conversion)} />
            </div>
            <Lanes m={m} />
          </section>

          <section aria-labelledby="dl-log" className="max-w-2xl">
            <h2 id="dl-log" className="text-lg font-bold">最近活动</h2>
            <ul className="mt-2 divide-y divide-[#23262B]/15 border-y border-[#23262B]/15">
              {m.log.map((e) => (
                <li key={e.id} className="flex items-start justify-between gap-4 py-2.5 text-sm">
                  <span className={`min-w-0 break-words ${e.kind === "error" || e.kind === "check" ? "font-semibold text-[#C8372D]" : ""}`}>{e.text}</span>
                  <span className={`dl-num shrink-0 text-base text-[#23262B]/70`}>{e.at}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  )
}

function BriefBlock({ m }: { m: Studio }) {
  const bad = Boolean(m.briefError)
  return (
    <div>
      <label htmlFor="dl-brief" className="block text-base font-bold">Brief</label>
      <textarea
        id="dl-brief"
        rows={8}
        value={m.settings.brief}
        onChange={(e) => m.setField("brief", e.target.value)}
        onBlur={m.touchBrief}
        aria-invalid={bad}
        aria-describedby="dl-brief-note"
        className={`mt-2 w-full resize-y rounded-lg border-2 bg-[#F7F8F5] p-3 text-[15px] leading-7 ${focus} ${bad ? "border-[#C8372D]" : "border-[#23262B]/25"}`}
      />
      <div id="dl-brief-note" className="mt-1.5 flex items-start justify-between gap-3 text-sm">
        {bad ? (
          <p role="alert" className="min-w-0 break-words font-semibold text-[#C8372D]">{m.briefError}</p>
        ) : (
          <p className="text-[#23262B]/70">写清产品、受众和上线日期。</p>
        )}
        <span className={`dl-num shrink-0 text-base ${bad ? "text-[#C8372D]" : "text-[#23262B]/70"}`}>{m.briefCount} / {BRIEF_MAX}</span>
      </div>
    </div>
  )
}

function Choice({ m, control }: { m: Studio; control: ControlKey }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-base font-bold">{CONTROL_LABELS[control]}</legend>
      <div className="flex flex-wrap gap-2">
        {m.options[control].map((o) => (
          <label key={o.id} className="relative min-w-0">
            <input type="radio" name={`dl-${control}`} value={o.id} checked={m.settings[control] === o.id} onChange={() => m.setField(control, o.id)} className="peer sr-only" />
            <span className="block rounded-lg border-2 border-[#23262B]/25 bg-[#F7F8F5] px-3 py-1.5 text-sm font-medium transition-colors hover:border-[#0B6B4C] peer-checked:border-[#0B6B4C] peer-checked:bg-[#0B6B4C] peer-checked:text-[#F7F8F5] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#0A4C9A]">
              {o.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Toolbar({ m }: { m: Studio }) {
  const failed = m.phase === "error"
  const base = `inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${focus}`
  return (
    <div className="mt-5 flex flex-wrap items-center gap-3">
      <button type="button" onClick={m.generate} disabled={m.loading} className={`${base} bg-[#F5C400] hover:bg-[#E3B500]`}>
        {m.loading ? <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden /> : failed ? <RotateCcw className="size-4" aria-hidden /> : null}
        {m.loading ? "生成中" : failed ? "重试" : "Generate"}
      </button>
      <button type="button" onClick={m.save} disabled={m.loading} className={`${base} border-2 border-[#23262B] hover:bg-[#23262B] hover:text-[#F7F8F5]`}>
        <Save className="size-4" aria-hidden /> Save
      </button>
      <button type="button" onClick={() => m.exportPack("md")} disabled={m.loading} className={`${base} border-2 border-[#23262B] hover:bg-[#23262B] hover:text-[#F7F8F5]`}>
        <Download className="size-4" aria-hidden /> Export
      </button>
      <p aria-live="polite" className="min-w-0 flex-1 basis-56 text-sm">
        {m.notice ? (
          <span className={`inline-flex items-start gap-1.5 break-words font-semibold ${m.notice.tone === "error" ? "text-[#C8372D]" : "text-[#0B6B4C]"}`}>
            {m.notice.tone === "success" ? <Check className="mt-0.5 size-4 shrink-0" aria-hidden /> : null}
            {m.notice.text}
          </span>
        ) : (
          <span className="text-[#23262B]/75">
            {m.statusText}
            {m.saveStatus === "dirty" ? "，有未保存的修改" : ""}
          </span>
        )}
      </p>
    </div>
  )
}

function Studs({ m }: { m: Studio }) {
  return (
    <div role="status" className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center">
      <div className="flex gap-3" aria-hidden>
        {m.stages.map((_, i) => (
          <span key={i} className={`size-5 rounded-full border-2 border-current ${i <= m.stage ? "dl-stud bg-[#F5C400]" : "opacity-40"}`} />
        ))}
      </div>
      <p className="text-lg font-bold">{m.stages[m.stage]}</p>
      <p className="text-sm opacity-80">第 {m.stage + 1} 步，共 {m.stages.length} 步</p>
    </div>
  )
}

function Fault({ m }: { m: Studio }) {
  return (
    <div role="alert" className="absolute inset-0 flex items-center justify-center bg-black/35 p-3">
      <div className="flex max-w-md items-start gap-3 rounded-xl border-2 border-[#F7F8F5] bg-[#C8372D] p-4 text-[#F7F8F5]">
        <AlertTriangle className="mt-0.5 size-6 shrink-0" aria-hidden />
        <div className="min-w-0">
          <p className="font-bold">前方施工，生成中断</p>
          <p className="mt-1 break-words text-sm leading-6">{m.error}</p>
          <button type="button" onClick={m.retry} className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#F7F8F5] px-3 py-1.5 text-sm font-bold text-[#C8372D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F8F5]">
            <RotateCcw className="size-4" aria-hidden /> 重试
          </button>
        </div>
      </div>
    </div>
  )
}

function InfoSign({ name, value, range, delta }: { name: string; value: string; range: string; delta: string }) {
  const base = delta === "0.0%"
  return (
    <div className="min-w-0 rounded-2xl bg-[#0A4C9A] p-1.5 text-[#F7F8F5]">
      <div className="rounded-xl border-2 border-[#F7F8F5]/90 px-4 py-3">
        <p className="text-sm font-bold">{name}</p>
        <p className={`dl-num mt-1 text-5xl font-bold leading-none tabular-nums`}>{value}</p>
        <p className="mt-2 break-words text-xs text-[#F7F8F5]/85">模拟区间 {range}</p>
        <p className="mt-0.5 text-xs font-bold text-[#F5C400]">{base ? "方向 A，作为基准" : `相对方向 A ${delta}`}</p>
      </div>
    </div>
  )
}

function Lanes({ m }: { m: Studio }) {
  const max = Math.max(...VARIANT_IDS.map((id) => m.forecasts[id].reach))
  return (
    <div className="rounded-2xl bg-[#23262B] p-3 text-[#F7F8F5]">
      <p className="px-1 pb-2 text-sm font-bold">三个方向的 Reach，按车道比较</p>
      <ul className="space-y-2">
        {VARIANT_IDS.map((id) => {
          const f = m.forecasts[id]
          const on = id === m.variant
          return (
            <li key={id}>
              <button
                type="button"
                onClick={() => m.setVariant(id)}
                aria-pressed={on}
                aria-label={`选择方向 ${id}，Reach ${formatReach(f.reach)}`}
                className={`dl-lane relative grid w-full min-w-0 grid-cols-[2.25rem_minmax(0,1fr)_4.75rem] items-center gap-3 rounded-lg px-2 py-2.5 text-left ${focus} focus-visible:outline-[#F5C400] ${on ? "bg-[#3A3E44]" : "hover:bg-[#2F3338]"}`}
              >
                <span className={`dl-num grid size-9 place-items-center rounded-full text-xl font-bold ${on ? "bg-[#F5C400] text-[#23262B]" : "bg-[#F7F8F5]/15"}`}>{id}</span>
                <span className="relative block h-3 min-w-0 rounded-full">
                  <span className={`dl-bar absolute inset-y-0 left-0 rounded-full transition-[width] duration-500 ${on ? "bg-[#F5C400]" : "bg-[#F7F8F5]/70"}`} style={{ width: `${Math.max(8, (f.reach / max) * 100)}%` }} />
                </span>
                <span className={`dl-num text-right text-xl font-semibold tabular-nums`}>{formatReach(f.reach)}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
