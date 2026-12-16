"use client"

import Image from "next/image"
import Link from "next/link"
import {
  AlertCircle,
  Bookmark,
  Check,
  Download,
  RotateCcw,
  Save,
  Sliders,
  Sparkles,
  Trash2,
} from "lucide-react"

import {
  AUDIENCE_OPTIONS,
  CHANNEL_OPTIONS,
  DIRECTION_VISUAL_ASSETS,
  MODEL_NAME,
  TONE_OPTIONS,
  VISUAL_STYLE_OPTIONS,
  VISUAL_STYLE_PHOTO_FILTER,
  type AudienceOption,
  type ChannelOption,
  type DirectionKey,
  type ToneOption,
  type VisualStyleOption,
  useMuseStudioController,
} from "./core"

const DIRECTION_KEYS: DirectionKey[] = ["A", "B", "C"]

export function DesignImpeccableShowcase() {
  const studio = useMuseStudioController({
    showcaseId: "design-impeccable",
    skillCombo: "frontend-design + impeccable",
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

  const isDirty = input.brief.trim() !== appliedInput.brief.trim()
  const currentVisual = DIRECTION_VISUAL_ASSETS[activeDirection]
  const photoFilter = VISUAL_STYLE_PHOTO_FILTER[appliedInput.visualStyle]

  return (
    <div
      className="flex min-h-screen w-full flex-col overflow-x-clip bg-[#131A24] text-[#F2F4F8] selection:bg-[#D4A14A]/25 selection:text-white"
      style={{
        fontFamily:
          '"PingFang SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      {/* 顶部暗室控制台条：无大写标签，操作语义统一 */}
      <header className="sticky top-0 z-20 border-b border-[#253142] bg-[#10161F]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 flex-wrap items-center gap-3">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#C89336] text-xs font-bold text-[#10161F]">
              M
            </span>
            <h1 className="truncate text-sm font-semibold text-white sm:text-base">
              Muse AI Campaign Studio
            </h1>
            <span className="rounded-md border border-[#2C3A4F] bg-[#18212E] px-2.5 py-0.5 text-xs text-[#D1DAE6]">
              模型 {MODEL_NAME}
            </span>
            <span className="rounded-md border border-[#6E5322] bg-[#241E14] px-2.5 py-0.5 text-xs font-medium text-[#F0C97A]">
              frontend-design + impeccable
            </span>
            <span className="text-xs tabular-nums text-[#9BA8BA]">
              第 {revision} 轮
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-[#314056] bg-[#18212E] px-3 text-xs font-medium text-[#E7EDF5] transition-colors duration-150 hover:border-[#4B5F7D] hover:bg-[#202C3D] active:bg-[#141C27] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A14A]"
            >
              <Save className="h-3.5 w-3.5 text-[#D4A14A]" aria-hidden="true" />
              <span>Save 保存方案</span>
            </button>
            <button
              type="button"
              onClick={() => handleExport("md")}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-[#314056] bg-[#18212E] px-3 text-xs font-medium text-[#E7EDF5] transition-colors duration-150 hover:border-[#4B5F7D] hover:bg-[#202C3D] active:bg-[#141C27] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A14A]"
            >
              <Download className="h-3.5 w-3.5 text-[#D4A14A]" aria-hidden="true" />
              <span>Export 导出提案</span>
            </button>
            <Link
              href="/"
              className="inline-flex min-h-9 items-center rounded-md px-2.5 text-xs font-medium text-[#B8C4D4] transition-colors duration-150 hover:bg-[#1E2938] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A14A]"
            >
              返回画廊
            </Link>
          </div>
        </div>
      </header>

      {/* 操作结果内联通知 */}
      {actionFeedback && (
        <div
          role="status"
          aria-live="polite"
          className="border-b border-[#4C3B19] bg-[#211C13] px-4 py-2 text-xs font-medium text-[#F3D28B] sm:px-6"
        >
          <div className="mx-auto flex max-w-[1440px] items-center gap-2">
            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{actionFeedback}</span>
          </div>
        </div>
      )}

      {/* 主工作区：左侧暗室控制台（视觉反差与专业操控）+ 右侧日光审稿台（真实高对比度创意呈现） */}
      <main className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 lg:grid-cols-[364px_minmax(0,1fr)]">
        {/* 左侧：暗室控制轨 */}
        <section
          aria-labelledby="di-console-heading"
          className="min-w-0 border-b border-[#253142] bg-[#131A24] p-5 lg:border-b-0 lg:border-r"
        >
          <div className="flex items-center justify-between gap-2 pb-4">
            <div className="flex items-center gap-2">
              <Sliders className="h-4 w-4 text-[#D4A14A]" aria-hidden="true" />
              <h2
                id="di-console-heading"
                className="text-sm font-semibold text-white"
              >
                活动 Brief 与声学投放控制
              </h2>
            </div>
            {isDirty && (
              <span className="rounded bg-[#3B2E14] px-2 py-0.5 text-[11px] font-medium text-[#F3D28B]">
                未同步
              </span>
            )}
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between">
                <label
                  htmlFor="di-brief"
                  className="text-xs font-medium text-[#D1DAE6]"
                >
                  Campaign Brief
                </label>
                <span className="text-xs tabular-nums text-[#9BA8BA]">
                  {input.brief.trim().length} / 500
                </span>
              </div>
              <textarea
                id="di-brief"
                rows={5}
                value={input.brief}
                onChange={(e) => updateField("brief", e.target.value)}
                aria-invalid={Boolean(validationError)}
                aria-describedby={validationError ? "di-brief-error" : undefined}
                placeholder="输入新品卖点、目标人群与发售日期"
                className={`w-full rounded-lg border bg-[#0E141C] px-3 py-2.5 text-sm leading-relaxed text-[#F2F4F8] caret-[#D4A14A] placeholder:text-[#7B8B9F] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A14A] ${
                  validationError
                    ? "border-[#E06055]"
                    : "border-[#2D3B4F] hover:border-[#465A75]"
                }`}
              />
              {validationError && (
                <p
                  id="di-brief-error"
                  role="alert"
                  className="flex items-start gap-1.5 text-xs text-[#F5A097]"
                >
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{validationError}</span>
                </p>
              )}
            </div>

            <div className="space-y-3 border-t border-[#222D3D] pt-4">
              <div className="space-y-1">
                <label
                  htmlFor="di-audience"
                  className="block text-xs font-medium text-[#D1DAE6]"
                >
                  目标受众
                </label>
                <select
                  id="di-audience"
                  value={input.audience}
                  onChange={(e) =>
                    updateField("audience", e.target.value as AudienceOption)
                  }
                  className="h-9 w-full rounded-lg border border-[#2D3B4F] bg-[#0E141C] px-2.5 text-xs text-[#F2F4F8] transition-colors hover:border-[#465A75] focus-visible:border-[#D4A14A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A14A]"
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
                  htmlFor="di-channel"
                  className="block text-xs font-medium text-[#D1DAE6]"
                >
                  投放渠道
                </label>
                <select
                  id="di-channel"
                  value={input.channel}
                  onChange={(e) =>
                    updateField("channel", e.target.value as ChannelOption)
                  }
                  className="h-9 w-full rounded-lg border border-[#2D3B4F] bg-[#0E141C] px-2.5 text-xs text-[#F2F4F8] transition-colors hover:border-[#465A75] focus-visible:border-[#D4A14A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A14A]"
                >
                  {CHANNEL_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset className="space-y-1.5">
                <legend className="text-xs font-medium text-[#D1DAE6]">
                  传播语气
                </legend>
                <div className="space-y-1.5">
                  {TONE_OPTIONS.map((opt) => {
                    const active = input.tone === opt
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => updateField("tone", opt as ToneOption)}
                        aria-pressed={active}
                        className={`flex min-h-9 w-full items-center justify-between rounded-lg border px-3 text-left text-xs transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A14A] ${
                          active
                            ? "border-[#C89336] bg-[#241E14] font-medium text-[#F5D692]"
                            : "border-[#253142] bg-[#18212E] text-[#C4CFD9] hover:border-[#3D4F69] hover:text-white"
                        }`}
                      >
                        <span>{opt}</span>
                        {active && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <fieldset className="space-y-1.5">
                <legend className="text-xs font-medium text-[#D1DAE6]">
                  视觉风格
                </legend>
                <div className="grid grid-cols-2 gap-1.5">
                  {VISUAL_STYLE_OPTIONS.map((opt) => {
                    const active = input.visualStyle === opt
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          updateField("visualStyle", opt as VisualStyleOption)
                        }
                        aria-pressed={active}
                        className={`min-h-9 rounded-lg border px-2.5 text-left text-xs transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A14A] ${
                          active
                            ? "border-[#C89336] bg-[#C89336] font-semibold text-[#10161F]"
                            : "border-[#253142] bg-[#18212E] text-[#C4CFD9] hover:border-[#3D4F69] hover:text-white"
                        }`}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
              </fieldset>
            </div>

            <div className="space-y-3 border-t border-[#222D3D] pt-4">
              <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-[#253142] bg-[#0F151E] px-3 py-2.5 text-xs text-[#C4CFD9]">
                <input
                  type="checkbox"
                  checked={simulateFailure}
                  onChange={(e) => setSimulateFailure(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#465A75] accent-[#C89336] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A14A]"
                />
                <span>下次 Generate 模拟通道异常（测试保留输入与错误恢复）</span>
              </label>

              <button
                type="button"
                onClick={() => runGenerate()}
                disabled={status === "loading"}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#D4A14A] px-4 text-sm font-semibold text-[#10161F] transition-colors duration-150 hover:bg-[#E1B260] active:bg-[#BC8B35] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D692] focus-visible:ring-offset-2 focus-visible:ring-offset-[#131A24]"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>
                  {status === "loading" ? "正在生成创意方案" : "Generate 生成方案"}
                </span>
              </button>

              {generationError && (
                <div
                  role="alert"
                  className="rounded-lg border border-[#7F342F] bg-[#291516] p-3.5 text-xs leading-relaxed text-[#F8C2BC]"
                >
                  <p className="font-semibold text-[#FCD7D3]">生成请求超时</p>
                  <p className="mt-1">{generationError}</p>
                  <button
                    type="button"
                    onClick={retryGenerate}
                    className="mt-2.5 inline-flex min-h-8 items-center gap-1.5 rounded-md bg-[#D94E43] px-3 font-medium text-white hover:bg-[#C03D33] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8C2BC]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>保留输入并重试</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 右侧：日光白审稿台（强视觉反差焦点 + 精确 Operate 信息结构） */}
        <div className="min-w-0 bg-[#F9FAFB] text-[#171E29]">
          {/* A / B / C 切换标尺 */}
          <div
            role="tablist"
            aria-label="切换 A B C 创意方向"
            className="grid grid-cols-3 border-b border-[#DFE4EC] bg-[#EFF2F6]"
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
                  className={`border-r border-[#DFE4EC] px-4 py-3.5 text-left transition-colors duration-150 last:border-r-0 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A6741D] ${
                    selected
                      ? "bg-[#F9FAFB] text-[#171E29]"
                      : "bg-[#EFF2F6] text-[#526074] hover:bg-[#E7ECF2] hover:text-[#171E29]"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-1">
                    <span className="text-xs font-semibold">
                      方向 {key}
                    </span>
                    <span
                      className={`text-xs tabular-nums ${
                        selected ? "font-semibold text-[#8C5E12]" : "text-[#617086]"
                      }`}
                    >
                      Conversion {item.metrics.conversion}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs font-medium">{item.title}</p>
                </button>
              )
            })}
          </div>

          {/* 审稿主视图：Operate 几何匹配骨架加载，零嵌套卡 */}
          {status === "loading" ? (
            <div
              aria-busy="true"
              aria-label="正在生成最新主视觉校样与模拟预测"
              className="space-y-6 p-6 sm:p-8"
            >
              <div className="space-y-3">
                <div className="h-8 w-4/5 animate-pulse rounded bg-[#E4E9F0]" />
                <div className="h-4 w-2/3 animate-pulse rounded bg-[#EBEEF4]" />
              </div>
              <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#DFE4EC] bg-[#EEF1F6] md:grid-cols-12">
                <div className="aspect-[14/9] animate-pulse bg-[#DCE2EC] md:col-span-7 md:aspect-auto md:min-h-[320px]" />
                <div className="space-y-3 p-6 md:col-span-5">
                  <div className="h-4 w-2/3 animate-pulse rounded bg-[#DCE2EC]" />
                  <div className="h-3.5 w-full animate-pulse rounded bg-[#E4E9F0]" />
                  <div className="h-3.5 w-5/6 animate-pulse rounded bg-[#E4E9F0]" />
                  <div className="h-3.5 w-1/2 animate-pulse rounded bg-[#E4E9F0]" />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="h-20 animate-pulse rounded-lg bg-[#EBEEF4]" />
                <div className="h-20 animate-pulse rounded-lg bg-[#EBEEF4]" />
                <div className="h-20 animate-pulse rounded-lg bg-[#EBEEF4]" />
              </div>
            </div>
          ) : (
            <div className="divide-y divide-[#DFE4EC]">
              {/* 主创意视觉校样 */}
              <section
                aria-labelledby="di-proof-headline"
                className="space-y-5 p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-xs font-medium text-[#8C5E12]">
                    方向 {currentDirection.key} 审稿校样（{currentDirection.angle}）
                  </span>
                  <span className="text-xs text-[#526074]">
                    {currentDirection.tagline}
                  </span>
                </div>

                <h2
                  id="di-proof-headline"
                  className="max-w-[26ch] text-balance text-2xl font-semibold leading-[1.28] tracking-[-0.02em] text-[#111722] sm:text-3xl"
                  style={{
                    fontFamily:
                      '"Songti SC", "STSong", "Noto Serif SC", Georgia, serif',
                  }}
                >
                  {currentDirection.headline}
                </h2>

                <p className="max-w-[66ch] text-sm leading-relaxed text-[#425064]">
                  {currentDirection.subheadline}
                </p>

                {/* 日光审稿台上的暗室摄影灯箱：左侧全幅产品实拍 + 右侧暗室技术校样单（零嵌套卡） */}
                <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#253142] bg-[#141C27] text-white md:grid-cols-12">
                  <div className="relative aspect-[14/9] overflow-hidden bg-[#0E131B] md:col-span-7 md:aspect-auto md:min-h-[320px]">
                    <Image
                      src={currentVisual.src}
                      alt={currentVisual.alt}
                      width={currentVisual.width}
                      height={currentVisual.height}
                      unoptimized
                      preload
                      className={`h-full w-full object-cover transition-[filter] duration-200 md:absolute md:inset-0 ${currentVisual.objectPosition}`}
                      style={{ filter: photoFilter }}
                    />
                  </div>
                  <div className="flex flex-col justify-between gap-5 border-t border-[#253142] p-5 text-xs md:col-span-5 md:border-l md:border-t-0 sm:p-6">
                    <div className="space-y-3">
                      <p className="font-medium text-[#E5BD73]">
                        {currentDirection.heroSceneTitle}
                      </p>
                      <p className="leading-[1.72] text-[#DCE4F0]">
                        {currentDirection.heroSceneDescription}
                      </p>
                    </div>

                    <dl className="space-y-2.5 border-t border-[#253142] pt-4">
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="shrink-0 text-[#9BAAC0]">视觉设定</dt>
                        <dd className="text-right font-medium text-white">
                          {appliedInput.visualStyle}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="shrink-0 text-[#9BAAC0]">镜头光影</dt>
                        <dd className="text-right font-medium text-[#E3E9F2]">
                          {currentVisual.lightingNote}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="shrink-0 text-[#9BAAC0]">目标受众</dt>
                        <dd className="text-right font-medium text-white">
                          {appliedInput.audience}
                        </dd>
                      </div>
                    </dl>

                    <p className="border-t border-[#253142] pt-3.5 font-medium text-[#E5BD73]">
                      CTA：{currentDirection.deliverables.cta}
                    </p>
                  </div>
                </div>
              </section>

              {/* 模拟预测指标带（无装饰渐变卡，清晰对齐数据列） */}
              <section
                aria-labelledby="di-metrics-heading"
                className="space-y-4 bg-white p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3
                    id="di-metrics-heading"
                    className="text-sm font-semibold text-[#171E29]"
                  >
                    方向 {currentDirection.key} 模拟预测指标
                  </h3>
                  <span className="rounded-full border border-[#E7CFA1] bg-[#FDF6E7] px-2.5 py-0.5 text-xs font-medium text-[#7D5108]">
                    模拟预测数据 · {currentDirection.metrics.confidence}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#DFE4EC] bg-[#F9FAFB] p-4">
                    <p className="text-xs text-[#526074]">Reach 预估触达</p>
                    <p className="mt-1 text-2xl font-semibold tabular-nums text-[#111722]">
                      {currentDirection.metrics.reach}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#156C44]">
                      {currentDirection.metrics.reachDelta}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#DFE4EC] bg-[#F9FAFB] p-4">
                    <p className="text-xs text-[#526074]">CTR 预估点击率</p>
                    <p className="mt-1 text-2xl font-semibold tabular-nums text-[#111722]">
                      {currentDirection.metrics.ctr}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#156C44]">
                      {currentDirection.metrics.ctrDelta}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#DFE4EC] bg-[#F9FAFB] p-4">
                    <p className="text-xs text-[#526074]">Conversion 预估转化率</p>
                    <p className="mt-1 text-2xl font-semibold tabular-nums text-[#111722]">
                      {currentDirection.metrics.conversion}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#156C44]">
                      {currentDirection.metrics.conversionDelta}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-[#526074]">
                  {currentDirection.metrics.simulationNote}
                </p>
              </section>

              {/* 渠道交付与分镜 */}
              <section className="grid grid-cols-1 gap-8 p-6 sm:p-8 md:grid-cols-2">
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-[#171E29]">
                    渠道传播文案与排期
                  </h3>
                  <p className="text-sm font-medium text-[#8C5E12]">
                    {currentDirection.deliverables.hook}
                  </p>
                  <p className="max-w-[64ch] text-sm leading-relaxed text-[#425064]">
                    {currentDirection.deliverables.body}
                  </p>
                  <div className="space-y-1 pt-1 text-xs text-[#425064]">
                    <p>
                      <strong className="font-semibold text-[#171E29]">交付形态：</strong>
                      {currentDirection.deliverables.format}
                    </p>
                    <p>
                      <strong className="font-semibold text-[#171E29]">上线排期：</strong>
                      {currentDirection.deliverables.schedule}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-[#171E29]">
                    分镜时间轴
                  </h3>
                  <ol className="divide-y divide-[#DFE4EC] rounded-xl border border-[#DFE4EC] bg-white">
                    {currentDirection.storyboard.map((step) => (
                      <li
                        key={step.beat}
                        className="flex items-start justify-between gap-3 px-4 py-3 text-xs"
                      >
                        <div>
                          <p className="font-semibold text-[#171E29]">{step.beat}</p>
                          <p className="mt-0.5 text-[#526074]">{step.visual}</p>
                        </div>
                        <span className="shrink-0 tabular-nums font-medium text-[#8C5E12]">
                          {step.duration}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>

              {/* 本地保存记录（含空态教学） */}
              <section
                aria-labelledby="di-history-heading"
                className="space-y-3 bg-white p-6 sm:p-8"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3
                    id="di-history-heading"
                    className="text-sm font-semibold text-[#171E29]"
                  >
                    最近保存的活动方案
                  </h3>
                  <span className="text-xs tabular-nums text-[#526074]">
                    本地共 {records.length} 条
                  </span>
                </div>

                {records.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-[#CBD4E1] bg-[#F9FAFB] p-6 text-center">
                    <Bookmark
                      className="mx-auto h-5 w-5 text-[#617086]"
                      aria-hidden="true"
                    />
                    <p className="mt-2 text-sm font-medium text-[#171E29]">
                      当前没有已保存的活动方案
                    </p>
                    <p className="mt-1 text-xs text-[#526074]">
                      点击顶部「Save 保存方案」可将当前 Brief 与选中方向存入本机。
                    </p>
                    <button
                      type="button"
                      onClick={handleSave}
                      className="mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-md bg-[#131A24] px-3.5 text-xs font-medium text-white hover:bg-[#1E2A3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6741D]"
                    >
                      <Save className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>立即保存当前方案</span>
                    </button>
                  </div>
                ) : (
                  <ul className="divide-y divide-[#EAEEF4] rounded-xl border border-[#DFE4EC]">
                    {records.map((rec) => (
                      <li
                        key={rec.id}
                        className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs hover:bg-[#F9FAFB]"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold text-[#171E29]">
                            {rec.title}
                          </p>
                          <p className="mt-0.5 text-[#526074]">
                            {rec.savedAtLabel} 保存，{rec.channel}，Reach {rec.reach}，CTR{" "}
                            {rec.ctr}，Conversion {rec.conversion}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => loadRecord(rec)}
                            className="min-h-8 rounded-md border border-[#CBD4E1] bg-white px-2.5 font-medium text-[#171E29] transition-colors hover:border-[#8C5E12] hover:text-[#8C5E12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6741D]"
                          >
                            载入
                          </button>
                          <button
                            type="button"
                            onClick={() => removeRecord(rec.id)}
                            aria-label={`删除 ${rec.title}`}
                            className="inline-flex min-h-8 min-w-8 items-center justify-center rounded-md text-[#526074] transition-colors hover:bg-[#FEF2F2] hover:text-[#B42318] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B42318]"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
