"use client"

import { AlertCircle, CheckCircle2, Download, Loader2, RotateCcw, Save } from "lucide-react"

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

const spec: StudioSpec = {
  showcaseId: "raw-baseline",
  product: "澜山茶事 · 冷泡乌龙气泡茶",
  tagline: "零糖零脂 · 12 小时低温冷泡 · 开罐即饮",
  launch: "3 月 18 日全国上市",
  brief:
    "澜山茶事将于 3 月 18 日上市「冷泡乌龙气泡茶」：12 小时低温冷泡，0 糖 0 脂，每罐 330ml，首发价 6.9 元。上市首月希望触达 25–35 岁的都市白领与健身人群，用「下午三点的清醒」建立品类认知。",
  audiences: [
    { id: "office", label: "都市白领 25–35", hint: "下午三点犯困", size: 480000, lift: { ctr: 1.05, conversion: 1.05 } },
    { id: "fitness", label: "健身与轻运动人群", hint: "控糖、关注成分", size: 210000, lift: { ctr: 1.12, conversion: 1.18 } },
    { id: "student", label: "高校学生", hint: "价格敏感，爱尝鲜", size: 360000, lift: { ctr: 0.95, conversion: 0.82 } },
  ],
  variants: [
    {
      id: "A",
      name: "清醒下午",
      strategy: "功能理性：零糖 + 冷泡工艺",
      kicker: "NEW · 冷泡乌龙气泡茶",
      headline: "下午三点，来一罐清醒。",
      body: "12 小时低温冷泡，乌龙的香气不涩口；气泡一开，困意退场。0 糖 0 脂，给{audience}的下午茶换一个选择。",
      cta: "3 月 18 日上市 · 预约首发",
      proof: ["12 小时低温冷泡，不加香精", "0 糖 0 脂 · 每罐仅 28 kcal", "首发价 6.9 元 / 330ml"],
      lift: {},
    },
    {
      id: "B",
      name: "开罐有声",
      strategy: "感官冲击：开罐声与气泡",
      kicker: "开罐 · 听见清醒",
      headline: "「啵」的一声，乌龙开始冒泡。",
      body: "把乌龙茶喝出汽水的痛快：细密气泡托着兰花香，一口提神。{tone}地告诉你，这是今年最爽的一罐。",
      cta: "领取 6.9 元首发券",
      proof: ["气泡 3.2 GV，爽口不刺喉", "兰花香型乌龙原叶", "首发赠限定开罐贴纸"],
      lift: { reach: 1.22, ctr: 1.14, conversion: 0.84 },
    },
    {
      id: "C",
      name: "会议前补给",
      strategy: "场景叙事：下午三点的会议",
      kicker: "写给每个下午三点的你",
      headline: "会议还有 40 分钟，先喝一罐。",
      body: "不用糖，也不用硬撑。一罐冷泡乌龙放进工位抽屉，下午的专注力就有了着落。适合{audience}。",
      cta: "加入工位补给计划",
      proof: ["整箱 24 罐，工位囤货装", "0 糖 0 脂，会前不负担", "企业团购 9 折起"],
      lift: { reach: 0.88, ctr: 0.92, conversion: 1.3 },
    },
  ],
  recent: ["Brief 已导入 · 澜山茶事春季上市", "受众洞察完成 · 3 个人群包", "渠道排期草稿 · 微信 + 小红书"],
}

const previewTheme: Record<string, string> = {
  minimal: "bg-white text-slate-900 border-slate-200",
  editorial: "bg-stone-100 text-stone-900 border-stone-300 font-serif",
  pop: "bg-yellow-300 text-black border-black",
  soft: "bg-gradient-to-br from-indigo-100 via-pink-50 to-amber-50 text-slate-900 border-indigo-100",
}

const ring =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"

export default function RawBaseline() {
  const m = useStudio(spec)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .rb-motion { animation: none !important; transition: none !important; }
        }
      `}</style>
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div className="min-w-0">
            <h1 className="text-xl font-semibold">Muse · AI Campaign Studio</h1>
            <p className="text-sm text-slate-500">为新品发布生成、对比并导出创意方向</p>
          </div>
          <dl className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <div className="flex gap-1.5">
              <dt className="text-slate-500">模型</dt>
              <dd className="font-medium">{m.modelName}</dd>
            </div>
            <div className="flex gap-1.5">
              <dt className="text-slate-500">技能组合</dt>
              <dd className="font-medium">{m.chain}</dd>
            </div>
          </dl>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[22rem_minmax(0,1fr)]">
        <section aria-labelledby="rb-brief" className="min-w-0 space-y-5 rounded-lg border border-slate-200 bg-white p-5">
          <h2 id="rb-brief" className="text-base font-semibold">Brief 与设置</h2>
          <BriefField m={m} />
          {CONTROL_KEYS.map((key) => (
            <SelectField key={key} m={m} control={key} />
          ))}
          <label className="flex items-start gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={m.failNext}
              onChange={(e) => m.setFailNext(e.target.checked)}
              className={`mt-0.5 size-4 ${ring}`}
            />
            <span>下次 Generate 模拟失败（用于查看错误与重试，输入会保留）</span>
          </label>
        </section>

        <div className="min-w-0 space-y-6">
          <section aria-labelledby="rb-preview" className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="rb-preview" className="text-base font-semibold">创意预览</h2>
              <Actions m={m} />
            </div>
            <Notice m={m} />
            <div
              role="tablist"
              aria-label="创意方向"
              data-roving
              className="mt-4 flex flex-wrap gap-2"
            >
              {VARIANT_IDS.map((id) => {
                const v = spec.variants.find((x) => x.id === id)!
                const active = m.variant === id
                return (
                  <button
                    key={id}
                    role="tab"
                    id={`rb-tab-${id}`}
                    aria-selected={active}
                    aria-controls="rb-panel"
                    tabIndex={active ? 0 : -1}
                    data-roving-item={id}
                    onClick={() => m.setVariant(id)}
                    onKeyDown={(e) => rovingKeys(e, VARIANT_IDS, m.variant, m.setVariant)}
                    className={`rounded-md border px-3 py-1.5 text-sm transition-colors ${ring} ${
                      active
                        ? "border-indigo-600 bg-indigo-600 text-white"
                        : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {id} · {v.name}
                  </button>
                )
              })}
            </div>
            <div role="tabpanel" id="rb-panel" aria-labelledby={`rb-tab-${m.variant}`} className="mt-4">
              <Preview m={m} />
            </div>
          </section>

          <section aria-labelledby="rb-forecast" className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="rb-forecast" className="text-base font-semibold">预测指标</h2>
              <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">模拟数据</span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <Metric label="Reach" value={formatReach(m.forecast.reach)} range={`${formatReach(m.forecast.reachRange[0])} – ${formatReach(m.forecast.reachRange[1])}`} delta={formatDelta(m.forecast.reach, m.forecasts.A.reach)} />
              <Metric label="CTR" value={formatPercent(m.forecast.ctr)} range={`${formatPercent(m.forecast.ctrRange[0])} – ${formatPercent(m.forecast.ctrRange[1])}`} delta={formatDelta(m.forecast.ctr, m.forecasts.A.ctr)} />
              <Metric label="Conversion" value={formatPercent(m.forecast.conversion)} range={`${formatPercent(m.forecast.conversionRange[0])} – ${formatPercent(m.forecast.conversionRange[1])}`} delta={formatDelta(m.forecast.conversion, m.forecasts.A.conversion)} />
            </div>
            <p className="mt-2 text-xs text-slate-500">涨跌幅相对方向 A；区间为模拟置信范围。</p>
            <ul className="mt-4 space-y-2">
              {VARIANT_IDS.map((id) => {
                const max = Math.max(...VARIANT_IDS.map((x) => m.forecasts[x].reach))
                return (
                  <li key={id} className="flex items-center gap-3 text-sm">
                    <span className="w-6 font-medium">{id}</span>
                    <span className="h-2.5 min-w-0 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <span
                        className={`rb-motion block h-full rounded-full transition-[width] duration-500 ${m.variant === id ? "bg-indigo-600" : "bg-slate-400"}`}
                        style={{ width: `${(m.forecasts[id].reach / max) * 100}%` }}
                      />
                    </span>
                    <span className="w-20 text-right tabular-nums text-slate-600">{formatReach(m.forecasts[id].reach)}</span>
                  </li>
                )
              })}
            </ul>
          </section>

          <section aria-labelledby="rb-activity" className="rounded-lg border border-slate-200 bg-white p-5">
            <h2 id="rb-activity" className="text-base font-semibold">最近活动</h2>
            <ul className="mt-3 divide-y divide-slate-100">
              {m.log.map((e) => (
                <li key={e.id} className="flex items-start justify-between gap-3 py-2 text-sm">
                  <span className={`min-w-0 break-words ${e.kind === "error" || e.kind === "check" ? "text-red-700" : ""}`}>{e.text}</span>
                  <span className="shrink-0 text-xs text-slate-500">{e.at}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  )
}

function BriefField({ m }: { m: Studio }) {
  const invalid = Boolean(m.briefError)
  return (
    <div>
      <label htmlFor="rb-brief-input" className="mb-1 block text-sm font-medium">Brief</label>
      <textarea
        id="rb-brief-input"
        rows={7}
        value={m.settings.brief}
        onChange={(e) => m.setField("brief", e.target.value)}
        onBlur={m.touchBrief}
        aria-invalid={invalid}
        aria-describedby="rb-brief-help"
        className={`w-full resize-y rounded-md border bg-white p-3 text-sm leading-6 ${ring} ${invalid ? "border-red-500" : "border-slate-300"}`}
      />
      <div id="rb-brief-help" className="mt-1 flex items-start justify-between gap-3 text-xs">
        {invalid ? (
          <p role="alert" className="flex min-w-0 items-start gap-1 text-red-700">
            <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden />
            <span className="min-w-0 break-words">{m.briefError}</span>
          </p>
        ) : (
          <p className="text-slate-500">写清产品、受众与上线节点。</p>
        )}
        <span className="shrink-0 tabular-nums text-slate-500">{m.briefCount} / {BRIEF_MAX}</span>
      </div>
    </div>
  )
}

function SelectField({ m, control }: { m: Studio; control: ControlKey }) {
  const id = `rb-${control}`
  const current = m.options[control].find((o) => o.id === m.settings[control])
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{CONTROL_LABELS[control]}</label>
      <select
        id={id}
        value={m.settings[control]}
        onChange={(e) => m.setField(control, e.target.value)}
        className={`w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm ${ring}`}
      >
        {m.options[control].map((o) => (
          <option key={o.id} value={o.id}>{o.label}</option>
        ))}
      </select>
      {current?.hint ? <p className="mt-1 text-xs text-slate-500">{current.hint}</p> : null}
    </div>
  )
}

function Actions({ m }: { m: Studio }) {
  const failed = m.phase === "error"
  const btn = `inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${ring}`
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={m.generate} disabled={m.loading} className={`${btn} bg-indigo-600 text-white hover:bg-indigo-700`}>
        {m.loading ? <Loader2 className="rb-motion size-4 animate-spin" aria-hidden /> : failed ? <RotateCcw className="size-4" aria-hidden /> : null}
        {m.loading ? "生成中…" : failed ? "重试" : "Generate"}
      </button>
      <button type="button" onClick={m.save} disabled={m.loading} className={`${btn} border border-slate-300 bg-white hover:bg-slate-100`}>
        <Save className="size-4" aria-hidden />
        Save
      </button>
      <button type="button" onClick={() => m.exportPack("md")} disabled={m.loading} className={`${btn} border border-slate-300 bg-white hover:bg-slate-100`}>
        <Download className="size-4" aria-hidden />
        Export
      </button>
      <span className="text-xs text-slate-500" aria-live="polite">
        {m.saveStatus === "saved" ? "已保存" : m.saveStatus === "dirty" ? "有未保存的修改" : "未保存"}
      </span>
    </div>
  )
}

function Notice({ m }: { m: Studio }) {
  return (
    <div aria-live="polite" className="mt-3 min-h-6 text-sm">
      {m.loading ? (
        <p className="flex items-center gap-2 text-slate-600">
          <Loader2 className="rb-motion size-4 animate-spin" aria-hidden />
          {m.statusText}（{m.stage + 1} / {m.stages.length}）
        </p>
      ) : m.phase === "error" && m.error ? (
        <p role="alert" className="flex items-start gap-2 rounded-md bg-red-50 p-2 text-red-800">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span className="min-w-0 break-words">{m.error}</span>
        </p>
      ) : m.notice ? (
        <p className={`flex items-start gap-2 ${m.notice.tone === "error" ? "text-red-700" : m.notice.tone === "success" ? "text-emerald-700" : "text-slate-600"}`}>
          {m.notice.tone === "success" ? <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden /> : null}
          <span className="min-w-0 break-words">{m.notice.text}</span>
        </p>
      ) : (
        <p className="text-slate-500">{m.statusText}</p>
      )}
    </div>
  )
}

function Preview({ m }: { m: Studio }) {
  const r = m.rendered
  return (
    <article
      aria-busy={m.loading}
      className={`rb-motion relative overflow-hidden rounded-lg border p-5 sm:p-7 ${previewTheme[r.style.id] ?? previewTheme.minimal} ${m.loading ? "opacity-60 motion-safe:animate-pulse" : ""}`}
    >
      <p className="text-xs font-medium uppercase tracking-wide opacity-70">{r.kicker}</p>
      <h3 className="mt-2 break-words text-2xl font-bold leading-tight sm:text-3xl">{r.headline}</h3>
      <p className="mt-3 max-w-prose break-words text-sm leading-7 sm:text-base">{r.body}</p>
      <ul className="mt-4 space-y-1 text-sm">
        {r.proof.map((p) => (
          <li key={p} className="flex gap-2">
            <span aria-hidden>•</span>
            <span className="min-w-0 break-words">{p}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 inline-block rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white">{r.cta}</p>
      <p className="mt-4 break-words text-xs opacity-70">
        {spec.product} · {spec.launch} · {r.channel.label}（{r.channel.detail}）· {r.audience.label}
      </p>
      <p className="mt-1 text-xs opacity-70">方向 {r.variant.id} · {r.variant.strategy} · 第 {m.run} 稿</p>
    </article>
  )
}

function Metric({ label, value, range, delta }: { label: string; value: string; range: string; delta: string }) {
  const zero = delta === "0.0%"
  return (
    <div className="min-w-0 rounded-md border border-slate-200 p-3">
      <p className="text-xs text-slate-500">{label}（模拟）</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
      <p className="mt-1 break-words text-xs text-slate-500">区间 {range}</p>
      <p className={`mt-1 text-xs font-medium ${zero ? "text-slate-500" : delta.startsWith("+") ? "text-emerald-700" : "text-red-700"}`}>
        {zero ? "基准" : `${delta} vs A`}
      </p>
    </div>
  )
}
