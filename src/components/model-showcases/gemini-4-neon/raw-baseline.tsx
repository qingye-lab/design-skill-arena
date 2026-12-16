"use client"

import Link from "next/link"
import {
  AlertCircle,
  CheckCircle2,
  Download,
  History,
  Loader2,
  RefreshCw,
  Save,
  Sparkles,
  Trash2,
} from "lucide-react"

import {
  AUDIENCE_OPTIONS,
  CHANNEL_OPTIONS,
  MODEL_NAME,
  TONE_OPTIONS,
  VISUAL_STYLE_OPTIONS,
  type AudienceOption,
  type ChannelOption,
  type DirectionKey,
  type ToneOption,
  type VisualStyleOption,
  useMuseStudioController,
} from "./core"

const DIRECTION_KEYS: DirectionKey[] = ["A", "B", "C"]

export function RawBaselineShowcase() {
  const studio = useMuseStudioController({
    showcaseId: "raw-baseline",
    skillCombo: "none",
  })

  const {
    input,
    activeDirection,
    setActiveDirection,
    revision,
    status,
    validationError,
    generationError,
    simulateFailure,
    setSimulateFailure,
    actionFeedback,
    directions,
    currentDirection,
    records,
    updateField,
    runGenerate,
    retryGenerate,
    handleSave,
    handleExport,
    loadRecord,
    removeRecord,
  } = studio

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-base font-semibold text-slate-900 sm:text-lg">
                Muse · AI Campaign Studio
              </h1>
              <p className="text-xs text-slate-500">
                新品发布营销创意工作台 · 第 {revision} 轮方案
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-md bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
              模型：{MODEL_NAME}
            </span>
            <span className="rounded-md bg-indigo-50 px-2.5 py-1 font-medium text-indigo-700">
              技能组合：none（无技能基线）
            </span>
            <Link
              href="/"
              className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-slate-600 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              返回画廊
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {actionFeedback && (
          <div
            role="status"
            aria-live="polite"
            className="mb-4 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-800"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{actionFeedback}</span>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 左侧：Brief 与参数输入 */}
          <section
            aria-labelledby="raw-brief-heading"
            className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-4"
          >
            <div>
              <h2
                id="raw-brief-heading"
                className="text-sm font-semibold text-slate-900"
              >
                活动 Brief 与投放设定
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                输入新品卖点与发布节点，切换参数后生成 A / B / C 三套创意方向。
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="raw-brief-input"
                  className="text-xs font-medium text-slate-700"
                >
                  Campaign Brief
                </label>
                <span className="text-xs tabular-nums text-slate-400">
                  {input.brief.trim().length}/500
                </span>
              </div>
              <textarea
                id="raw-brief-input"
                rows={5}
                value={input.brief}
                onChange={(e) => updateField("brief", e.target.value)}
                placeholder="例如：新品核心卖点、上市日期、目标价格带与首发渠道..."
                aria-invalid={Boolean(validationError)}
                aria-describedby={validationError ? "raw-brief-error" : undefined}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus-visible:border-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/30"
              />
              {validationError && (
                <p
                  id="raw-brief-error"
                  role="alert"
                  className="flex items-start gap-1.5 text-xs text-rose-600"
                >
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{validationError}</span>
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="space-y-1.5">
                <label
                  htmlFor="raw-audience"
                  className="text-xs font-medium text-slate-700"
                >
                  目标受众
                </label>
                <select
                  id="raw-audience"
                  value={input.audience}
                  onChange={(e) =>
                    updateField("audience", e.target.value as AudienceOption)
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/30"
                >
                  {AUDIENCE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="raw-channel"
                  className="text-xs font-medium text-slate-700"
                >
                  核心渠道
                </label>
                <select
                  id="raw-channel"
                  value={input.channel}
                  onChange={(e) =>
                    updateField("channel", e.target.value as ChannelOption)
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/30"
                >
                  {CHANNEL_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-slate-700">
                  传播语气
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {TONE_OPTIONS.map((opt) => {
                    const selected = input.tone === opt
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => updateField("tone", opt as ToneOption)}
                        aria-pressed={selected}
                        className={`rounded-lg border px-2.5 py-2 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                          selected
                            ? "border-indigo-600 bg-indigo-50 font-medium text-indigo-700"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-slate-700">
                  视觉风格
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {VISUAL_STYLE_OPTIONS.map((opt) => {
                    const selected = input.visualStyle === opt
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          updateField("visualStyle", opt as VisualStyleOption)
                        }
                        aria-pressed={selected}
                        className={`rounded-lg border px-2.5 py-2 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                          selected
                            ? "border-indigo-600 bg-indigo-50 font-medium text-indigo-700"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-600">
                <input
                  type="checkbox"
                  checked={simulateFailure}
                  onChange={(e) => setSimulateFailure(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                />
                <span>下次 Generate 模拟网络异常（用于测试失败与重试）</span>
              </label>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => runGenerate()}
                disabled={status === "loading"}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>生成中…</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>Generate 生成方案</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                <span>Save</span>
              </button>

              <button
                type="button"
                onClick={() => handleExport("md")}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Export</span>
              </button>
            </div>

            {generationError && (
              <div
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <div className="space-y-2">
                    <p>{generationError}</p>
                    <button
                      type="button"
                      onClick={retryGenerate}
                      className="inline-flex items-center gap-1.5 rounded-md bg-rose-600 px-2.5 py-1.5 font-medium text-white hover:bg-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>保留输入并重试</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* 右侧：创意方向切换、主预览、模拟指标、历史记录 */}
          <div className="space-y-6 lg:col-span-8">
            {/* A/B/C 方向选择 */}
            <section
              aria-label="创意方向切换"
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-slate-900">
                  创意方向 A / B / C
                </h2>
                <span className="text-xs text-slate-500">
                  切换方向后主创意预览与模拟预测指标同步更新
                </span>
              </div>

              <div
                role="tablist"
                aria-label="A B C 创意方向"
                className="grid grid-cols-1 gap-3 sm:grid-cols-3"
              >
                {DIRECTION_KEYS.map((key) => {
                  const item = directions[key]
                  const selected = activeDirection === key
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveDirection(key)}
                      className={`rounded-lg border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                        selected
                          ? "border-indigo-600 bg-indigo-50/70"
                          : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`rounded px-1.5 py-0.5 text-xs font-semibold ${
                            selected
                              ? "bg-indigo-600 text-white"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          方向 {key}
                        </span>
                        <span className="text-xs tabular-nums text-slate-500">
                          CTR {item.metrics.ctr}
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-semibold text-slate-900">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">{item.angle}</p>
                    </button>
                  )
                })}
              </div>
            </section>

            {/* 主创意预览 */}
            <section
              aria-labelledby="raw-preview-heading"
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-4">
                <div>
                  <span className="inline-block rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                    主创意预览 · 方向 {currentDirection.key}
                  </span>
                  <h2
                    id="raw-preview-heading"
                    className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl"
                  >
                    {currentDirection.headline}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {currentDirection.subheadline}
                  </p>
                </div>
                <span className="rounded-md border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">
                  {currentDirection.tagline}
                </span>
              </div>

              {status === "loading" ? (
                <div className="my-5 space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-center gap-2 text-sm font-medium text-indigo-700">
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>正在基于最新 Brief 重算创意主视觉与投放指标…</span>
                  </div>
                  <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200" />
                  <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200" />
                </div>
              ) : (
                <div className="mt-4 space-y-4">
                  <div className="rounded-lg border border-slate-200 bg-gradient-to-br from-slate-900 to-indigo-950 p-5 text-white">
                    <p className="text-xs font-medium text-indigo-200">
                      {currentDirection.heroSceneTitle}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-100">
                      {currentDirection.heroSceneDescription}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {currentDirection.visualCues.map((cue) => (
                        <span
                          key={cue}
                          className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-slate-100"
                        >
                          {cue}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                      <h3 className="text-xs font-semibold text-slate-700">
                        核心文案与行动号召
                      </h3>
                      <p className="mt-2 text-sm font-medium text-slate-900">
                        {currentDirection.deliverables.hook}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        {currentDirection.deliverables.body}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded bg-indigo-600 px-2.5 py-1 font-medium text-white">
                          CTA：{currentDirection.deliverables.cta}
                        </span>
                      </div>
                    </div>

                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                      <h3 className="text-xs font-semibold text-slate-700">
                        分镜节奏与排期交付
                      </h3>
                      <ul className="mt-2 space-y-2 text-xs text-slate-700">
                        {currentDirection.storyboard.map((item) => (
                          <li
                            key={item.beat}
                            className="flex items-start justify-between gap-2 border-b border-slate-200/70 pb-1.5 last:border-b-0 last:pb-0"
                          >
                            <span>
                              <strong className="font-semibold text-slate-900">
                                {item.beat}：
                              </strong>
                              {item.visual}
                            </span>
                            <span className="shrink-0 tabular-nums text-slate-500">
                              {item.duration}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 text-xs text-slate-500">
                        排期：{currentDirection.deliverables.schedule}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* 模拟预测指标 */}
            <section
              aria-labelledby="raw-metrics-heading"
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2
                  id="raw-metrics-heading"
                  className="text-sm font-semibold text-slate-900"
                >
                  模拟预测指标（方向 {currentDirection.key}）
                </h2>
                <span className="rounded bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800">
                  模拟数据 · 非真实投放回传
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">Reach · 预估触达</p>
                  <p className="mt-1 text-2xl font-bold tabular-nums text-slate-900">
                    {currentDirection.metrics.reach}
                  </p>
                  <p className="mt-1 text-xs text-emerald-700">
                    {currentDirection.metrics.reachDelta}
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">CTR · 预估点击率</p>
                  <p className="mt-1 text-2xl font-bold tabular-nums text-slate-900">
                    {currentDirection.metrics.ctr}
                  </p>
                  <p className="mt-1 text-xs text-emerald-700">
                    {currentDirection.metrics.ctrDelta}
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">Conversion · 预估转化率</p>
                  <p className="mt-1 text-2xl font-bold tabular-nums text-slate-900">
                    {currentDirection.metrics.conversion}
                  </p>
                  <p className="mt-1 text-xs text-emerald-700">
                    {currentDirection.metrics.conversionDelta}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs text-slate-500">
                {currentDirection.metrics.simulationNote} ·{" "}
                {currentDirection.metrics.confidence}
              </p>
            </section>

            {/* 最近活动记录 */}
            <section
              aria-labelledby="raw-history-heading"
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <History className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  <h2
                    id="raw-history-heading"
                    className="text-sm font-semibold text-slate-900"
                  >
                    最近活动记录（本地保存）
                  </h2>
                </div>
                <span className="text-xs text-slate-500">
                  共 {records.length} 条记录
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {records.map((rec) => (
                  <div
                    key={rec.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-1 last:pb-0"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-slate-900">
                        {rec.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {rec.savedAtLabel} · {rec.channel} · Reach {rec.reach} / CTR{" "}
                        {rec.ctr} / Conversion {rec.conversion}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => loadRecord(rec)}
                        className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                      >
                        载入
                      </button>
                      <button
                        type="button"
                        onClick={() => removeRecord(rec.id)}
                        aria-label={`删除 ${rec.title}`}
                        className="rounded-md border border-slate-200 bg-white p-1.5 text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
