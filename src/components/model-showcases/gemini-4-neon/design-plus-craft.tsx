"use client"

import {
  type KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react"
import Image from "next/image"
import Link from "next/link"
import {
  AlertCircle,
  Check,
  Download,
  Loader2,
  MoreHorizontal,
  RotateCcw,
  Save,
  Trash2,
  Undo2,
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
  type SavedCampaignRecord,
  type ToneOption,
  type VisualStyleOption,
  useMuseStudioController,
} from "./core"

const DIRECTION_KEYS: DirectionKey[] = ["A", "B", "C"]

const SERIF_FONT =
  '"Songti SC", "STSong", "Noto Serif SC", "Source Han Serif SC", Georgia, serif'
const SANS_FONT =
  '"PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", sans-serif'

export function DesignPlusCraftShowcase() {
  const studio = useMuseStudioController({
    showcaseId: "design-plus-craft",
    skillCombo: "frontend-design + design-craft",
    naturalFailureDetection: true,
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
    restoreRecord,
    resetDraft,
  } = studio

  const [menuOpen, setMenuOpen] = useState(false)
  const [deletedBackup, setDeletedBackup] = useState<SavedCampaignRecord | null>(null)

  const briefRef = useRef<HTMLTextAreaElement | null>(null)
  const menuContainerRef = useRef<HTMLDivElement | null>(null)
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null)
  const tabRefs = useRef<Record<DirectionKey, HTMLButtonElement | null>>({
    A: null,
    B: null,
    C: null,
  })

  const hasUnsyncedBrief = input.brief.trim() !== appliedInput.brief.trim()
  const currentVisual = DIRECTION_VISUAL_ASSETS[activeDirection]
  const photoFilter = VISUAL_STYLE_PHOTO_FILTER[appliedInput.visualStyle]

  const maxReach = Math.max(
    directions.A.metrics.reachRaw,
    directions.B.metrics.reachRaw,
    directions.C.metrics.reachRaw,
    1
  )
  const maxCtr = Math.max(
    directions.A.metrics.ctrRaw,
    directions.B.metrics.ctrRaw,
    directions.C.metrics.ctrRaw,
    1
  )
  const maxConv = Math.max(
    directions.A.metrics.conversionRaw,
    directions.B.metrics.conversionRaw,
    directions.C.metrics.conversionRaw,
    1
  )

  useEffect(() => {
    if (!menuOpen) return
    const onPointerDown = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false)
      }
    }
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false)
        menuTriggerRef.current?.focus()
      }
    }
    window.addEventListener("mousedown", onPointerDown)
    window.addEventListener("keydown", onKeyDown)
    return () => {
      window.removeEventListener("mousedown", onPointerDown)
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [menuOpen])

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    key: DirectionKey
  ) => {
    const idx = DIRECTION_KEYS.indexOf(key)
    let nextIdx = idx
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIdx = (idx + 1) % DIRECTION_KEYS.length
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIdx = (idx - 1 + DIRECTION_KEYS.length) % DIRECTION_KEYS.length
    } else if (event.key === "Home") {
      nextIdx = 0
    } else if (event.key === "End") {
      nextIdx = DIRECTION_KEYS.length - 1
    } else {
      return
    }

    event.preventDefault()
    const nextKey = DIRECTION_KEYS[nextIdx]
    setActiveDirection(nextKey)
    tabRefs.current[nextKey]?.focus()
  }

  const handleGenerateClick = () => {
    const ok = runGenerate()
    if (!ok) {
      briefRef.current?.focus()
    }
  }

  const handleSaveClick = () => {
    const ok = handleSave()
    if (!ok) {
      briefRef.current?.focus()
    }
  }

  const handleBriefKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (
      (event.metaKey || event.ctrlKey) &&
      event.key === "Enter" &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault()
      handleGenerateClick()
    }
  }

  const handleRemoveWithUndo = (record: SavedCampaignRecord) => {
    setDeletedBackup(record)
    removeRecord(record.id)
  }

  const handleUndoRemove = () => {
    if (!deletedBackup) return
    restoreRecord(deletedBackup)
    setDeletedBackup(null)
  }

  return (
    <div
      className="min-h-dvh w-full overflow-x-clip bg-[#F6F6F4] text-[#16181C]"
      style={{ fontFamily: SANS_FONT }}
    >
      {/* 顶栏与唯一大胆焦点舞台一体化：深曜石黑全幅声学展览图版 */}
      <div className="w-full bg-[#121417] text-white">
        <header className="border-b border-white/10">
          <div className="mx-auto flex min-h-13 max-w-[1440px] flex-wrap items-center justify-between gap-x-5 gap-y-2 px-5 py-2 sm:px-8">
            <div className="flex min-w-0 flex-wrap items-baseline gap-x-4 gap-y-1">
              <h1
                className="truncate text-[17px] font-semibold tracking-[0.01em] text-white"
                style={{ fontFamily: SERIF_FONT }}
              >
                Muse AI Campaign Studio
              </h1>
              <span className="shrink-0 text-xs tabular-nums text-[#A5ACB6]">
                第 {revision} 轮
              </span>
              {hasUnsyncedBrief && (
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-[#F2B86B]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#E59E40]"
                    aria-hidden="true"
                  />
                  草稿未同步
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1 text-xs">
              <button
                type="button"
                onClick={handleSaveClick}
                className="inline-flex min-h-9 sm:min-h-8 touch-manipulation items-center gap-1.5 rounded-md px-2.5 text-[#D5D9DF] transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86D7E]"
              >
                <Save className="h-3.5 w-3.5 text-[#9EA5B0]" aria-hidden="true" />
                <span>Save</span>
              </button>

              <button
                type="button"
                onClick={() => handleExport("md")}
                className="inline-flex min-h-9 sm:min-h-8 touch-manipulation items-center gap-1.5 rounded-md px-2.5 text-[#D5D9DF] transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86D7E]"
              >
                <Download className="h-3.5 w-3.5 text-[#9EA5B0]" aria-hidden="true" />
                <span>Export</span>
              </button>

              <div ref={menuContainerRef} className="relative">
                <button
                  ref={menuTriggerRef}
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-label="更多操作"
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  className="inline-flex min-h-9 min-w-9 sm:min-h-8 sm:min-w-8 touch-manipulation items-center justify-center rounded-md text-[#B5BCC6] transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86D7E]"
                >
                  <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
                </button>

                {menuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 z-30 mt-1.5 w-44 rounded-lg border border-white/15 bg-[#1B1E23] p-1 text-xs text-[#E8EBF0] shadow-[0_16px_36px_-12px_rgba(0,0,0,0.55)]"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        handleExport("md")
                        setMenuOpen(false)
                      }}
                      className="flex min-h-8 w-full items-center rounded-md px-2.5 text-left transition-colors hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none"
                    >
                      导出 Markdown (.md)
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        handleExport("json")
                        setMenuOpen(false)
                      }}
                      className="flex min-h-8 w-full items-center rounded-md px-2.5 text-left transition-colors hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none"
                    >
                      导出 JSON (.json)
                    </button>
                    <div className="my-1 h-px bg-white/10" />
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        resetDraft()
                        setMenuOpen(false)
                      }}
                      className="flex min-h-8 w-full items-center rounded-md px-2.5 text-left text-[#B5BCC6] transition-colors hover:bg-white/10 hover:text-white focus-visible:bg-white/10 focus-visible:outline-none"
                    >
                      恢复默认 Brief
                    </button>
                  </div>
                )}
              </div>

              <span className="mx-1.5 hidden h-3.5 w-px bg-white/15 sm:inline-block" aria-hidden="true" />

              <span className="hidden text-[#A5ACB6] md:inline">
                {MODEL_NAME} / frontend-design + design-craft
              </span>
              <span className="text-[#A5ACB6] md:hidden">{MODEL_NAME}</span>

              <Link
                href="/"
                className="inline-flex min-h-9 sm:min-h-8 touch-manipulation items-center rounded-md px-2 text-[#C8CED7] transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86D7E]"
              >
                返回画廊
              </Link>
            </div>
          </div>
        </header>

        {/* 全幅暗曜石展览舞台：左侧大号宋体主标题 + 行内 A/B/C 零基准权衡轨，右侧无框出血实拍图版 */}
        <section
          aria-labelledby="dpc-stage-title"
          className={`mx-auto max-w-[1440px] px-5 py-5 transition-opacity duration-150 sm:px-8 lg:py-6 ${
            status === "loading" ? "opacity-65" : "opacity-100"
          }`}
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
            {/* 左 6 列：展览主文案 + 底部集成的 A/B/C 同尺度索引轨 */}
            <div className="flex min-w-0 flex-col justify-between gap-5 lg:col-span-6">
              <div
                id="dpc-specimen-panel"
                role="tabpanel"
                aria-labelledby={`dpc-tab-${activeDirection}`}
                className="space-y-3.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3 text-xs text-[#AEB5BF]">
                  <span className="text-[#F08A98]">
                    方向 {currentDirection.key} {currentDirection.title}
                  </span>
                  <div className="flex items-center gap-2.5">
                    {status === "loading" && (
                      <span className="inline-flex items-center gap-1.5 text-white">
                        <Loader2
                          className="h-3 w-3 animate-spin motion-reduce:animate-none"
                          aria-hidden="true"
                        />
                        <span>同步方案…</span>
                      </span>
                    )}
                    <span>{currentDirection.tagline}</span>
                  </div>
                </div>

                <h2
                  id="dpc-stage-title"
                  className="max-w-[20ch] text-balance text-[26px] font-semibold leading-[1.32] text-white sm:text-[32px]"
                  style={{ fontFamily: SERIF_FONT }}
                >
                  {currentDirection.headline}
                </h2>

                <p className="max-w-[35em] text-[13.5px] leading-[1.78] text-[#D2D7DF]">
                  {currentDirection.subheadline}
                </p>
              </div>

              {/* A / B / C 零基准同尺度发丝线切换轨（直接嵌于舞台左下，零胶囊零盒框） */}
              <div className="border-t border-white/12 pt-4">
                <div className="mb-2.5 flex items-baseline justify-between text-[11px] text-[#9EA5B0]">
                  <span>三方向同尺度权衡</span>
                  <span>模拟预估</span>
                </div>

                <div
                  role="tablist"
                  aria-label="切换 A B C 三个创意方向"
                  className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5"
                >
                  {DIRECTION_KEYS.map((key) => {
                    const dir = directions[key]
                    const selected = activeDirection === key
                    const reachPct = Math.round((dir.metrics.reachRaw / maxReach) * 100)
                    const ctrPct = Math.round((dir.metrics.ctrRaw / maxCtr) * 100)
                    const convPct = Math.round((dir.metrics.conversionRaw / maxConv) * 100)

                    return (
                      <button
                        key={key}
                        ref={(el) => {
                          tabRefs.current[key] = el
                        }}
                        type="button"
                        role="tab"
                        id={`dpc-tab-${key}`}
                        aria-selected={selected}
                        aria-controls="dpc-specimen-panel"
                        tabIndex={selected ? 0 : -1}
                        onClick={() => setActiveDirection(key)}
                        onKeyDown={(e) => handleTabKeyDown(e, key)}
                        className={`group relative min-w-0 touch-manipulation border-t-2 pt-2.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E86D7E] ${
                          selected
                            ? "border-[#E05A6D] text-white"
                            : "border-white/15 text-[#A5ACB6] hover:border-white/40 hover:text-white"
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2 text-xs">
                          <span className="font-semibold">
                            方向 {key}
                          </span>
                          <span className="truncate text-[11px] opacity-80">
                            {dir.title}
                          </span>
                        </div>

                        <div className="mt-2.5 grid grid-cols-3 gap-2 text-[11px] tabular-nums">
                          <div className="min-w-0">
                            <span className="block text-[10px] text-[#98A0AB]">Reach</span>
                            <span className={selected ? "font-semibold text-white" : "text-[#CFD4DC]"}>
                              {dir.metrics.reach}
                            </span>
                            <div className="mt-1 h-[2px] w-full bg-white/12">
                              <div
                                className={selected ? "h-full bg-[#E05A6D]" : "h-full bg-white/35"}
                                style={{ width: `${reachPct}%` }}
                              />
                            </div>
                          </div>
                          <div className="min-w-0">
                            <span className="block text-[10px] text-[#98A0AB]">CTR</span>
                            <span className={selected ? "font-semibold text-white" : "text-[#CFD4DC]"}>
                              {dir.metrics.ctr}
                            </span>
                            <div className="mt-1 h-[2px] w-full bg-white/12">
                              <div
                                className={selected ? "h-full bg-[#E05A6D]" : "h-full bg-white/35"}
                                style={{ width: `${ctrPct}%` }}
                              />
                            </div>
                          </div>
                          <div className="min-w-0">
                            <span className="block text-[10px] text-[#98A0AB]">Conv</span>
                            <span className={selected ? "font-semibold text-white" : "text-[#CFD4DC]"}>
                              {dir.metrics.conversion}
                            </span>
                            <div className="mt-1 h-[2px] w-full bg-white/12">
                              <div
                                className={selected ? "h-full bg-[#E05A6D]" : "h-full bg-white/35"}
                                style={{ width: `${convPct}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* 右 6 列：无框全幅商业实拍图版 */}
            <figure className="m-0 min-w-0 lg:col-span-6">
              <div className="relative aspect-[14/9] max-h-[312px] w-full overflow-hidden rounded-lg bg-[#181B20]">
                <Image
                  src={currentVisual.src}
                  alt={currentVisual.alt}
                  width={currentVisual.width}
                  height={currentVisual.height}
                  unoptimized
                  preload
                  className={`h-full w-full object-cover transition-[filter] duration-200 ${currentVisual.objectPosition}`}
                  style={{ filter: photoFilter }}
                />
              </div>
              <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2 text-[11px] text-[#A5ACB6]">
                <span>
                  图版 {currentDirection.key} {currentVisual.lightingNote}
                </span>
                <span>{appliedInput.visualStyle}</span>
              </figcaption>
            </figure>
          </div>
        </section>
      </div>

      {/* 日光纯白编辑与审稿工作台（首屏即可同屏看到上方舞台与此处 Brief 编辑区及 Generate 按钮） */}
      <main className="w-full bg-white">
        <div className="mx-auto max-w-[1440px] px-5 py-5 sm:px-8 lg:py-6">
          <div aria-live="polite" className="min-h-0">
            {actionFeedback && (
              <div
                role="status"
                className="mb-4 flex items-center gap-2 border-l-2 border-[#8A1C2C] bg-[#FAF6F7] px-3.5 py-2 text-xs text-[#6B1522]"
              >
                <Check className="h-3.5 w-3.5 shrink-0 text-[#8A1C2C]" aria-hidden="true" />
                <span>{actionFeedback}</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* 左 5 列：开放无框 Brief 与投放参数区（因） */}
            <section
              aria-labelledby="dpc-brief-heading"
              className="min-w-0 space-y-3.5 lg:col-span-5"
            >
              <div>
                <div className="mb-1.5 flex items-baseline justify-between gap-2">
                  <label
                    id="dpc-brief-heading"
                    htmlFor="dpc-brief"
                    className="text-xs font-semibold text-[#16181C]"
                  >
                    活动 Brief
                  </label>
                  <span className="text-[11px] tabular-nums text-[#535A66]">
                    {input.brief.trim().length} / 500
                  </span>
                </div>
                <textarea
                  ref={briefRef}
                  id="dpc-brief"
                  name="campaign_brief"
                  autoComplete="off"
                  rows={3}
                  value={input.brief}
                  onChange={(e) => updateField("brief", e.target.value)}
                  onKeyDown={handleBriefKeyDown}
                  aria-invalid={Boolean(validationError)}
                  aria-describedby={validationError ? "dpc-brief-err" : undefined}
                  placeholder="写明新品卖点、目标人群与发布节点…"
                  className={`w-full resize-y rounded-md border bg-[#FAFAFB] px-3.5 py-2 text-[13.5px] leading-[1.68] text-[#16181C] placeholder:text-[#767D88] transition-colors duration-150 focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#8A1C2C] ${
                    validationError
                      ? "border-[#B42318]"
                      : "border-[#DCDEE3] hover:border-[#B9BDC6]"
                  }`}
                />
                {validationError && (
                  <p
                    id="dpc-brief-err"
                    role="alert"
                    className="mt-1.5 flex items-start gap-1.5 text-xs leading-[1.5] text-[#A6212C]"
                  >
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{validationError}</span>
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="dpc-audience"
                    className="mb-1.5 block text-xs font-medium text-[#535A66]"
                  >
                    目标受众
                  </label>
                  <select
                    id="dpc-audience"
                    value={input.audience}
                    onChange={(e) =>
                      updateField("audience", e.target.value as AudienceOption)
                    }
                    className="h-9 w-full rounded-md border border-[#DCDEE3] bg-white px-2.5 text-xs text-[#16181C] transition-colors hover:border-[#B9BDC6] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#8A1C2C]"
                  >
                    {AUDIENCE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="dpc-channel"
                    className="mb-1.5 block text-xs font-medium text-[#535A66]"
                  >
                    投放渠道
                  </label>
                  <select
                    id="dpc-channel"
                    value={input.channel}
                    onChange={(e) =>
                      updateField("channel", e.target.value as ChannelOption)
                    }
                    className="h-9 w-full rounded-md border border-[#DCDEE3] bg-white px-2.5 text-xs text-[#16181C] transition-colors hover:border-[#B9BDC6] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#8A1C2C]"
                  >
                    {CHANNEL_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-[#ECEDF0] pt-3 sm:grid-cols-2">
                <fieldset>
                  <legend className="mb-1.5 text-xs font-medium text-[#535A66]">
                    传播语气
                  </legend>
                  <div className="space-y-0.5">
                    {TONE_OPTIONS.map((opt) => {
                      const active = input.tone === opt
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => updateField("tone", opt as ToneOption)}
                          aria-pressed={active}
                          className={`flex min-h-7.5 w-full touch-manipulation items-center justify-between border-l-2 px-2.5 text-left text-xs transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#8A1C2C] ${
                            active
                              ? "border-[#8A1C2C] bg-[#FAF4F5] font-semibold text-[#6F1623]"
                              : "border-transparent text-[#4B525E] hover:border-[#CFD3DB] hover:text-[#16181C]"
                          }`}
                        >
                          <span className="truncate">{opt}</span>
                          {active && (
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#8A1C2C]" aria-hidden="true" />
                          )}
                        </button>
                      )
                    })}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="mb-1.5 text-xs font-medium text-[#535A66]">
                    视觉风格
                  </legend>
                  <div className="space-y-0.5">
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
                          className={`flex min-h-7.5 w-full touch-manipulation items-center justify-between border-l-2 px-2.5 text-left text-xs transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#8A1C2C] ${
                            active
                              ? "border-[#16181C] bg-[#F2F3F5] font-semibold text-[#16181C]"
                              : "border-transparent text-[#4B525E] hover:border-[#CFD3DB] hover:text-[#16181C]"
                          }`}
                        >
                          <span className="truncate">{opt}</span>
                          {active && (
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#16181C]" aria-hidden="true" />
                          )}
                        </button>
                      )
                    })}
                  </div>
                </fieldset>
              </div>

              {/* 唯一实心主提交按钮 */}
              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleGenerateClick}
                  disabled={status === "loading"}
                  className="inline-flex min-h-10 w-full touch-manipulation items-center justify-center gap-2 rounded-md bg-[#8A1C2C] px-5 text-[13.5px] font-medium text-white transition-colors duration-150 hover:bg-[#701522] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1C2C]"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2
                        className="h-3.5 w-3.5 animate-spin motion-reduce:animate-none"
                        aria-hidden="true"
                      />
                      <span>生成三套方向…</span>
                    </>
                  ) : (
                    <span>Generate 生成三套方向</span>
                  )}
                </button>

                {generationError && (
                  <div
                    role="alert"
                    className="flex flex-wrap items-center justify-between gap-2 border-l-2 border-[#A6212C] bg-[#FDF5F6] px-3 py-2 text-xs text-[#7F1922]"
                  >
                    <span className="min-w-0 leading-[1.5]">{generationError}</span>
                    <div className="flex shrink-0 items-center gap-2.5">
                      <button
                        type="button"
                        onClick={retryGenerate}
                        className="inline-flex min-h-7 touch-manipulation items-center gap-1 font-semibold text-[#8A1C2C] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1C2C]"
                      >
                        <RotateCcw className="h-3 w-3" aria-hidden="true" />
                        <span>忽略限制重试</span>
                      </button>
                      {hasUnsyncedBrief && (
                        <button
                          type="button"
                          onClick={() => updateField("brief", appliedInput.brief)}
                          className="inline-flex min-h-7 touch-manipulation items-center text-[#535A66] hover:text-[#16181C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1C2C]"
                        >
                          还原上轮
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* 右 7 列：中文策展审稿文案、分镜与量化细目 */}
            <section
              aria-labelledby="dpc-editorial-heading"
              className={`min-w-0 transition-opacity duration-150 lg:col-span-7 lg:border-l lg:border-[#E7E8EC] lg:pl-10 ${
                status === "loading" ? "opacity-60" : "opacity-100"
              }`}
            >
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div className="min-w-0 space-y-3.5">
                  <h3
                    id="dpc-editorial-heading"
                    className="text-xs font-semibold text-[#535A66]"
                  >
                    方向 {currentDirection.key} 审稿正文
                  </h3>

                  <p
                    className="text-[16px] font-semibold leading-[1.6] text-[#8A1C2C]"
                    style={{ fontFamily: SERIF_FONT }}
                  >
                    {currentDirection.deliverables.hook}
                  </p>

                  <p className="max-w-[36em] text-[13.5px] leading-[1.82] text-[#353B46]">
                    {currentDirection.deliverables.body}
                  </p>

                  <p className="max-w-[36em] border-t border-[#ECEDF0] pt-3 text-xs leading-[1.75] text-[#535A66]">
                    {currentDirection.heroSceneDescription}
                  </p>

                  <dl className="space-y-1.5 pt-1 text-xs leading-[1.6]">
                    <div className="flex gap-3">
                      <dt className="w-14 shrink-0 text-[#535A66]">行动号召</dt>
                      <dd className="min-w-0 font-medium text-[#16181C]">
                        {currentDirection.deliverables.cta}
                      </dd>
                    </div>
                    <div className="flex gap-3">
                      <dt className="w-14 shrink-0 text-[#535A66]">交付形态</dt>
                      <dd className="min-w-0 text-[#3F4652]">
                        {currentDirection.deliverables.format}
                      </dd>
                    </div>
                    <div className="flex gap-3">
                      <dt className="w-14 shrink-0 text-[#535A66]">发布排期</dt>
                      <dd className="min-w-0 text-[#3F4652]">
                        {currentDirection.deliverables.schedule}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="min-w-0 space-y-6">
                  <div>
                    <div className="mb-2.5 flex items-baseline justify-between text-xs">
                      <h3 className="font-semibold text-[#535A66]">首支素材分镜</h3>
                      <span className="text-[11px] text-[#535A66]">
                        {currentDirection.metrics.confidence}
                      </span>
                    </div>
                    <ol className="divide-y divide-[#ECEDF0] border-y border-[#E5E6EA]">
                      {currentDirection.storyboard.map((step) => (
                        <li
                          key={step.beat}
                          className="flex items-baseline justify-between gap-3 py-2.5 text-xs"
                        >
                          <div className="min-w-0">
                            <p className="font-medium text-[#16181C]">{step.beat}</p>
                            <p className="mt-0.5 leading-[1.6] text-[#535A66]">
                              {step.visual}
                            </p>
                          </div>
                          <span className="shrink-0 tabular-nums text-[#8A1C2C]">
                            {step.duration}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div>
                    <div className="mb-2.5 flex items-baseline justify-between text-xs">
                      <h3 className="font-semibold text-[#535A66]">渠道构成与增幅</h3>
                      <span className="text-[11px] text-[#535A66]">模拟预估</span>
                    </div>

                    <div className="mb-4 grid grid-cols-3 gap-3 border-b border-[#ECEDF0] pb-3.5 text-xs tabular-nums">
                      <div className="min-w-0">
                        <span className="block text-[11px] text-[#535A66]">Reach</span>
                        <span className="text-sm font-semibold text-[#16181C]">
                          {currentDirection.metrics.reach}
                        </span>
                        <span className="block text-[11px] text-[#8A1C2C]">
                          {currentDirection.metrics.reachDelta}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[11px] text-[#535A66]">CTR</span>
                        <span className="text-sm font-semibold text-[#16181C]">
                          {currentDirection.metrics.ctr}
                        </span>
                        <span className="block text-[11px] text-[#8A1C2C]">
                          {currentDirection.metrics.ctrDelta}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[11px] text-[#535A66]">Conversion</span>
                        <span className="text-sm font-semibold text-[#16181C]">
                          {currentDirection.metrics.conversion}
                        </span>
                        <span className="block text-[11px] text-[#8A1C2C]">
                          {currentDirection.metrics.conversionDelta}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {currentDirection.metrics.channelBreakdown.map((ch) => (
                        <li key={ch.label} className="text-xs">
                          <div className="flex justify-between gap-2 text-[#3F4652]">
                            <span>{ch.label}</span>
                            <span className="tabular-nums font-medium text-[#16181C]">
                              {ch.share}%
                            </span>
                          </div>
                          <div className="mt-1 h-[2px] w-full bg-[#ECEEF2]">
                            <div
                              className="h-full bg-[#2B303A]"
                              style={{ width: `${ch.share}%` }}
                            />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* 底部极简档案带：画廊石膏灰底、无框表行、幽灵载入动作 */}
      <section
        aria-labelledby="dpc-archive-heading"
        className="w-full border-t border-[#E4E5E9] bg-[#F6F6F4]"
      >
        <div className="mx-auto max-w-[1440px] px-5 py-6 sm:px-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-baseline gap-3">
              <h2
                id="dpc-archive-heading"
                className="text-sm font-semibold text-[#16181C]"
              >
                最近保存档案
              </h2>
              <span className="text-xs tabular-nums text-[#535A66]">
                {records.length} 条记录
              </span>
            </div>

            {deletedBackup && (
              <div
                role="status"
                className="flex items-center gap-2 text-xs text-[#4B525E]"
              >
                <span>已移除「{deletedBackup.title}」</span>
                <button
                  type="button"
                  onClick={handleUndoRemove}
                  className="inline-flex items-center gap-1 font-medium text-[#8A1C2C] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1C2C]"
                >
                  <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>撤销移除</span>
                </button>
              </div>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#DFE1E6] text-[#535A66]">
                  <th scope="col" className="py-2 pr-4 font-medium">
                    方案与渠道
                  </th>
                  <th scope="col" className="px-3 py-2 text-right font-medium">
                    Reach
                  </th>
                  <th scope="col" className="px-3 py-2 text-right font-medium">
                    CTR
                  </th>
                  <th scope="col" className="px-3 py-2 text-right font-medium">
                    Conversion
                  </th>
                  <th scope="col" className="py-2 pl-4 text-right font-medium">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E8EC]">
                {records.map((rec) => (
                  <tr
                    key={rec.id}
                    className="transition-colors duration-100 hover:bg-white/75"
                  >
                    <td className="py-2.5 pr-4">
                      <span className="font-medium text-[#16181C]">{rec.title}</span>
                      <span className="ml-3 text-[11px] text-[#535A66]">
                        {rec.savedAtLabel} {rec.channel}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-right tabular-nums text-[#2A303A]">
                      {rec.reach}
                    </td>
                    <td className="px-3 py-2.5 text-right tabular-nums text-[#2A303A]">
                      {rec.ctr}
                    </td>
                    <td className="px-3 py-2.5 text-right tabular-nums text-[#2A303A]">
                      {rec.conversion}
                    </td>
                    <td className="py-2.5 pl-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => loadRecord(rec)}
                          className="inline-flex min-h-7 touch-manipulation items-center rounded px-2 font-medium text-[#8A1C2C] transition-colors hover:bg-[#F5E6E9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1C2C]"
                        >
                          载入
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveWithUndo(rec)}
                          aria-label={`移除记录 ${rec.title}`}
                          className="inline-flex min-h-7 min-w-7 touch-manipulation items-center justify-center rounded text-[#5E6673] transition-colors hover:bg-[#FDECEE] hover:text-[#A6212C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6212C]"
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
    </div>
  )
}
