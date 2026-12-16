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
  History,
  Loader2,
  MoreHorizontal,
  RotateCcw,
  Save,
  Trash2,
  Undo2,
  X,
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

export function DesignCraftShowcase() {
  const studio = useMuseStudioController({
    showcaseId: "design-craft",
    skillCombo: "design-craft",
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

  const [historyOpen, setHistoryOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [deletedBackup, setDeletedBackup] = useState<SavedCampaignRecord | null>(null)

  const briefRef = useRef<HTMLTextAreaElement | null>(null)
  const historyTriggerRef = useRef<HTMLButtonElement | null>(null)
  const lastHistoryInvokerRef = useRef<HTMLButtonElement | null>(null)
  const drawerCloseRef = useRef<HTMLButtonElement | null>(null)
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null)
  const menuContainerRef = useRef<HTMLDivElement | null>(null)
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

  const openHistoryDrawer = (invoker?: HTMLButtonElement | null) => {
    lastHistoryInvokerRef.current = invoker ?? historyTriggerRef.current
    setHistoryOpen(true)
  }

  const closeHistoryDrawer = () => {
    setHistoryOpen(false)
    lastHistoryInvokerRef.current?.focus()
  }

  useEffect(() => {
    if (!historyOpen) return
    drawerCloseRef.current?.focus()
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setHistoryOpen(false)
        lastHistoryInvokerRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [historyOpen])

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
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % DIRECTION_KEYS.length
    else if (event.key === "ArrowLeft")
      nextIdx = (idx - 1 + DIRECTION_KEYS.length) % DIRECTION_KEYS.length
    else if (event.key === "Home") nextIdx = 0
    else if (event.key === "End") nextIdx = DIRECTION_KEYS.length - 1
    else return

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

  const handleLoadAndClose = (record: SavedCampaignRecord) => {
    loadRecord(record)
    closeHistoryDrawer()
  }

  return (
    <div
      className="min-h-dvh w-full overflow-x-clip bg-[#F3F3F1] text-[#171918]"
      style={{
        fontFamily:
          '"PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", sans-serif',
      }}
    >
      <div inert={historyOpen || undefined}>
      {/* 单行克制工具顶栏：仅保留身份、状态、无框工具动作与溢出菜单 */}
      <header className="sticky top-0 z-20 border-b border-[#E4E3DE] bg-[#F3F3F1]/95 backdrop-blur-xs">
        <div className="mx-auto flex min-h-13 max-w-[1440px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:px-7">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 className="truncate text-[15px] font-semibold tracking-[-0.01em] text-[#151817]">
              Muse · AI Campaign Studio
            </h1>
            <span className="shrink-0 text-xs tabular-nums text-[#585E5B]">
              第 {revision} 轮
            </span>
            {hasUnsyncedBrief && (
              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-[#8A5A10]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#B47818]"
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
              className="inline-flex min-h-9 sm:min-h-8 touch-manipulation items-center gap-1.5 rounded-md px-2.5 text-[#2C312E] transition-colors duration-150 hover:bg-[#E7E6E0] hover:text-[#151817] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5E4B]"
            >
              <Save className="h-3.5 w-3.5 text-[#585E5B]" aria-hidden="true" />
              <span>Save</span>
            </button>

            <button
              type="button"
              onClick={() => handleExport("md")}
              className="inline-flex min-h-9 sm:min-h-8 touch-manipulation items-center gap-1.5 rounded-md px-2.5 text-[#2C312E] transition-colors duration-150 hover:bg-[#E7E6E0] hover:text-[#151817] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5E4B]"
            >
              <Download className="h-3.5 w-3.5 text-[#585E5B]" aria-hidden="true" />
              <span>Export</span>
            </button>

            <button
              ref={historyTriggerRef}
              type="button"
              onClick={(e) => openHistoryDrawer(e.currentTarget)}
              aria-expanded={historyOpen}
              aria-controls="dc-history-drawer"
              className="inline-flex min-h-9 sm:min-h-8 touch-manipulation items-center gap-1.5 rounded-md px-2.5 text-[#2C312E] transition-colors duration-150 hover:bg-[#E7E6E0] hover:text-[#151817] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5E4B]"
            >
              <History className="h-3.5 w-3.5 text-[#585E5B]" aria-hidden="true" />
              <span>记录</span>
              <span className="tabular-nums text-[#585E5B]">{records.length}</span>
            </button>

            <div ref={menuContainerRef} className="relative">
              <button
                ref={menuTriggerRef}
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="更多操作"
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                className="inline-flex min-h-9 min-w-9 sm:min-h-8 sm:min-w-8 touch-manipulation items-center justify-center rounded-md text-[#474D4A] transition-colors duration-150 hover:bg-[#E7E6E0] hover:text-[#151817] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5E4B]"
              >
                <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-1.5 w-44 rounded-lg border border-[#E0DFDA] bg-white p-1 text-xs text-[#1D211F] shadow-[0_12px_28px_-12px_rgba(23,25,24,0.18)]"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      handleExport("md")
                      setMenuOpen(false)
                    }}
                    className="flex min-h-8 w-full items-center rounded-md px-2.5 text-left transition-colors duration-100 hover:bg-[#F3F3F1] focus-visible:bg-[#F3F3F1] focus-visible:outline-none"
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
                    className="flex min-h-8 w-full items-center rounded-md px-2.5 text-left transition-colors duration-100 hover:bg-[#F3F3F1] focus-visible:bg-[#F3F3F1] focus-visible:outline-none"
                  >
                    导出 JSON (.json)
                  </button>
                  <div className="my-1 h-px bg-[#ECEBE6]" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      resetDraft()
                      setMenuOpen(false)
                    }}
                    className="flex min-h-8 w-full items-center rounded-md px-2.5 text-left text-[#585E5B] transition-colors duration-100 hover:bg-[#F3F3F1] hover:text-[#151817] focus-visible:bg-[#F3F3F1] focus-visible:outline-none"
                  >
                    恢复默认 Brief
                  </button>
                </div>
              )}
            </div>

            <span className="mx-1.5 hidden h-3.5 w-px bg-[#DCDBD5] sm:inline-block" aria-hidden="true" />

            <span className="hidden text-[#585E5B] md:inline">
              {MODEL_NAME} · design-craft
            </span>
            <span className="text-[#585E5B] md:hidden">{MODEL_NAME}</span>

            <Link
              href="/"
              className="inline-flex min-h-9 sm:min-h-8 touch-manipulation items-center rounded-md px-2 text-[#4B514E] transition-colors duration-150 hover:bg-[#E7E6E0] hover:text-[#151817] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5E4B]"
            >
              返回画廊
            </Link>
          </div>
        </div>
      </header>

      {/* 主校样台：左沉降壳体输入列（因）+ 右纯白主画布对比与实拍校样（果），首屏因果同屏 */}
      <main className="mx-auto max-w-[1440px] px-4 py-5 sm:px-7 lg:py-6">
        <div aria-live="polite" className="min-h-0">
          {actionFeedback && (
            <div
              role="status"
              className="mb-4 flex items-center justify-between gap-3 border-l-2 border-[#1F5E4B] bg-white px-3.5 py-2 text-xs text-[#1E3B31]"
            >
              <span className="inline-flex items-center gap-2">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#1F5E4B]" aria-hidden="true" />
                <span>{actionFeedback}</span>
              </span>
              <button
                type="button"
                onClick={(e) => openHistoryDrawer(e.currentTarget)}
                className="shrink-0 font-medium text-[#1F5E4B] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5E4B]"
              >
                查看记录
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[336px_minmax(0,1fr)] lg:gap-7">
          {/* 左侧：直接落在微暖灰壳体上的无框输入列 */}
          <aside aria-labelledby="dc-brief-heading" className="min-w-0 space-y-5">
            <div>
              <div className="mb-2 flex items-baseline justify-between gap-2">
                <label
                  id="dc-brief-heading"
                  htmlFor="dc-brief"
                  className="text-xs font-semibold text-[#171918]"
                >
                  新品 Brief
                </label>
                <span className="text-[11px] tabular-nums text-[#585E5B]">
                  {input.brief.trim().length} / 500
                </span>
              </div>

              <textarea
                ref={briefRef}
                id="dc-brief"
                name="campaign_brief"
                autoComplete="off"
                rows={5}
                value={input.brief}
                onChange={(e) => updateField("brief", e.target.value)}
                onKeyDown={handleBriefKeyDown}
                aria-invalid={Boolean(validationError)}
                aria-describedby={validationError ? "dc-brief-error" : undefined}
                placeholder="输入新品名称、核心卖点、受众与发布节点…"
                className={`w-full resize-y rounded-lg border bg-white px-3.5 py-2.5 text-[13.5px] leading-[1.72] text-[#171918] placeholder:text-[#777D7A] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#1F5E4B] ${
                  validationError
                    ? "border-[#B43326]"
                    : "border-[#DFDDD7] hover:border-[#C2C0B9]"
                }`}
              />

              {validationError && (
                <p
                  id="dc-brief-error"
                  role="alert"
                  className="mt-1.5 flex items-start gap-1.5 text-xs leading-[1.5] text-[#A92B20]"
                >
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{validationError}</span>
                </p>
              )}
            </div>

            <div className="space-y-4 border-t border-[#E4E3DE] pt-4">
              <div>
                <label
                  htmlFor="dc-audience"
                  className="mb-1.5 block text-xs font-medium text-[#474D4A]"
                >
                  目标受众
                </label>
                <select
                  id="dc-audience"
                  value={input.audience}
                  onChange={(e) =>
                    updateField("audience", e.target.value as AudienceOption)
                  }
                  className="h-9 w-full rounded-md border border-[#DFDDD7] bg-white px-2.5 text-[13px] text-[#171918] transition-colors duration-150 hover:border-[#C2C0B9] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#1F5E4B]"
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
                  htmlFor="dc-channel"
                  className="mb-1.5 block text-xs font-medium text-[#474D4A]"
                >
                  主力渠道
                </label>
                <select
                  id="dc-channel"
                  value={input.channel}
                  onChange={(e) =>
                    updateField("channel", e.target.value as ChannelOption)
                  }
                  className="h-9 w-full rounded-md border border-[#DFDDD7] bg-white px-2.5 text-[13px] text-[#171918] transition-colors duration-150 hover:border-[#C2C0B9] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#1F5E4B]"
                >
                  {CHANNEL_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset>
                <legend className="mb-1.5 text-xs font-medium text-[#474D4A]">
                  传播语气
                </legend>
                <div className="space-y-0.5">
                  {TONE_OPTIONS.map((opt) => {
                    const selected = input.tone === opt
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => updateField("tone", opt as ToneOption)}
                        aria-pressed={selected}
                        className={`flex min-h-8.5 w-full touch-manipulation items-center justify-between border-l-2 px-2.5 py-1 text-left text-[12.5px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1F5E4B] ${
                          selected
                            ? "border-[#1F5E4B] bg-[#E8ECE9] font-semibold text-[#164234]"
                            : "border-transparent text-[#474D4A] hover:border-[#CBCAC3] hover:text-[#171918]"
                        }`}
                      >
                        <span>{opt}</span>
                        {selected && (
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#1F5E4B]" aria-hidden="true" />
                        )}
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <fieldset>
                <legend className="mb-1.5 text-xs font-medium text-[#474D4A]">
                  视觉风格
                </legend>
                <div className="grid grid-cols-2 gap-1 rounded-md bg-[#EAE9E4] p-1">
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
                        className={`min-h-8 touch-manipulation rounded-[5px] px-2.5 py-1 text-left text-xs transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1F5E4B] ${
                          selected
                            ? "bg-white font-semibold text-[#171918] shadow-[0_1px_2px_rgba(23,25,24,0.08)]"
                            : "text-[#505653] hover:text-[#171918]"
                        }`}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
              </fieldset>
            </div>

            {/* 唯一实心主提交动作 */}
            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={handleGenerateClick}
                disabled={status === "loading"}
                className="inline-flex min-h-10 w-full touch-manipulation items-center justify-center gap-2 rounded-lg bg-[#171918] px-4 text-[13.5px] font-medium text-white transition-colors duration-150 hover:bg-[#2A2E2C] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5E4B]"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin motion-reduce:animate-none" aria-hidden="true" />
                    <span>生成三套方向…</span>
                  </>
                ) : (
                  <span>Generate 生成三套方向</span>
                )}
              </button>

              {/* 自然触发的可恢复单行内联失败条 */}
              {generationError && (
                <div
                  role="alert"
                  className="flex flex-wrap items-center justify-between gap-2 border-l-2 border-[#A92B20] bg-white px-3 py-2 text-xs text-[#8A2319]"
                >
                  <span className="min-w-0 leading-[1.5]">{generationError}</span>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={retryGenerate}
                      className="inline-flex min-h-7 touch-manipulation items-center gap-1 font-semibold text-[#A92B20] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A92B20]"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      <span>忽略限制重试</span>
                    </button>
                    {hasUnsyncedBrief && (
                      <button
                        type="button"
                        onClick={() => updateField("brief", appliedInput.brief)}
                        className="inline-flex min-h-7 touch-manipulation items-center text-[#585E5B] hover:text-[#171918] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5E4B]"
                      >
                        还原上轮
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* 右侧：纯白主校样画布（顶部去框化同尺度 A/B/C 对比轨 + 下方实拍校样与交付稿） */}
          <section
            aria-labelledby="dc-proof-heading"
            className="min-w-0 overflow-hidden rounded-xl border border-[#E4E3DE] bg-white"
          >
            {/* 同尺度对比条：零胶囊、零嵌套卡片，靠顶部 2px 指示线与对齐数据标尺区分 */}
            <div className="border-b border-[#ECEBE6]">
              <div className="flex items-center justify-between gap-3 px-5 py-2.5 text-xs text-[#585E5B]">
                <h2 id="dc-proof-heading" className="font-medium text-[#171918]">
                  A / B / C 方案对比
                </h2>
                <div className="flex items-center gap-3">
                  {status === "loading" && (
                    <span className="inline-flex items-center gap-1.5 text-[#1F5E4B]">
                      <Loader2 className="h-3 w-3 animate-spin motion-reduce:animate-none" aria-hidden="true" />
                      <span>同步中…</span>
                    </span>
                  )}
                  <span>模拟预估</span>
                </div>
              </div>

              <div
                role="tablist"
                aria-label="切换 A B C 三个创意方向"
                className="grid grid-cols-1 divide-y divide-[#ECEBE6] border-t border-[#ECEBE6] md:grid-cols-3 md:divide-x md:divide-y-0"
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
                      id={`dc-tab-${key}`}
                      aria-selected={selected}
                      aria-controls="dc-proof-panel"
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActiveDirection(key)}
                      onKeyDown={(e) => handleTabKeyDown(e, key)}
                      className={`relative min-w-0 touch-manipulation px-5 py-3.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1F5E4B] ${
                        selected ? "bg-[#FAFBF9]" : "bg-white hover:bg-[#FAF9F7]"
                      }`}
                    >
                      <span
                        className={`absolute inset-x-0 top-0 h-[2px] ${
                          selected ? "bg-[#1F5E4B]" : "bg-transparent"
                        }`}
                        aria-hidden="true"
                      />

                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className={`text-xs font-semibold ${
                            selected ? "text-[#1F5E4B]" : "text-[#585E5B]"
                          }`}
                        >
                          方向 {key}
                        </span>
                        <span className="truncate text-xs text-[#585E5B]">
                          {dir.title}
                        </span>
                      </div>

                      <div className="mt-3 space-y-2 text-xs">
                        <div>
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-[#5E6461]">Reach</span>
                            <span className="font-semibold tabular-nums text-[#171918]">
                              {dir.metrics.reach}
                            </span>
                          </div>
                          <div className="mt-1 h-[2px] w-full bg-[#ECEBE6]">
                            <div
                              className={`h-full transition-[width] duration-200 ${
                                selected ? "bg-[#1F5E4B]" : "bg-[#B8BDB9]"
                              }`}
                              style={{ width: `${reachPct}%` }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-[#5E6461]">CTR</span>
                            <span className="font-semibold tabular-nums text-[#171918]">
                              {dir.metrics.ctr}
                            </span>
                          </div>
                          <div className="mt-1 h-[2px] w-full bg-[#ECEBE6]">
                            <div
                              className={`h-full transition-[width] duration-200 ${
                                selected ? "bg-[#1F5E4B]" : "bg-[#B8BDB9]"
                              }`}
                              style={{ width: `${ctrPct}%` }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-[#5E6461]">Conversion</span>
                            <span className="font-semibold tabular-nums text-[#171918]">
                              {dir.metrics.conversion}
                            </span>
                          </div>
                          <div className="mt-1 h-[2px] w-full bg-[#ECEBE6]">
                            <div
                              className={`h-full transition-[width] duration-200 ${
                                selected ? "bg-[#1F5E4B]" : "bg-[#B8BDB9]"
                              }`}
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

            {/* 选中方向实时校样区 */}
            <div
              id="dc-proof-panel"
              role="tabpanel"
              aria-labelledby={`dc-tab-${activeDirection}`}
              className={`p-5 transition-opacity duration-150 sm:p-7 ${
                status === "loading" ? "opacity-60" : "opacity-100"
              }`}
            >
              <div className="grid grid-cols-1 gap-7 xl:grid-cols-[minmax(0,1.16fr)_minmax(0,0.84fr)]">
                {/* 视觉校样主列 */}
                <div className="min-w-0 space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#585E5B]">
                    <span className="font-medium text-[#1F5E4B]">
                      方向 {currentDirection.key} · {currentDirection.angle}
                    </span>
                    <span>{currentDirection.tagline}</span>
                  </div>

                  <h3 className="text-balance text-2xl font-semibold leading-[1.34] text-[#151817] sm:text-[26px]">
                    {currentDirection.headline}
                  </h3>

                  <p className="max-w-[36em] text-sm leading-[1.78] text-[#474D4A]">
                    {currentDirection.subheadline}
                  </p>

                  <figure className="m-0">
                    <div className="relative aspect-[14/9] w-full overflow-hidden rounded-lg bg-[#171A19]">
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
                    <figcaption className="mt-2.5 space-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                        <span className="font-medium text-[#171918]">
                          {currentDirection.heroSceneTitle}
                        </span>
                        <span className="text-[#585E5B]">
                          {appliedInput.visualStyle} · {currentVisual.lightingNote}
                        </span>
                      </div>
                      <p className="max-w-[38em] text-xs leading-[1.75] text-[#545A57]">
                        {currentDirection.heroSceneDescription}
                      </p>
                    </figcaption>
                  </figure>
                </div>

                {/* 交付文案、指标细目与分镜右栏（无嵌套卡片、无胶囊阵） */}
                <div className="min-w-0 space-y-6 xl:border-l xl:border-[#ECEBE6] xl:pl-7">
                  {/* 模拟指标三元组 */}
                  <div className="space-y-2.5 border-b border-[#ECEBE6] pb-5">
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="font-medium text-[#171918]">指标细目</span>
                      <span className="text-[#585E5B]">
                        {currentDirection.metrics.confidence}
                      </span>
                    </div>

                    <dl className="grid grid-cols-3 gap-3 pt-1">
                      <div className="min-w-0">
                        <dt className="text-[11px] text-[#585E5B]">Reach</dt>
                        <dd className="mt-0.5 text-base font-semibold tabular-nums text-[#171918]">
                          {currentDirection.metrics.reach}
                        </dd>
                        <dd className="text-[11px] tabular-nums text-[#1F5E4B]">
                          {currentDirection.metrics.reachDelta}
                        </dd>
                      </div>
                      <div className="min-w-0">
                        <dt className="text-[11px] text-[#585E5B]">CTR</dt>
                        <dd className="mt-0.5 text-base font-semibold tabular-nums text-[#171918]">
                          {currentDirection.metrics.ctr}
                        </dd>
                        <dd className="text-[11px] tabular-nums text-[#1F5E4B]">
                          {currentDirection.metrics.ctrDelta}
                        </dd>
                      </div>
                      <div className="min-w-0">
                        <dt className="text-[11px] text-[#585E5B]">Conversion</dt>
                        <dd className="mt-0.5 text-base font-semibold tabular-nums text-[#171918]">
                          {currentDirection.metrics.conversion}
                        </dd>
                        <dd className="text-[11px] tabular-nums text-[#1F5E4B]">
                          {currentDirection.metrics.conversionDelta}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* 渠道正文 */}
                  <div className="space-y-2.5 border-b border-[#ECEBE6] pb-5">
                    <h4 className="text-xs font-medium text-[#171918]">渠道文案</h4>
                    <p className="text-[13.5px] font-medium leading-[1.6] text-[#184B3B]">
                      {currentDirection.deliverables.hook}
                    </p>
                    <p className="max-w-[34em] text-[13px] leading-[1.78] text-[#474D4A]">
                      {currentDirection.deliverables.body}
                    </p>
                    <dl className="space-y-1.5 pt-2 text-xs leading-[1.6]">
                      <div className="flex gap-3">
                        <dt className="w-14 shrink-0 text-[#585E5B]">行动号召</dt>
                        <dd className="min-w-0 text-[#171918]">
                          {currentDirection.deliverables.cta}
                        </dd>
                      </div>
                      <div className="flex gap-3">
                        <dt className="w-14 shrink-0 text-[#585E5B]">交付形态</dt>
                        <dd className="min-w-0 text-[#474D4A]">
                          {currentDirection.deliverables.format}
                        </dd>
                      </div>
                      <div className="flex gap-3">
                        <dt className="w-14 shrink-0 text-[#585E5B]">发布节奏</dt>
                        <dd className="min-w-0 text-[#474D4A]">
                          {currentDirection.deliverables.schedule}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* 分镜节奏 + 渠道构成 */}
                  <div className="space-y-5">
                    <div>
                      <h4 className="mb-2 text-xs font-medium text-[#171918]">
                        分镜节奏
                      </h4>
                      <ol className="divide-y divide-[#F0EFEA]">
                        {currentDirection.storyboard.map((item) => (
                          <li
                            key={item.beat}
                            className="flex items-baseline justify-between gap-3 py-2 text-xs"
                          >
                            <div className="min-w-0">
                              <span className="font-medium text-[#171918]">
                                {item.beat}
                              </span>
                              <span className="ml-2 text-[#545A57]">
                                {item.visual}
                              </span>
                            </div>
                            <span className="shrink-0 tabular-nums text-[#585E5B]">
                              {item.duration}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div>
                      <div className="mb-2 flex items-baseline justify-between text-xs">
                        <h4 className="font-medium text-[#171918]">渠道曝光占比</h4>
                        <span className="text-[11px] text-[#585E5B]">模拟预估</span>
                      </div>
                      <ul className="space-y-2">
                        {currentDirection.metrics.channelBreakdown.map((ch) => (
                          <li key={ch.label} className="text-xs">
                            <div className="flex justify-between gap-2 text-[#474D4A]">
                              <span>{ch.label}</span>
                              <span className="tabular-nums font-medium text-[#171918]">
                                {ch.share}%
                              </span>
                            </div>
                            <div className="mt-1 h-[2px] w-full bg-[#ECEBE6]">
                              <div
                                className="h-full bg-[#3A433F]"
                                style={{ width: `${ch.share}%` }}
                              />
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 画布底栏：极安静的单行最近记录入口 */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#ECEBE6] bg-[#FAF9F7] px-5 py-2.5 text-xs text-[#585E5B]">
              <div className="flex min-w-0 items-baseline gap-2 truncate">
                <span className="shrink-0 text-[#474D4A]">最近保存</span>
                {records[0] ? (
                  <>
                    <span className="truncate font-medium text-[#171918]">
                      {records[0].title}
                    </span>
                    <span className="shrink-0 tabular-nums text-[#616764]">
                      {records[0].savedAtLabel}
                    </span>
                  </>
                ) : (
                  <span>暂无本地记录</span>
                )}
              </div>
              <button
                type="button"
                onClick={(e) => openHistoryDrawer(e.currentTarget)}
                className="shrink-0 font-medium text-[#1F5E4B] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5E4B]"
              >
                全部 {records.length} 条记录
              </button>
            </div>
          </section>
        </div>
      </main>
      </div>

      {/* 按需滑出抽屉：最近保存的活动记录（背景 inert，Esc 归位触发按钮焦点） */}
      {historyOpen && (
        <div className="fixed inset-0 z-40 flex justify-end">
          <div
            className="fixed inset-0 bg-[#171918]/20 transition-opacity duration-200"
            aria-hidden="true"
            onClick={closeHistoryDrawer}
          />
          <aside
            id="dc-history-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dc-drawer-title"
            className="relative z-10 flex h-full w-full max-w-[420px] flex-col overscroll-contain border-l border-[#E4E3DE] bg-white shadow-[-16px_0_40px_-16px_rgba(23,25,24,0.16)]"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#ECEBE6] px-5 py-3.5">
              <div className="flex items-baseline gap-2">
                <h2 id="dc-drawer-title" className="text-sm font-semibold text-[#171918]">
                  最近保存记录
                </h2>
                <span className="text-xs tabular-nums text-[#585E5B]">
                  {records.length} 条
                </span>
              </div>
              <button
                ref={drawerCloseRef}
                type="button"
                onClick={closeHistoryDrawer}
                aria-label="关闭最近记录"
                className="inline-flex min-h-8 min-w-8 touch-manipulation items-center justify-center rounded-md text-[#585E5B] transition-colors hover:bg-[#F3F3F1] hover:text-[#171918] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5E4B]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {deletedBackup && (
              <div
                role="status"
                className="flex items-center justify-between gap-2 border-b border-[#ECEBE6] bg-[#FAF9F7] px-5 py-2.5 text-xs text-[#474D4A]"
              >
                <span className="truncate">已移除「{deletedBackup.title}」</span>
                <button
                  type="button"
                  onClick={handleUndoRemove}
                  className="inline-flex shrink-0 items-center gap-1 font-medium text-[#1F5E4B] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5E4B]"
                >
                  <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>撤销</span>
                </button>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-5 py-2">
              {records.length === 0 ? (
                <p className="py-10 text-center text-xs text-[#585E5B]">
                  暂无已保存版本，点击顶栏 Save 可写入本地记录。
                </p>
              ) : (
                <ul className="divide-y divide-[#EFECE6]">
                  {records.map((rec) => (
                    <li key={rec.id} className="py-3.5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-medium text-[#171918]">
                            {rec.title}
                          </p>
                          <p className="mt-0.5 truncate text-[11px] text-[#585E5B]">
                            {rec.savedAtLabel} · {rec.channel}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleLoadAndClose(rec)}
                            className="inline-flex min-h-7 touch-manipulation items-center rounded px-2 text-xs font-medium text-[#1F5E4B] transition-colors hover:bg-[#EFF5F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5E4B]"
                          >
                            载入
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveWithUndo(rec)}
                            aria-label={`移除记录 ${rec.title}`}
                            className="inline-flex min-h-7 min-w-7 touch-manipulation items-center justify-center rounded text-[#676D6A] transition-colors hover:bg-[#FDF2F0] hover:text-[#A92B20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A92B20]"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-2 flex items-center gap-4 text-[11px] tabular-nums text-[#474D4A]">
                        <span>Reach {rec.reach}</span>
                        <span>CTR {rec.ctr}</span>
                        <span>Conv {rec.conversion}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
