"use client"

import Image from "next/image"
import Link from "next/link"
import {
  AlertCircle,
  Check,
  Download,
  Loader2,
  RotateCcw,
  Save,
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

const DIRECTION_SURFACE: Record<
  DirectionKey,
  { bg: string; accent: string; note: string }
> = {
  A: {
    bg: "#17327A",
    accent: "#DCE5FA",
    note: "方向 A 以硬件形态与佩戴重量为核心主张",
  },
  B: {
    bg: "#1F3F5B",
    accent: "#D9EEF5",
    note: "方向 B 以全天通勤场景与防漏音实测为核心主张",
  },
  C: {
    bg: "#1E2D5A",
    accent: "#F6E2B3",
    note: "方向 C 以 6.8g 与 48 小时物理反差为话题锚点",
  },
}

export function DesignLogicShowcase() {
  const studio = useMuseStudioController({
    showcaseId: "design-logic",
    skillCombo: "frontend-design",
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

  const stageTheme = DIRECTION_SURFACE[activeDirection]
  const currentVisual = DIRECTION_VISUAL_ASSETS[activeDirection]
  const photoFilter = VISUAL_STYLE_PHOTO_FILTER[appliedInput.visualStyle]

  return (
    <div
      className="min-h-screen w-full overflow-x-clip bg-[#F5F6F8] text-[#21252D]"
      style={{
        fontFamily:
          '"PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Helvetica Neue", sans-serif',
      }}
    >
      {/* 顶栏：克制安静，无大写标签或中点串联 */}
      <header className="border-b border-[#DFE3EC] bg-[#F5F6F8]">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
            <h1 className="text-lg font-semibold tracking-tight text-[#17327A]">
              Muse AI Campaign Studio
            </h1>
            <p className="text-sm text-[#626B7A]">
              新品发布创意工作台（第 {revision} 轮提案）
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#4C5565]">
            <span className="rounded-sm bg-[#E9EDF5] px-2.5 py-1 font-medium text-[#21252D]">
              模型 {MODEL_NAME}
            </span>
            <span className="rounded-sm bg-[#DCE5FA] px-2.5 py-1 font-medium text-[#17327A]">
              技能组合 frontend-design
            </span>
            <Link
              href="/"
              className="px-2 py-1 font-medium text-[#17327A] underline decoration-[#17327A]/35 underline-offset-4 transition-colors hover:decoration-[#17327A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17327A] focus-visible:ring-offset-2"
            >
              返回画廊
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1380px] px-5 py-7 sm:px-8 lg:py-9">
        {actionFeedback && (
          <div
            role="status"
            aria-live="polite"
            className="mb-6 flex items-center gap-2.5 border-l-4 border-[#17327A] bg-[#E9EFFC] px-4 py-3 text-sm text-[#17327A]"
          >
            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{actionFeedback}</span>
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* 左侧：干净无阴影卡片堆叠的工作区控制列 */}
          <section
            aria-labelledby="dl-brief-title"
            className="space-y-6 lg:col-span-4"
          >
            <div className="space-y-1">
              <h2
                id="dl-brief-title"
                className="text-base font-semibold text-[#21252D]"
              >
                设定活动 Brief 与受众条件
              </h2>
              <p className="text-sm leading-relaxed text-[#626B7A]">
                输入新品发布要点，右侧主视觉画布与模拟预测数据会随所选方向同步重算。
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-baseline justify-between">
                <label
                  htmlFor="dl-brief-input"
                  className="text-sm font-medium text-[#21252D]"
                >
                  新品发布 Brief
                </label>
                <span className="text-xs tabular-nums text-[#626B7A]">
                  {input.brief.trim().length} / 500 字
                </span>
              </div>
              <textarea
                id="dl-brief-input"
                rows={5}
                value={input.brief}
                onChange={(e) => updateField("brief", e.target.value)}
                aria-invalid={Boolean(validationError)}
                aria-describedby={validationError ? "dl-brief-error" : undefined}
                placeholder="写明新品名称、核心物理卖点、核心人群与上市日期"
                className="w-full rounded-md border border-[#CBD2E1] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#21252D] placeholder:text-[#8A93A5] focus-visible:border-[#17327A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17327A]/30"
              />
              {validationError && (
                <p
                  id="dl-brief-error"
                  role="alert"
                  className="flex items-start gap-2 text-xs leading-relaxed text-[#C73E2D]"
                >
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{validationError}</span>
                </p>
              )}
            </div>

            <div className="space-y-4 border-t border-[#DFE3EC] pt-5">
              <div className="space-y-1.5">
                <label
                  htmlFor="dl-audience"
                  className="block text-sm font-medium text-[#21252D]"
                >
                  目标受众
                </label>
                <select
                  id="dl-audience"
                  value={input.audience}
                  onChange={(e) =>
                    updateField("audience", e.target.value as AudienceOption)
                  }
                  className="w-full rounded-md border border-[#CBD2E1] bg-white px-3 py-2 text-sm text-[#21252D] focus-visible:border-[#17327A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17327A]/30"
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
                  htmlFor="dl-channel"
                  className="block text-sm font-medium text-[#21252D]"
                >
                  投放渠道
                </label>
                <select
                  id="dl-channel"
                  value={input.channel}
                  onChange={(e) =>
                    updateField("channel", e.target.value as ChannelOption)
                  }
                  className="w-full rounded-md border border-[#CBD2E1] bg-white px-3 py-2 text-sm text-[#21252D] focus-visible:border-[#17327A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17327A]/30"
                >
                  {CHANNEL_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset className="space-y-2">
                <legend className="text-sm font-medium text-[#21252D]">
                  传播语气
                </legend>
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
                  {TONE_OPTIONS.map((opt) => {
                    const active = input.tone === opt
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => updateField("tone", opt as ToneOption)}
                        aria-pressed={active}
                        className={`flex items-center justify-between rounded-md border px-3 py-2 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17327A] ${
                          active
                            ? "border-[#17327A] bg-[#DCE5FA] font-semibold text-[#17327A]"
                            : "border-[#DFE3EC] bg-white text-[#4C5565] hover:border-[#B6C0D4] hover:text-[#21252D]"
                        }`}
                      >
                        <span>{opt}</span>
                        {active && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <fieldset className="space-y-2">
                <legend className="text-sm font-medium text-[#21252D]">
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
                        className={`rounded-md border px-3 py-2 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17327A] ${
                          active
                            ? "border-[#17327A] bg-[#17327A] font-medium text-white"
                            : "border-[#DFE3EC] bg-white text-[#4C5565] hover:border-[#B6C0D4] hover:text-[#21252D]"
                        }`}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
              </fieldset>
            </div>

            <div className="space-y-3 border-t border-[#DFE3EC] pt-5">
              <label className="flex cursor-pointer items-center gap-2.5 text-xs text-[#4C5565]">
                <input
                  type="checkbox"
                  checked={simulateFailure}
                  onChange={(e) => setSimulateFailure(e.target.checked)}
                  className="h-4 w-4 rounded border-[#B6C0D4] accent-[#17327A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17327A]"
                />
                <span>下次生成时模拟服务超时，验证保留输入与重试流程</span>
              </label>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => runGenerate()}
                  disabled={status === "loading"}
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md bg-[#17327A] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#10255C] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17327A] focus-visible:ring-offset-2"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>正在生成创意方向</span>
                    </>
                  ) : (
                    <span>Generate 生成三套方向</span>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md border border-[#CBD2E1] bg-white px-3 py-2 text-sm font-medium text-[#21252D] transition-colors hover:border-[#17327A] hover:text-[#17327A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17327A]"
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                  <span>Save 保存方案</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleExport("md")}
                  className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md border border-[#CBD2E1] bg-white px-3 py-2 text-sm font-medium text-[#21252D] transition-colors hover:border-[#17327A] hover:text-[#17327A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17327A]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Export 导出提案</span>
                </button>
              </div>

              {generationError && (
                <div
                  role="alert"
                  className="border-l-4 border-[#C73E2D] bg-[#FCECE9] px-3.5 py-3 text-xs leading-relaxed text-[#7F1D13]"
                >
                  <p className="font-medium">生成请求超时</p>
                  <p className="mt-1">{generationError}</p>
                  <button
                    type="button"
                    onClick={retryGenerate}
                    className="mt-2.5 inline-flex items-center gap-1.5 rounded-sm bg-[#C73E2D] px-3 py-1.5 font-medium text-white hover:bg-[#A63122] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C73E2D] focus-visible:ring-offset-2"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>重试生成</span>
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* 右侧：唯一视觉大胆点 —— 钴蓝建筑级主创意画布 + 周围克制的信息结构 */}
          <div className="space-y-8 lg:col-span-8">
            {/* A/B/C 方向选择与钴蓝主视觉画布连成一体 */}
            <section aria-labelledby="dl-canvas-headline">
              <div
                role="tablist"
                aria-label="切换 A B C 创意方向"
                className="grid grid-cols-3 border-b border-[#CBD2E1]"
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
                      className={`group relative px-3 py-3 text-left transition-colors focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17327A] sm:px-5 ${
                        selected
                          ? "bg-[#17327A] text-white"
                          : "bg-white text-[#4C5565] hover:bg-[#EDF1FA] hover:text-[#21252D]"
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-1">
                        <span className="text-sm font-semibold">方向 {key}</span>
                        <span
                          className={`text-xs tabular-nums ${
                            selected ? "text-[#DCE5FA]" : "text-[#626B7A]"
                          }`}
                        >
                          CTR {item.metrics.ctr}
                        </span>
                      </div>
                      <p
                        className={`mt-1 truncate text-xs ${
                          selected ? "text-white/90" : "text-[#626B7A]"
                        }`}
                      >
                        {item.title}
                      </p>
                    </button>
                  )
                })}
              </div>

              {/* 大胆视觉焦点：商业工业摄影主角 + 钴蓝建筑级海报底座 */}
              <div
                className="arena-enter overflow-hidden text-white transition-colors duration-300"
                style={{ backgroundColor: stageTheme.bg }}
              >
                {/* 顶幅无边框实拍视觉画板 */}
                <div className="relative aspect-[14/9] w-full overflow-hidden border-b border-white/15 bg-[#121927]">
                  <Image
                    src={currentVisual.src}
                    alt={currentVisual.alt}
                    width={currentVisual.width}
                    height={currentVisual.height}
                    unoptimized
                    preload
                    className={`h-full w-full object-cover transition-[opacity,filter] duration-300 ${currentVisual.objectPosition} ${
                      status === "loading" ? "opacity-40" : "opacity-100"
                    }`}
                    style={{ filter: photoFilter }}
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-[#0D162B]/80 via-[#0D162B]/35 to-transparent px-5 pb-3.5 pt-10 text-xs text-white/95 sm:px-8">
                    <span className="font-medium">
                      方向 {currentDirection.key} 主视觉实拍
                    </span>
                    <span className="text-white/80">
                      {appliedInput.visualStyle}
                    </span>
                  </div>
                </div>

                {/* 下半钴蓝建筑级衬线主标题与分镜校样区 */}
                <div className="px-6 py-7 sm:px-9 sm:py-8">
                  {status === "loading" ? (
                    <div className="min-h-[210px] space-y-4 py-2">
                      <div className="inline-flex items-center gap-2 text-sm text-[#DCE5FA]">
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>正在依据更新后的 Brief 重绘主创意稿与指标</span>
                      </div>
                      <div className="h-8 w-4/5 animate-pulse rounded-sm bg-white/15" />
                      <div className="h-5 w-3/5 animate-pulse rounded-sm bg-white/10" />
                      <div className="h-16 w-full animate-pulse rounded-sm bg-white/10" />
                    </div>
                  ) : (
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-center gap-3 text-xs text-[#DCE5FA]">
                        <span className="border border-white/30 px-2.5 py-1 font-medium text-white">
                          方向 {currentDirection.key} 创意稿
                        </span>
                        <span>{currentDirection.angle}</span>
                      </div>

                      <h2
                        id="dl-canvas-headline"
                        className="max-w-[24ch] text-2xl font-semibold leading-[1.26] tracking-tight text-white sm:text-[34px]"
                        style={{
                          fontFamily:
                            '"Songti SC", "STSong", "Noto Serif SC", Georgia, serif',
                        }}
                      >
                        {currentDirection.headline}
                      </h2>

                      <p className="max-w-[60ch] text-sm leading-relaxed text-[#E3EAF8] sm:text-base">
                        {currentDirection.subheadline}
                      </p>

                      <div className="border-t border-white/20 pt-4">
                        <p className="text-xs font-medium text-white">
                          {currentDirection.heroSceneTitle}
                        </p>
                        <p className="mt-1.5 max-w-[64ch] text-xs leading-[1.7] text-[#D4DFF6] sm:text-sm">
                          {currentDirection.heroSceneDescription}
                        </p>
                        <div className="mt-3.5 flex flex-wrap gap-2">
                          {currentDirection.visualCues.map((cue) => (
                            <span
                              key={cue}
                              className="rounded-sm bg-white/12 px-2.5 py-1 text-xs text-white"
                            >
                              {cue}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-4 text-xs text-[#DCE5FA]">
                        <span>核心口号：{currentDirection.tagline}</span>
                        <span>{stageTheme.note}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* 模拟预测指标：无渐变装饰卡，清晰排版式数据带 */}
            <section
              aria-labelledby="dl-metrics-title"
              className="border-b border-[#DFE3EC] pb-7"
            >
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <h2
                  id="dl-metrics-title"
                  className="text-base font-semibold text-[#21252D]"
                >
                  方向 {currentDirection.key} 模拟预测指标
                </h2>
                <span className="text-xs font-medium text-[#7C5100]">
                  模拟数据（{currentDirection.metrics.confidence}）
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div className="border-l-2 border-[#17327A] pl-4">
                  <p className="text-xs text-[#626B7A]">Reach 预估触达</p>
                  <p className="mt-1 text-3xl font-semibold tabular-nums tracking-tight text-[#21252D]">
                    {currentDirection.metrics.reach}
                  </p>
                  <p className="mt-1 text-xs text-[#17327A]">
                    {currentDirection.metrics.reachDelta}
                  </p>
                </div>

                <div className="border-l-2 border-[#4C68B2] pl-4">
                  <p className="text-xs text-[#626B7A]">CTR 预估点击率</p>
                  <p className="mt-1 text-3xl font-semibold tabular-nums tracking-tight text-[#21252D]">
                    {currentDirection.metrics.ctr}
                  </p>
                  <p className="mt-1 text-xs text-[#17327A]">
                    {currentDirection.metrics.ctrDelta}
                  </p>
                </div>

                <div className="border-l-2 border-[#8297CE] pl-4">
                  <p className="text-xs text-[#626B7A]">Conversion 预估转化率</p>
                  <p className="mt-1 text-3xl font-semibold tabular-nums tracking-tight text-[#21252D]">
                    {currentDirection.metrics.conversion}
                  </p>
                  <p className="mt-1 text-xs text-[#17327A]">
                    {currentDirection.metrics.conversionDelta}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs text-[#626B7A]">
                {currentDirection.metrics.simulationNote}
              </p>
            </section>

            {/* 传播文案与顺序分镜（仅对真正的顺序内容使用步骤序号） */}
            <section
              aria-labelledby="dl-deliverables-title"
              className="grid grid-cols-1 gap-8 border-b border-[#DFE3EC] pb-8 md:grid-cols-2"
            >
              <div className="space-y-3">
                <h2
                  id="dl-deliverables-title"
                  className="text-base font-semibold text-[#21252D]"
                >
                  渠道文案与交付形态
                </h2>
                <p
                  className="text-base font-medium leading-relaxed text-[#17327A]"
                  style={{
                    fontFamily:
                      '"Songti SC", "STSong", "Noto Serif SC", Georgia, serif',
                  }}
                >
                  {currentDirection.deliverables.hook}
                </p>
                <p className="max-w-[60ch] text-sm leading-relaxed text-[#4C5565]">
                  {currentDirection.deliverables.body}
                </p>
                <div className="space-y-1 pt-2 text-xs text-[#4C5565]">
                  <p>
                    <span className="font-medium text-[#21252D]">交付内容：</span>
                    {currentDirection.deliverables.format}
                  </p>
                  <p>
                    <span className="font-medium text-[#21252D]">行动号召：</span>
                    {currentDirection.deliverables.cta}
                  </p>
                  <p>
                    <span className="font-medium text-[#21252D]">发布节奏：</span>
                    {currentDirection.deliverables.schedule}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-base font-semibold text-[#21252D]">
                  首支短片分镜顺序
                </h3>
                <ol className="space-y-3">
                  {currentDirection.storyboard.map((step) => (
                    <li
                      key={step.beat}
                      className="flex items-start justify-between gap-4 border-b border-[#E7EBF3] pb-3 last:border-b-0 last:pb-0"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#21252D]">
                          {step.beat}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#626B7A]">
                          {step.visual}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs tabular-nums text-[#17327A]">
                        {step.duration}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* 最近活动记录 */}
            <section aria-labelledby="dl-history-title" className="space-y-4">
              <div className="flex items-baseline justify-between">
                <h2
                  id="dl-history-title"
                  className="text-base font-semibold text-[#21252D]"
                >
                  最近保存的活动记录
                </h2>
                <span className="text-xs tabular-nums text-[#626B7A]">
                  本地共 {records.length} 条
                </span>
              </div>

              <ul className="divide-y divide-[#DFE3EC] border-y border-[#DFE3EC]">
                {records.map((rec) => (
                  <li
                    key={rec.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-[#21252D]">
                        {rec.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#626B7A]">
                        {rec.savedAtLabel} 保存，渠道为「{rec.channel}」，模拟 Reach{" "}
                        {rec.reach}，CTR {rec.ctr}，Conversion {rec.conversion}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => loadRecord(rec)}
                        className="rounded-sm border border-[#CBD2E1] bg-white px-3 py-1.5 text-xs font-medium text-[#21252D] transition-colors hover:border-[#17327A] hover:text-[#17327A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17327A]"
                      >
                        载入提案
                      </button>
                      <button
                        type="button"
                        onClick={() => removeRecord(rec.id)}
                        aria-label={`删除 ${rec.title}`}
                        className="rounded-sm p-1.5 text-[#626B7A] transition-colors hover:bg-[#FCECE9] hover:text-[#C73E2D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C73E2D]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
