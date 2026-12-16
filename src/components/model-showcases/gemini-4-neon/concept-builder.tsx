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
  type CreativeDirection,
  type DirectionKey,
  type GenerationStatus,
  type SavedCampaignRecord,
  type ToneOption,
  type VisualStyleOption,
  useMuseStudioController,
} from "./core"

const DIRECTION_KEYS: DirectionKey[] = ["A", "B", "C"]

function StudioProofArtboard({
  direction,
  visualStyle,
  status,
}: {
  direction: CreativeDirection
  visualStyle: VisualStyleOption
  status: GenerationStatus
}) {
  const asset = DIRECTION_VISUAL_ASSETS[direction.key]
  const photoFilter = VISUAL_STYLE_PHOTO_FILTER[visualStyle]

  return (
    <figure className="m-0">
      <div className="relative aspect-[14/9] w-full overflow-hidden rounded-2xl border border-[#E6E9EF] bg-[#16191F]">
        <Image
          src={asset.src}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          unoptimized
          preload
          className={`h-full w-full object-cover transition-[opacity,filter] duration-300 ${asset.objectPosition} ${
            status === "loading" ? "opacity-45" : "opacity-100"
          }`}
          style={{ filter: photoFilter }}
        />

        {status === "loading" && (
          <div
            aria-busy="true"
            className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-white/75 px-6 text-center backdrop-blur-[2px]"
          >
            <Loader2
              className="h-5 w-5 animate-spin text-[#5B234A]"
              aria-hidden="true"
            />
            <span className="text-xs font-medium text-[#0D1117]">
              正在更新方向 {direction.key} 主视觉构图与排版稿…
            </span>
          </div>
        )}
      </div>

      <figcaption className="mt-4 space-y-2.5 border-t border-[#E6E9EF] pt-3.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
          <span className="font-semibold text-[#0D1117]">
            {direction.heroSceneTitle}
          </span>
          <span className="text-[#525C6A]">
            {visualStyle} · {asset.lightingNote}
          </span>
        </div>

        <p className="max-w-[60ch] text-xs leading-[1.72] text-[#454F5E]">
          {direction.heroSceneDescription}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-t border-[#F0F2F6] pt-2.5 text-xs">
          <span className="font-medium text-[#5B234A]">{direction.tagline}</span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#525C6A]">
            {direction.visualCues.slice(0, 3).map((cue) => (
              <span key={cue}>{cue}</span>
            ))}
          </div>
        </div>
      </figcaption>
    </figure>
  )
}

function ForecastLedgerBand({ direction }: { direction: CreativeDirection }) {
  return (
    <section
      aria-labelledby="cb-metrics-heading"
      className="border-y border-[#E6E9EF] bg-white"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-7 sm:px-8">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="cb-metrics-heading"
            className="text-sm font-semibold text-[#0D1117]"
          >
            方向 {direction.key} 模拟投放预测
          </h2>
          <span className="text-xs text-[#6B4A1E]">
            模拟预测数据（非真实投放回传）· {direction.metrics.confidence}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 divide-y divide-[#E6E9EF] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="pt-2 sm:pr-6 sm:pt-0">
            <p className="text-xs text-[#525C6A]">Reach 预估触达</p>
            <p className="mt-1.5 text-3xl font-semibold tabular-nums tracking-tight text-[#0D1117]">
              {direction.metrics.reach}
            </p>
            <p className="mt-1 text-xs font-medium text-[#5B234A]">
              {direction.metrics.reachDelta}
            </p>
          </div>

          <div className="pt-4 sm:px-6 sm:pt-0">
            <p className="text-xs text-[#525C6A]">CTR 预估点击率</p>
            <p className="mt-1.5 text-3xl font-semibold tabular-nums tracking-tight text-[#0D1117]">
              {direction.metrics.ctr}
            </p>
            <p className="mt-1 text-xs font-medium text-[#5B234A]">
              {direction.metrics.ctrDelta}
            </p>
          </div>

          <div className="pt-4 sm:pl-6 sm:pt-0">
            <p className="text-xs text-[#525C6A]">Conversion 预估转化率</p>
            <p className="mt-1.5 text-3xl font-semibold tabular-nums tracking-tight text-[#0D1117]">
              {direction.metrics.conversion}
            </p>
            <p className="mt-1 text-xs font-medium text-[#5B234A]">
              {direction.metrics.conversionDelta}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0F2F6] pt-4 text-xs text-[#525C6A]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
            {direction.metrics.channelBreakdown.map((ch) => (
              <span key={ch.label} className="tabular-nums">
                {ch.label} <strong className="font-semibold text-[#0D1117]">{ch.share}%</strong>
              </span>
            ))}
          </div>
          <span>{direction.metrics.simulationNote}</span>
        </div>
      </div>
    </section>
  )
}

function RecentCampaignsLedger({
  records,
  onLoad,
  onRemove,
}: {
  records: SavedCampaignRecord[]
  onLoad: (record: SavedCampaignRecord) => void
  onRemove: (id: string) => void
}) {
  return (
    <section aria-labelledby="cb-history-heading" className="bg-white">
      <div className="mx-auto max-w-[1320px] px-5 py-10 sm:px-8">
        <div className="mb-4 flex items-baseline justify-between gap-3">
          <h2
            id="cb-history-heading"
            className="text-base font-semibold text-[#0D1117]"
          >
            最近保存的活动记录
          </h2>
          <span className="text-xs tabular-nums text-[#525C6A]">
            共 {records.length} 条本地提案
          </span>
        </div>

        <div className="overflow-x-auto border-t border-[#E6E9EF]">
          <table className="w-full min-w-[560px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#E6E9EF] text-[#525C6A]">
                <th scope="col" className="py-3 pr-4 font-medium">
                  方案名称与时间
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  投放渠道
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  Reach
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  CTR
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  Conversion
                </th>
                <th scope="col" className="py-3 pl-4 text-right font-medium">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F2F6]">
              {records.map((rec) => (
                <tr key={rec.id} className="hover:bg-[#FAFBFD]">
                  <td className="py-3.5 pr-4">
                    <p className="font-medium text-[#0D1117]">{rec.title}</p>
                    <p className="mt-0.5 text-[11px] tabular-nums text-[#525C6A]">
                      {rec.savedAtLabel}
                    </p>
                  </td>
                  <td className="px-4 py-3.5 text-[#374151]">{rec.channel}</td>
                  <td className="px-4 py-3.5 text-right tabular-nums text-[#0D1117]">
                    {rec.reach}
                  </td>
                  <td className="px-4 py-3.5 text-right tabular-nums text-[#0D1117]">
                    {rec.ctr}
                  </td>
                  <td className="px-4 py-3.5 text-right tabular-nums text-[#0D1117]">
                    {rec.conversion}
                  </td>
                  <td className="py-3.5 pl-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onLoad(rec)}
                        className="min-h-8 rounded-md border border-[#D4D9E2] bg-white px-2.5 text-xs font-medium text-[#0D1117] transition-colors hover:border-[#5B234A] hover:text-[#5B234A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B234A]"
                      >
                        载入
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(rec.id)}
                        aria-label={`删除 ${rec.title}`}
                        className="inline-flex min-h-8 min-w-8 items-center justify-center rounded-md text-[#525C6A] transition-colors hover:bg-[#FDF2F2] hover:text-[#B42318] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B42318]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export function ConceptBuilderShowcase() {
  const studio = useMuseStudioController({
    showcaseId: "concept-builder",
    skillCombo: "frontend-app-builder",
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

  return (
    <div
      className="min-h-screen w-full overflow-x-clip bg-white text-[#0D1117]"
      style={{
        fontFamily:
          '"PingFang SC", "Hiragino Sans GB", "Noto Sans SC", -apple-system, sans-serif',
      }}
    >
      {/* 极简轻盈顶栏：品牌名 + 必要归属信息 + 单一核心导出动作，无多余工具铬条 */}
      <header className="border-b border-[#E6E9EF] bg-white">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
            <span className="text-base font-semibold tracking-tight text-[#0D1117]">
              Muse · AI Campaign Studio
            </span>
            <span className="text-xs text-[#525C6A]">
              {MODEL_NAME} · frontend-app-builder · 第 {revision} 轮
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <Link
              href="/"
              className="font-medium text-[#525C6A] transition-colors hover:text-[#0D1117] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B234A]"
            >
              返回画廊
            </Link>
            <button
              type="button"
              onClick={() => handleExport("md")}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#5B234A] px-4 text-xs font-medium text-white transition-colors hover:bg-[#461938] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B234A] focus-visible:ring-offset-2"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Export 导出提案</span>
            </button>
          </div>
        </div>
      </header>

      {actionFeedback && (
        <div
          role="status"
          aria-live="polite"
          className="border-b border-[#DFC7D7] bg-[#FAF4F8] px-5 py-2.5 text-xs font-medium text-[#5B234A] sm:px-8"
        >
          <div className="mx-auto flex max-w-[1320px] items-center gap-2">
            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{actionFeedback}</span>
          </div>
        </div>
      )}

      <main>
        {/* 第一屏开放编辑带：无 Hero Eyebrow/Pill，直接进入创意主张与主视觉画板 */}
        <section
          aria-labelledby="cb-hero-heading"
          className="mx-auto max-w-[1320px] px-5 py-9 sm:px-8 lg:py-12"
        >
          <div className="grid grid-cols-1 items-start gap-9 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-5 lg:pt-2">
              <h1
                id="cb-hero-heading"
                className="text-3xl font-semibold leading-[1.24] tracking-[-0.02em] text-[#0D1117] sm:text-4xl"
              >
                {currentDirection.headline}
              </h1>

              <p className="max-w-[54ch] text-base leading-[1.72] text-[#454F5E]">
                {currentDirection.subheadline}
              </p>

              {/* 下划线式 A / B / C 方向切换轨：开放呼吸感，无厚重胶囊堆叠 */}
              <div
                role="tablist"
                aria-label="切换 A B C 创意方向"
                className="flex flex-wrap gap-6 border-b border-[#E6E9EF]"
              >
                {DIRECTION_KEYS.map((key) => {
                  const dir = directions[key]
                  const selected = activeDirection === key
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveDirection(key)}
                      className={`-mb-px border-b-2 pb-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B234A] ${
                        selected
                          ? "border-[#5B234A] text-[#0D1117]"
                          : "border-transparent text-[#525C6A] hover:text-[#0D1117]"
                      }`}
                    >
                      <span className="block text-sm font-semibold">
                        方向 {key}
                      </span>
                      <span className="mt-0.5 block text-xs text-[#525C6A]">
                        {dir.title}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#cb-brief-studio"
                  className="inline-flex min-h-11 items-center rounded-full bg-[#0D1117] px-5 text-sm font-medium text-white transition-colors hover:bg-[#242B36] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B234A] focus-visible:ring-offset-2"
                >
                  调整 Brief 与参数
                </a>
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#D4D9E2] bg-white px-5 text-sm font-medium text-[#0D1117] transition-colors hover:border-[#5B234A] hover:text-[#5B234A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B234A]"
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                  <span>Save 保存当前方向</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <StudioProofArtboard
                direction={currentDirection}
                visualStyle={appliedInput.visualStyle}
                status={status}
              />
            </div>
          </div>
        </section>

        {/* 第二带：开放式模拟指标读数带 */}
        <ForecastLedgerBand direction={currentDirection} />

        {/* 第三带：浅珍珠灰开放双栏工作区（左侧 Brief 编辑 + 右侧渠道交付与分镜） */}
        <section
          id="cb-brief-studio"
          aria-labelledby="cb-composer-heading"
          className="border-b border-[#E6E9EF] bg-[#F8F9FB]"
        >
          <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:gap-12">
            {/* 左半：Brief 输入与投放参数 */}
            <div className="space-y-5 lg:col-span-6">
              <div>
                <h2
                  id="cb-composer-heading"
                  className="text-lg font-semibold text-[#0D1117]"
                >
                  编辑新品 Brief 与投放条件
                </h2>
                <p className="mt-1 text-sm text-[#525C6A]">
                  修改受众、渠道、语气或视觉风格会即时重算指标；更新 Brief 后点击 Generate 生成新一轮方案。
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-baseline justify-between">
                  <label
                    htmlFor="cb-brief"
                    className="text-xs font-semibold text-[#0D1117]"
                  >
                    Campaign Brief
                  </label>
                  <span className="text-xs tabular-nums text-[#525C6A]">
                    {input.brief.trim().length} / 500 字
                  </span>
                </div>
                <textarea
                  id="cb-brief"
                  rows={5}
                  value={input.brief}
                  onChange={(e) => updateField("brief", e.target.value)}
                  aria-invalid={Boolean(validationError)}
                  aria-describedby={validationError ? "cb-brief-err" : undefined}
                  placeholder="请输入新品定位、核心卖点与发布排期"
                  className={`w-full rounded-xl border bg-white px-4 py-3 text-sm leading-relaxed text-[#0D1117] placeholder:text-[#7B8494] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B234A] ${
                    validationError ? "border-[#B42318]" : "border-[#D4D9E2]"
                  }`}
                />
                {validationError && (
                  <p
                    id="cb-brief-err"
                    role="alert"
                    className="flex items-start gap-1.5 text-xs text-[#B42318]"
                  >
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{validationError}</span>
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="cb-audience"
                    className="block text-xs font-semibold text-[#0D1117]"
                  >
                    目标受众
                  </label>
                  <select
                    id="cb-audience"
                    value={input.audience}
                    onChange={(e) =>
                      updateField("audience", e.target.value as AudienceOption)
                    }
                    className="h-10 w-full rounded-xl border border-[#D4D9E2] bg-white px-3 text-sm text-[#0D1117] focus-visible:border-[#5B234A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B234A]"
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
                    htmlFor="cb-channel"
                    className="block text-xs font-semibold text-[#0D1117]"
                  >
                    投放渠道
                  </label>
                  <select
                    id="cb-channel"
                    value={input.channel}
                    onChange={(e) =>
                      updateField("channel", e.target.value as ChannelOption)
                    }
                    className="h-10 w-full rounded-xl border border-[#D4D9E2] bg-white px-3 text-sm text-[#0D1117] focus-visible:border-[#5B234A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B234A]"
                  >
                    {CHANNEL_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <fieldset className="space-y-2">
                  <legend className="text-xs font-semibold text-[#0D1117]">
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
                          className={`flex min-h-9 w-full items-center justify-between rounded-lg border px-3 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B234A] ${
                            active
                              ? "border-[#5B234A] bg-[#F7EDF4] font-semibold text-[#5B234A]"
                              : "border-[#DCE0E8] bg-white text-[#454F5E] hover:border-[#AEB6C4]"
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
                  <legend className="text-xs font-semibold text-[#0D1117]">
                    视觉风格
                  </legend>
                  <div className="space-y-1.5">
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
                          className={`min-h-9 w-full rounded-lg border px-3 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B234A] ${
                            active
                              ? "border-[#5B234A] bg-[#5B234A] font-medium text-white"
                              : "border-[#DCE0E8] bg-white text-[#454F5E] hover:border-[#AEB6C4]"
                          }`}
                        >
                          {opt}
                        </button>
                      )
                    })}
                  </div>
                </fieldset>
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 text-xs text-[#454F5E]">
                <input
                  type="checkbox"
                  checked={simulateFailure}
                  onChange={(e) => setSimulateFailure(e.target.checked)}
                  className="h-4 w-4 rounded border-[#B5BECC] accent-[#5B234A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B234A]"
                />
                <span>下次 Generate 模拟生成异常（测试输入保留与原地重试）</span>
              </label>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => runGenerate()}
                  disabled={status === "loading"}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#5B234A] px-6 text-sm font-medium text-white transition-colors hover:bg-[#461938] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B234A] focus-visible:ring-offset-2"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>正在生成方案…</span>
                    </>
                  ) : (
                    <span>Generate 生成 A / B / C 方案</span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#D4D9E2] bg-white px-5 text-sm font-medium text-[#0D1117] transition-colors hover:border-[#5B234A] hover:text-[#5B234A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B234A]"
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                  <span>Save 保存</span>
                </button>
              </div>

              {generationError && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#F1B8B2] bg-[#FEF3F2] p-4 text-xs leading-relaxed text-[#912018]"
                >
                  <p className="font-semibold">生成通道暂时中断</p>
                  <p className="mt-1">{generationError}</p>
                  <button
                    type="button"
                    onClick={retryGenerate}
                    className="mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#B42318] px-4 font-medium text-white hover:bg-[#912018] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B42318]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>保留输入并重试</span>
                  </button>
                </div>
              )}
            </div>

            {/* 右半：渠道交付策略与分镜结构 */}
            <div className="space-y-6 lg:col-span-6 lg:border-l lg:border-[#E6E9EF] lg:pl-12">
              <div className="space-y-3">
                <h2 className="text-lg font-semibold text-[#0D1117]">
                  方向 {currentDirection.key} 传播稿与渠道交付
                </h2>
                <p className="text-base font-medium leading-relaxed text-[#5B234A]">
                  {currentDirection.deliverables.hook}
                </p>
                <p className="max-w-[58ch] text-sm leading-[1.78] text-[#374151]">
                  {currentDirection.deliverables.body}
                </p>
              </div>

              <dl className="grid grid-cols-1 gap-4 border-y border-[#E6E9EF] py-5 text-xs sm:grid-cols-2">
                <div>
                  <dt className="text-[#525C6A]">行动号召 CTA</dt>
                  <dd className="mt-1 font-semibold text-[#0D1117]">
                    {currentDirection.deliverables.cta}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#525C6A]">主交付形态</dt>
                  <dd className="mt-1 font-semibold text-[#0D1117]">
                    {currentDirection.deliverables.format}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-[#525C6A]">发布节奏排期</dt>
                  <dd className="mt-1 font-medium text-[#0D1117]">
                    {currentDirection.deliverables.schedule}
                  </dd>
                </div>
              </dl>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-[#0D1117]">
                  首支短片分镜结构
                </h3>
                <ol className="divide-y divide-[#E6E9EF] border-y border-[#E6E9EF]">
                  {currentDirection.storyboard.map((step) => (
                    <li
                      key={step.beat}
                      className="flex items-start justify-between gap-4 py-3.5 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-[#0D1117]">{step.beat}</p>
                        <p className="mt-0.5 leading-relaxed text-[#454F5E]">
                          {step.visual}
                        </p>
                      </div>
                      <span className="shrink-0 tabular-nums font-medium text-[#5B234A]">
                        {step.duration}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* 第四带：开放式本地活动记录表 */}
        <RecentCampaignsLedger
          records={records}
          onLoad={loadRecord}
          onRemove={removeRecord}
        />
      </main>
    </div>
  )
}
