"use client"

import Link from "next/link"
import {
  AlertCircle,
  BookmarkCheck,
  Check,
  Download,
  FileText,
  History,
  Layers,
  RotateCcw,
  Save,
  SlidersHorizontal,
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

export function ImpeccableFullFlowShowcase() {
  const studio = useMuseStudioController({
    showcaseId: "impeccable-full-flow",
    skillCombo: "impeccable",
  })

  const {
    input,
    appliedInput,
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

  const isBriefDirty = input.brief.trim() !== appliedInput.brief.trim()

  return (
    <div
      className="flex min-h-screen w-full flex-col bg-white text-[#141923] selection:bg-[#0E6BA8]/15 selection:text-[#083B5E]"
      style={{
        fontFamily:
          '"PingFang SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      {/* 顶栏 Operate 工具条：固定清晰结构，零装饰动效 */}
      <header className="sticky top-0 z-20 border-b border-[#DFE4EC] bg-[#F7F8FA]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-5">
          <div className="flex min-w-0 flex-wrap items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0E6BA8] text-white">
              <Layers className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-sm font-semibold tracking-[-0.01em] text-[#141923]">
                Muse · AI Campaign Studio
              </h1>
            </div>
            <span className="rounded-full border border-[#D4DCE7] bg-white px-2.5 py-0.5 text-xs font-medium text-[#374254]">
              {MODEL_NAME}
            </span>
            <span className="rounded-full border border-[#BFD9EA] bg-[#EAF4FB] px-2.5 py-0.5 text-xs font-medium text-[#0B5180]">
              impeccable（Operate）
            </span>
            <span className="text-xs tabular-nums text-[#556174]">
              第 {revision} 轮
            </span>
          </div>

          {/* 顶部核心操作组：方向切换 + 保存 + 导出 + 返回 */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label="切换创意方向"
              className="inline-flex items-center rounded-lg border border-[#D4DCE7] bg-[#ECEFF4] p-0.5"
            >
              {DIRECTION_KEYS.map((key) => {
                const selected = activeDirection === key
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveDirection(key)}
                    className={`min-h-8 rounded-md px-3 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6BA8] ${
                      selected
                        ? "bg-white text-[#0B5180] shadow-[0_1px_2px_rgba(16,24,40,0.08)]"
                        : "text-[#4D5A6E] hover:text-[#141923]"
                    }`}
                  >
                    方向 {key}
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={handleSave}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#CED6E2] bg-white px-3 text-xs font-medium text-[#1F2937] transition-colors duration-150 hover:bg-[#F2F4F8] active:bg-[#E7ECF3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6BA8]"
            >
              <Save className="h-3.5 w-3.5 text-[#4D5A6E]" aria-hidden="true" />
              <span>Save 保存</span>
            </button>

            <button
              type="button"
              onClick={() => handleExport("md")}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#CED6E2] bg-white px-3 text-xs font-medium text-[#1F2937] transition-colors duration-150 hover:bg-[#F2F4F8] active:bg-[#E7ECF3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6BA8]"
            >
              <Download className="h-3.5 w-3.5 text-[#4D5A6E]" aria-hidden="true" />
              <span>Export 导出</span>
            </button>

            <Link
              href="/"
              className="inline-flex min-h-9 items-center rounded-lg px-2.5 text-xs font-medium text-[#4D5A6E] transition-colors duration-150 hover:bg-[#EAEFF5] hover:text-[#141923] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6BA8]"
            >
              返回画廊
            </Link>
          </div>
        </div>
      </header>

      {/* 全局内联状态条（仅在产生操作确认时呈现，不遮挡工作区） */}
      {actionFeedback && (
        <div
          role="status"
          aria-live="polite"
          className="border-b border-[#BCE1CC] bg-[#EDF8F2] px-4 py-2 text-xs font-medium text-[#115936] sm:px-5"
        >
          <div className="mx-auto flex max-w-[1440px] items-center gap-2">
            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{actionFeedback}</span>
          </div>
        </div>
      )}

      {/* 三栏 Operate 工作台：左参数检视轨 + 中央主创意稿面 + 右模拟指标与活动记录轨 */}
      <main className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 lg:grid-cols-[316px_minmax(0,1fr)_324px]">
        {/* 左栏：Brief 与活动参数 */}
        <section
          aria-labelledby="imp-params-heading"
          className="min-w-0 border-b border-[#DFE4EC] bg-[#F3F5F8] p-4 sm:p-5 lg:border-b-0 lg:border-r"
        >
          <div className="flex items-center justify-between gap-2 pb-3.5">
            <div className="flex items-center gap-2">
              <SlidersHorizontal
                className="h-4 w-4 text-[#4D5A6E]"
                aria-hidden="true"
              />
              <h2
                id="imp-params-heading"
                className="text-sm font-semibold text-[#141923]"
              >
                活动 Brief 与参数
              </h2>
            </div>
            {isBriefDirty && (
              <span className="rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[11px] font-medium text-[#854D0E]">
                待生成同步
              </span>
            )}
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="imp-brief"
                  className="text-xs font-medium text-[#2A3444]"
                >
                  Campaign Brief
                </label>
                <span className="text-xs tabular-nums text-[#5A677A]">
                  {input.brief.trim().length}/500
                </span>
              </div>
              <textarea
                id="imp-brief"
                rows={5}
                value={input.brief}
                onChange={(e) => updateField("brief", e.target.value)}
                aria-invalid={Boolean(validationError)}
                aria-describedby={validationError ? "imp-brief-err" : undefined}
                placeholder="填写产品核心卖点、上市节点与预期受众"
                className={`w-full rounded-lg border bg-white px-3 py-2 text-sm leading-relaxed text-[#141923] caret-[#0E6BA8] placeholder:text-[#758296] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6BA8] ${
                  validationError
                    ? "border-[#C4322B] bg-[#FFF8F8]"
                    : "border-[#CBD3E0] hover:border-[#9FAAC0]"
                }`}
              />
              {validationError && (
                <p
                  id="imp-brief-err"
                  role="alert"
                  className="flex items-start gap-1.5 text-xs text-[#B42318]"
                >
                  <AlertCircle
                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{validationError}</span>
                </p>
              )}
            </div>

            <div className="space-y-3 border-t border-[#DFE4EC] pt-4">
              <div className="space-y-1">
                <label
                  htmlFor="imp-audience"
                  className="block text-xs font-medium text-[#2A3444]"
                >
                  目标受众
                </label>
                <select
                  id="imp-audience"
                  value={input.audience}
                  onChange={(e) =>
                    updateField("audience", e.target.value as AudienceOption)
                  }
                  className="h-9 w-full rounded-lg border border-[#CBD3E0] bg-white px-2.5 text-xs text-[#141923] transition-colors duration-150 hover:border-[#9FAAC0] focus-visible:border-[#0E6BA8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6BA8]"
                >
                  {AUDIENCE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="imp-channel"
                  className="block text-xs font-medium text-[#2A3444]"
                >
                  投放渠道
                </label>
                <select
                  id="imp-channel"
                  value={input.channel}
                  onChange={(e) =>
                    updateField("channel", e.target.value as ChannelOption)
                  }
                  className="h-9 w-full rounded-lg border border-[#CBD3E0] bg-white px-2.5 text-xs text-[#141923] transition-colors duration-150 hover:border-[#9FAAC0] focus-visible:border-[#0E6BA8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6BA8]"
                >
                  {CHANNEL_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset className="space-y-1.5">
                <legend className="text-xs font-medium text-[#2A3444]">
                  传播语气
                </legend>
                <div className="space-y-1.5">
                  {TONE_OPTIONS.map((opt) => {
                    const selected = input.tone === opt
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => updateField("tone", opt as ToneOption)}
                        aria-pressed={selected}
                        className={`flex min-h-9 w-full items-center justify-between rounded-lg border px-3 text-left text-xs transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6BA8] ${
                          selected
                            ? "border-[#0E6BA8] bg-[#EAF4FB] font-medium text-[#0B5180]"
                            : "border-[#D6DDE8] bg-white text-[#3F4B5E] hover:border-[#AAB6C9] hover:text-[#141923]"
                        }`}
                      >
                        <span>{opt}</span>
                        {selected && (
                          <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <fieldset className="space-y-1.5">
                <legend className="text-xs font-medium text-[#2A3444]">
                  视觉风格
                </legend>
                <div className="grid grid-cols-2 gap-1.5">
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
                        className={`min-h-9 rounded-lg border px-2.5 text-left text-xs transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6BA8] ${
                          selected
                            ? "border-[#0E6BA8] bg-[#0E6BA8] font-medium text-white"
                            : "border-[#D6DDE8] bg-white text-[#3F4B5E] hover:border-[#AAB6C9] hover:text-[#141923]"
                        }`}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
              </fieldset>
            </div>

            <div className="space-y-3 border-t border-[#DFE4EC] pt-4">
              <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-[#D9E0EA] bg-white px-3 py-2 text-xs text-[#455164]">
                <input
                  type="checkbox"
                  checked={simulateFailure}
                  onChange={(e) => setSimulateFailure(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#B8C3D4] accent-[#0E6BA8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6BA8]"
                />
                <span>模拟下次生成失败（保留输入以验证错误与重试状态）</span>
              </label>

              <button
                type="button"
                onClick={() => runGenerate()}
                disabled={status === "loading"}
                className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#0E6BA8] px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0B578A] active:bg-[#094772] disabled:cursor-not-allowed disabled:bg-[#7FAECF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6BA8] focus-visible:ring-offset-2"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>
                  {status === "loading" ? "正在生成方向…" : "Generate 生成方案"}
                </span>
              </button>

              {generationError && (
                <div
                  role="alert"
                  className="rounded-lg border border-[#F0B4AE] bg-[#FEF3F2] p-3 text-xs leading-relaxed text-[#912018]"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D92D20]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 space-y-2">
                      <p className="font-semibold">生成未完成</p>
                      <p>{generationError}</p>
                      <button
                        type="button"
                        onClick={retryGenerate}
                        className="inline-flex min-h-8 items-center gap-1.5 rounded-md bg-[#B42318] px-2.5 text-xs font-medium text-white transition-colors hover:bg-[#912018] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B42318] focus-visible:ring-offset-1"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>重试生成</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 中央工作画布：主创意方向预览（Operate 模式加载态采用几何对齐骨架，无嵌套卡片） */}
        <section
          aria-labelledby="imp-canvas-title"
          className="min-w-0 border-b border-[#DFE4EC] bg-white lg:border-b-0 lg:border-r"
        >
          {/* 方向概览切换条 */}
          <div className="grid grid-cols-3 border-b border-[#DFE4EC] bg-[#FAFBFD]">
            {DIRECTION_KEYS.map((key) => {
              const item = directions[key]
              const selected = activeDirection === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveDirection(key)}
                  aria-pressed={selected}
                  className={`border-r border-[#DFE4EC] px-3 py-3 text-left transition-colors duration-150 last:border-r-0 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0E6BA8] sm:px-4 ${
                    selected
                      ? "bg-[#EAF4FB] text-[#083B5E]"
                      : "bg-transparent text-[#455164] hover:bg-[#F2F5F9]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-semibold">方向 {key}</span>
                    <span className="text-[11px] tabular-nums text-[#556174]">
                      {item.metrics.reach}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs font-medium">{item.title}</p>
                </button>
              )
            })}
          </div>

          {status === "loading" ? (
            /* Operate 规范：使用几何匹配的骨架屏而非内容正中的孤立旋转图标 */
            <div
              aria-busy="true"
              aria-label="正在刷新创意方向与预览内容"
              className="space-y-6 p-5 sm:p-6"
            >
              <div className="space-y-2.5">
                <div className="h-5 w-32 animate-pulse rounded bg-[#E8EDF4]" />
                <div className="h-7 w-4/5 animate-pulse rounded bg-[#E8EDF4]" />
                <div className="h-4 w-3/4 animate-pulse rounded bg-[#EEF2F7]" />
              </div>
              <div className="h-44 w-full animate-pulse rounded-xl bg-[#E8EDF4]" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="h-32 animate-pulse rounded-xl bg-[#EEF2F7]" />
                <div className="h-32 animate-pulse rounded-xl bg-[#EEF2F7]" />
              </div>
            </div>
          ) : (
            <div className="divide-y divide-[#EAEFF5]">
              {/* 主标题与核心视觉构图 */}
              <div className="space-y-4 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#EAF4FB] px-2.5 py-0.5 text-xs font-medium text-[#0B5180]">
                    方向 {currentDirection.key} · {currentDirection.angle}
                  </span>
                  <span className="text-xs text-[#556174]">
                    {currentDirection.tagline}
                  </span>
                </div>

                <h2
                  id="imp-canvas-title"
                  className="text-balance text-xl font-semibold leading-snug tracking-[-0.02em] text-[#141923] sm:text-2xl"
                >
                  {currentDirection.headline}
                </h2>

                <p className="max-w-[68ch] text-sm leading-relaxed text-[#455164]">
                  {currentDirection.subheadline}
                </p>

                {/* 主视觉场景规格区（克制深青墨底，高对比度次要色使用同色系调亮而非灰） */}
                <div className="rounded-xl bg-[#102636] p-5 text-white">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#A4D2F0]">
                      {currentDirection.heroSceneTitle}
                    </p>
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] text-[#D7ECFA]">
                      {appliedInput.visualStyle}
                    </span>
                  </div>
                  <p className="mt-2.5 max-w-[66ch] text-sm leading-relaxed text-[#E3F1FB]">
                    {currentDirection.heroSceneDescription}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {currentDirection.visualCues.map((cue) => (
                      <span
                        key={cue}
                        className="rounded-full border border-[#72B2DC]/30 bg-[#1B3A50] px-2.5 py-1 text-xs text-[#D7ECFA]"
                      >
                        {cue}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 渠道文案与发布排期 */}
              <div className="space-y-3 p-5 sm:p-6">
                <div className="flex items-center gap-2">
                  <FileText
                    className="h-4 w-4 text-[#4D5A6E]"
                    aria-hidden="true"
                  />
                  <h3 className="text-sm font-semibold text-[#141923]">
                    渠道文案与行动号召
                  </h3>
                </div>
                <p className="text-sm font-medium text-[#0B5180]">
                  {currentDirection.deliverables.hook}
                </p>
                <p className="max-w-[68ch] text-sm leading-relaxed text-[#3F4B5E]">
                  {currentDirection.deliverables.body}
                </p>
                <dl className="grid grid-cols-1 gap-3 pt-2 text-xs sm:grid-cols-3">
                  <div className="rounded-lg bg-[#F7F8FA] p-3">
                    <dt className="text-[#556174]">核心 CTA</dt>
                    <dd className="mt-1 font-medium text-[#141923]">
                      {currentDirection.deliverables.cta}
                    </dd>
                  </div>
                  <div className="rounded-lg bg-[#F7F8FA] p-3">
                    <dt className="text-[#556174]">交付形态</dt>
                    <dd className="mt-1 font-medium text-[#141923]">
                      {currentDirection.deliverables.format}
                    </dd>
                  </div>
                  <div className="rounded-lg bg-[#F7F8FA] p-3">
                    <dt className="text-[#556174]">首发节奏</dt>
                    <dd className="mt-1 font-medium text-[#141923]">
                      {currentDirection.deliverables.schedule}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* 分镜结构列表 */}
              <div className="space-y-3 p-5 sm:p-6">
                <h3 className="text-sm font-semibold text-[#141923]">
                  视频分镜时间轴
                </h3>
                <ol className="divide-y divide-[#EAEFF5] rounded-xl border border-[#DFE4EC]">
                  {currentDirection.storyboard.map((step) => (
                    <li
                      key={step.beat}
                      className="flex items-start justify-between gap-3 px-4 py-3 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-[#141923]">{step.beat}</p>
                        <p className="mt-0.5 text-[#455164]">{step.visual}</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#EFF3F8] px-2.5 py-0.5 tabular-nums font-medium text-[#374254]">
                        {step.duration}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </section>

        {/* 右栏：模拟预测遥测面板 + 最近活动记录 */}
        <aside className="min-w-0 divide-y divide-[#DFE4EC] bg-[#F7F8FA]">
          {/* 模拟预测指标 */}
          <section aria-labelledby="imp-metrics-heading" className="space-y-4 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <h2
                id="imp-metrics-heading"
                className="text-sm font-semibold text-[#141923]"
              >
                预测指标（方向 {currentDirection.key}）
              </h2>
              <span className="rounded-full border border-[#EED39A] bg-[#FEF9EC] px-2 py-0.5 text-[11px] font-medium text-[#854D0E]">
                模拟数据
              </span>
            </div>

            {status === "loading" ? (
              <div className="space-y-2.5">
                <div className="h-16 animate-pulse rounded-lg bg-[#E6ECF3]" />
                <div className="h-16 animate-pulse rounded-lg bg-[#E6ECF3]" />
                <div className="h-16 animate-pulse rounded-lg bg-[#E6ECF3]" />
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="rounded-lg border border-[#DFE4EC] bg-white p-3.5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-[#556174]">Reach 预估触达</span>
                    <span className="text-xs font-medium text-[#0F6E43]">
                      {currentDirection.metrics.reachDelta}
                    </span>
                  </div>
                  <p className="mt-1 text-xl font-semibold tabular-nums tracking-[-0.02em] text-[#141923]">
                    {currentDirection.metrics.reach}
                  </p>
                </div>

                <div className="rounded-lg border border-[#DFE4EC] bg-white p-3.5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-[#556174]">CTR 预估点击率</span>
                    <span className="text-xs font-medium text-[#0F6E43]">
                      {currentDirection.metrics.ctrDelta}
                    </span>
                  </div>
                  <p className="mt-1 text-xl font-semibold tabular-nums tracking-[-0.02em] text-[#141923]">
                    {currentDirection.metrics.ctr}
                  </p>
                </div>

                <div className="rounded-lg border border-[#DFE4EC] bg-white p-3.5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-[#556174]">
                      Conversion 预估转化率
                    </span>
                    <span className="text-xs font-medium text-[#0F6E43]">
                      {currentDirection.metrics.conversionDelta}
                    </span>
                  </div>
                  <p className="mt-1 text-xl font-semibold tabular-nums tracking-[-0.02em] text-[#141923]">
                    {currentDirection.metrics.conversion}
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-2 pt-1">
              <p className="text-xs font-medium text-[#2A3444]">渠道曝光占比（模拟）</p>
              {currentDirection.metrics.channelBreakdown.map((item) => (
                <div key={item.label} className="space-y-1 text-xs">
                  <div className="flex justify-between text-[#4D5A6E]">
                    <span>{item.label}</span>
                    <span className="tabular-nums font-medium text-[#141923]">
                      {item.share}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E1E7F0]">
                    <div
                      className="h-full rounded-full bg-[#0E6BA8] transition-[width] duration-200"
                      style={{ width: `${item.share}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[11px] leading-relaxed text-[#556174]">
              {currentDirection.metrics.simulationNote} ·{" "}
              {currentDirection.metrics.confidence}
            </p>
          </section>

          {/* 最近活动记录（含可操作的空态教学） */}
          <section aria-labelledby="imp-history-heading" className="space-y-3 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <History className="h-4 w-4 text-[#4D5A6E]" aria-hidden="true" />
                <h2
                  id="imp-history-heading"
                  className="text-sm font-semibold text-[#141923]"
                >
                  最近活动记录
                </h2>
              </div>
              <span className="text-xs tabular-nums text-[#556174]">
                {records.length} 条
              </span>
            </div>

            {records.length === 0 ? (
              <div className="rounded-lg border border-dashed border-[#CBD3E0] bg-white p-4 text-center">
                <BookmarkCheck
                  className="mx-auto h-5 w-5 text-[#556174]"
                  aria-hidden="true"
                />
                <p className="mt-2 text-xs font-medium text-[#141923]">
                  当前没有本地保存的活动方案
                </p>
                <p className="mt-1 text-xs text-[#556174]">
                  确认右侧创意方向后，点击顶部 Save 即可存入此列表。
                </p>
                <button
                  type="button"
                  onClick={handleSave}
                  className="mt-3 inline-flex min-h-8 items-center gap-1.5 rounded-md bg-[#0E6BA8] px-3 text-xs font-medium text-white hover:bg-[#0B578A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6BA8]"
                >
                  <Save className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>保存当前方案</span>
                </button>
              </div>
            ) : (
              <ul className="space-y-2">
                {records.map((rec) => (
                  <li
                    key={rec.id}
                    className="rounded-lg border border-[#DFE4EC] bg-white p-3 transition-colors duration-150 hover:border-[#BCC7D8]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="min-w-0 truncate text-xs font-semibold text-[#141923]">
                        {rec.title}
                      </p>
                      <span className="shrink-0 text-[11px] tabular-nums text-[#556174]">
                        {rec.savedAtLabel}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-[11px] text-[#556174]">
                      {rec.channel}
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#EEF2F7] pt-2 text-[11px]">
                      <span className="tabular-nums text-[#374254]">
                        {rec.reach} · {rec.ctr} · {rec.conversion}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => loadRecord(rec)}
                          className="rounded px-2 py-1 font-medium text-[#0B5180] hover:bg-[#EAF4FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6BA8]"
                        >
                          载入
                        </button>
                        <button
                          type="button"
                          onClick={() => removeRecord(rec.id)}
                          aria-label={`删除 ${rec.title}`}
                          className="rounded p-1 text-[#556174] hover:bg-[#FEF3F2] hover:text-[#B42318] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B42318]"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </aside>
      </main>
    </div>
  )
}
