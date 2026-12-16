"use client"

import { type CSSProperties, useEffect, useRef, useState } from "react"
import Link from "next/link"
import {
  AlertCircle,
  BookmarkCheck,
  Check,
  Download,
  History,
  Layers,
  Loader2,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  Undo2,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

import {
  AUDIENCE_OPTIONS,
  CHANNEL_OPTIONS,
  MODEL_NAME,
  TONE_OPTIONS,
  VISUAL_STYLE_OPTIONS,
  type AudienceOption,
  type ChannelOption,
  type DirectionKey,
  type SavedCampaignRecord,
  type ToneOption,
  type VisualStyleOption,
  useMuseStudioController,
} from "./core"

const DIRECTION_KEYS: DirectionKey[] = ["A", "B", "C"]

const NUMBER_FMT = new Intl.NumberFormat("zh-CN", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

const PERCENT_FMT = new Intl.NumberFormat("zh-CN", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

// 页面级语义 Token（不改动共享 globals.css 或 components/ui）
const PAGE_THEME_STYLE: CSSProperties = {
  "--background": "oklch(0.985 0.003 248)",
  "--foreground": "oklch(0.18 0.014 252)",
  "--card": "oklch(1 0 0)",
  "--card-foreground": "oklch(0.18 0.014 252)",
  "--primary": "oklch(0.34 0.085 248)",
  "--primary-foreground": "oklch(0.985 0.003 248)",
  "--secondary": "oklch(0.952 0.008 248)",
  "--secondary-foreground": "oklch(0.24 0.025 250)",
  "--muted": "oklch(0.958 0.006 248)",
  "--muted-foreground": "oklch(0.45 0.018 250)",
  "--accent": "oklch(0.935 0.024 244)",
  "--accent-foreground": "oklch(0.24 0.06 248)",
  "--border": "oklch(0.885 0.01 248)",
  "--input": "oklch(0.865 0.012 248)",
  "--ring": "oklch(0.46 0.095 248)",
} as CSSProperties

export function ProductPolishChainShowcase() {
  const studio = useMuseStudioController({
    showcaseId: "product-polish-chain",
    skillCombo: "impeccable + shadcn-best-practices + web-interface-guidelines",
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
    restoreRecord,
  } = studio

  const briefRef = useRef<HTMLTextAreaElement | null>(null)
  const [deletedBackup, setDeletedBackup] = useState<SavedCampaignRecord | null>(
    null
  )

  const hasUnsavedDraft = input.brief.trim() !== appliedInput.brief.trim()

  // Web Interface Guidelines：存在未同步草稿时提醒避免误离开
  useEffect(() => {
    if (!hasUnsavedDraft) return
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault()
    }
    window.addEventListener("beforeunload", onBeforeUnload)
    return () => window.removeEventListener("beforeunload", onBeforeUnload)
  }, [hasUnsavedDraft])

  const onGenerateClick = () => {
    const ok = runGenerate()
    if (!ok) {
      briefRef.current?.focus()
    }
  }

  const onSaveClick = () => {
    const ok = handleSave()
    if (!ok) {
      briefRef.current?.focus()
    }
  }

  const handleDeleteWithUndo = (record: SavedCampaignRecord) => {
    setDeletedBackup(record)
    removeRecord(record.id)
  }

  const handleUndoDelete = () => {
    if (!deletedBackup) return
    restoreRecord(deletedBackup)
    setDeletedBackup(null)
  }

  const handleDirectionChange = (next: DirectionKey) => {
    setActiveDirection(next)
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href)
      url.searchParams.set("dir", next)
      window.history.replaceState(null, "", url.toString())
    }
  }

  return (
    <div
      style={PAGE_THEME_STYLE}
      className="flex min-h-screen w-full flex-col overflow-x-clip bg-background text-foreground selection:bg-primary/15 selection:text-primary"
    >
      {/* Web Interface Guidelines：无障碍跳转链接 */}
      <a
        href="#ppc-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-primary-foreground"
      >
        跳至主工作区
      </a>

      {/* 顶部 Operate 工具栏（严格组合 shadcn 组件与语义 Token） */}
      <header className="sticky top-0 z-20 border-b border-border bg-card/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex min-w-0 flex-wrap items-center gap-2.5">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Layers className="size-4" aria-hidden="true" />
            </div>
            <h1 className="truncate text-sm font-semibold text-foreground sm:text-base">
              <span translate="no">Muse</span> · AI Campaign Studio
            </h1>
            <Badge variant="secondary">
              <span translate="no">{MODEL_NAME}</span>
            </Badge>
            <Badge variant="outline" className="max-w-full truncate">
              <span translate="no" className="truncate">
                impeccable + shadcn + WIG
              </span>
            </Badge>
            <span className="text-xs tabular-nums text-muted-foreground">
              第 {revision} 轮
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onSaveClick}
              className="touch-manipulation"
            >
              <Save data-icon="inline-start" aria-hidden="true" />
              Save 保存方案
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => handleExport("md")}
              className="touch-manipulation"
            >
              <Download data-icon="inline-start" aria-hidden="true" />
              Export 导出提案
            </Button>
            <Separator orientation="vertical" className="hidden h-5 sm:block" />
            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "touch-manipulation"
              )}
            >
              返回画廊
            </Link>
          </div>
        </div>
      </header>

      {/* 异步状态提示区（aria-live="polite"） */}
      <div aria-live="polite" className="mx-auto w-full max-w-[1400px] px-4 sm:px-6">
        {actionFeedback && (
          <div
            role="status"
            className="mt-4 flex items-center gap-2 rounded-lg border border-border bg-accent px-3.5 py-2.5 text-xs font-medium text-accent-foreground"
          >
            <Check className="size-4 shrink-0" aria-hidden="true" />
            <span>{actionFeedback}</span>
          </div>
        )}

        {deletedBackup && (
          <div
            role="status"
            className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-card px-3.5 py-2.5 text-xs text-foreground"
          >
            <span>已移除记录“{deletedBackup.title}”。</span>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="secondary"
                size="xs"
                onClick={handleUndoDelete}
                className="touch-manipulation"
              >
                <Undo2 data-icon="inline-start" aria-hidden="true" />
                撤销删除
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="xs"
                onClick={() => setDeletedBackup(null)}
                className="touch-manipulation"
              >
                关闭
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* 主工作区：左侧参数 Card + 右侧 Tabs 校样、模拟预测与记录表 */}
      <main
        id="ppc-main"
        className="mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[380px_minmax(0,1fr)]"
      >
        {/* 左侧：活动 Brief 与参数设置 Card */}
        <section aria-labelledby="ppc-form-title" className="min-w-0">
          <Card>
            <CardHeader>
              <CardTitle className="scroll-mt-20">
                <h2 id="ppc-form-title">活动 Brief 与投放参数</h2>
              </CardTitle>
              <CardDescription>
                修改参数会即时刷新预测指标；更新 Brief 后点击生成同步 A / B / C。
              </CardDescription>
              {hasUnsavedDraft && (
                <CardAction>
                  <Badge variant="secondary">待同步</Badge>
                </CardAction>
              )}
            </CardHeader>

            <CardContent className="flex flex-col gap-5">
              {/* Brief 输入字段（data-invalid + aria-invalid + 报错聚焦） */}
              <div
                data-invalid={Boolean(validationError) || undefined}
                className="flex flex-col gap-1.5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="ppc-brief"
                    className="text-xs font-medium text-foreground"
                  >
                    Campaign Brief
                  </label>
                  <span className="text-xs tabular-nums text-muted-foreground">
                    {input.brief.trim().length} / 500
                  </span>
                </div>
                <Textarea
                  ref={briefRef}
                  id="ppc-brief"
                  name="campaign_brief"
                  autoComplete="off"
                  rows={5}
                  value={input.brief}
                  onChange={(e) => updateField("brief", e.target.value)}
                  aria-invalid={Boolean(validationError)}
                  aria-describedby={
                    validationError ? "ppc-brief-error" : "ppc-brief-desc"
                  }
                  placeholder="例如：Lumen Air 3 开放式耳机，6.8g 无感佩戴，4 月 18 日首发…"
                  className="bg-background leading-relaxed"
                />
                {validationError ? (
                  <p
                    id="ppc-brief-error"
                    role="alert"
                    className="flex items-start gap-1.5 text-xs text-destructive"
                  >
                    <AlertCircle
                      className="mt-0.5 size-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{validationError}</span>
                  </p>
                ) : (
                  <p id="ppc-brief-desc" className="text-xs text-muted-foreground">
                    包含产品卖点、受众特征与发布节点（至少 12 字）。
                  </p>
                )}
              </div>

              <Separator />

              {/* 受众与渠道（严格采用 Select + SelectGroup 规范） */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="ppc-audience-trigger"
                    className="text-xs font-medium text-foreground"
                  >
                    目标受众
                  </label>
                  <Select
                    value={input.audience}
                    onValueChange={(value) => {
                      if (typeof value === "string") {
                        updateField("audience", value as AudienceOption)
                      }
                    }}
                  >
                    <SelectTrigger
                      id="ppc-audience-trigger"
                      className="h-9 w-full bg-background"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>核心目标受众</SelectLabel>
                        {AUDIENCE_OPTIONS.map((opt) => (
                          <SelectItem key={opt} value={opt}>
                            {opt}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="ppc-channel-trigger"
                    className="text-xs font-medium text-foreground"
                  >
                    投放渠道
                  </label>
                  <Select
                    value={input.channel}
                    onValueChange={(value) => {
                      if (typeof value === "string") {
                        updateField("channel", value as ChannelOption)
                      }
                    }}
                  >
                    <SelectTrigger
                      id="ppc-channel-trigger"
                      className="h-9 w-full bg-background"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>首发组合渠道</SelectLabel>
                        {CHANNEL_OPTIONS.map((opt) => (
                          <SelectItem key={opt} value={opt}>
                            {opt}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>

                <fieldset className="flex flex-col gap-2">
                  <legend className="text-xs font-medium text-foreground">
                    传播语气
                  </legend>
                  <div className="flex flex-col gap-1.5">
                    {TONE_OPTIONS.map((opt) => {
                      const active = input.tone === opt
                      return (
                        <Button
                          key={opt}
                          type="button"
                          variant={active ? "secondary" : "outline"}
                          size="sm"
                          aria-pressed={active}
                          onClick={() => updateField("tone", opt as ToneOption)}
                          className={cn(
                            "h-9 w-full justify-between touch-manipulation",
                            active && "border-primary text-primary"
                          )}
                        >
                          <span className="truncate">{opt}</span>
                          {active && (
                            <Check data-icon="inline-end" aria-hidden="true" />
                          )}
                        </Button>
                      )
                    })}
                  </div>
                </fieldset>

                <fieldset className="flex flex-col gap-2">
                  <legend className="text-xs font-medium text-foreground">
                    视觉风格
                  </legend>
                  <div className="grid grid-cols-2 gap-1.5">
                    {VISUAL_STYLE_OPTIONS.map((opt) => {
                      const active = input.visualStyle === opt
                      return (
                        <Button
                          key={opt}
                          type="button"
                          variant={active ? "default" : "outline"}
                          size="sm"
                          aria-pressed={active}
                          onClick={() =>
                            updateField("visualStyle", opt as VisualStyleOption)
                          }
                          className="h-9 w-full justify-start touch-manipulation"
                        >
                          <span className="truncate">{opt}</span>
                        </Button>
                      )
                    })}
                  </div>
                </fieldset>
              </div>

              <Separator />

              {/* 单点击区复选框（label 包裹控件，无死区） */}
              <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-border bg-muted/60 px-3 py-2.5 text-xs text-muted-foreground">
                <input
                  type="checkbox"
                  name="simulate_failure"
                  checked={simulateFailure}
                  onChange={(e) => setSimulateFailure(e.target.checked)}
                  className="mt-0.5 size-4 shrink-0 rounded border-input accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <span>下次 Generate 模拟服务异常（核验保留输入与重试流程）</span>
              </label>

              {generationError && (
                <div
                  role="alert"
                  className="flex flex-col gap-2.5 rounded-lg border border-destructive/35 bg-destructive/10 p-3.5 text-xs text-destructive"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle
                      className="mt-0.5 size-4 shrink-0"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-1">
                      <p className="font-semibold">生成未完成</p>
                      <p className="leading-relaxed">{generationError}</p>
                    </div>
                  </div>
                  <div>
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={retryGenerate}
                      className="touch-manipulation"
                    >
                      <RotateCcw data-icon="inline-start" aria-hidden="true" />
                      保留输入并重试
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>

            <CardFooter className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                size="lg"
                disabled={status === "loading"}
                onClick={onGenerateClick}
                className="h-10 flex-1 touch-manipulation"
              >
                {status === "loading" ? (
                  <>
                    <Loader2
                      data-icon="inline-start"
                      className="animate-spin motion-reduce:animate-none"
                      aria-hidden="true"
                    />
                    正在生成方案…
                  </>
                ) : (
                  <>
                    <Sparkles data-icon="inline-start" aria-hidden="true" />
                    Generate 生成方案
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        </section>

        {/* 右侧：A/B/C Tabs 主预览 + 模拟指标 Card + 最近保存 Table Card */}
        <div className="flex min-w-0 flex-col gap-6">
          <Tabs
            value={activeDirection}
            onValueChange={(value) => {
              if (value === "A" || value === "B" || value === "C") {
                handleDirectionChange(value)
              }
            }}
            className="gap-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <TabsList className="h-10 w-full sm:w-auto">
                {DIRECTION_KEYS.map((key) => (
                  <TabsTrigger
                    key={key}
                    value={key}
                    className="px-4 touch-manipulation"
                  >
                    方向 {key} · {directions[key].title}
                  </TabsTrigger>
                ))}
              </TabsList>
              <Badge variant="outline">模拟预测与主创意同步切换</Badge>
            </div>

            {DIRECTION_KEYS.map((key) => {
              const dir = directions[key]
              return (
                <TabsContent key={key} value={key} className="flex flex-col gap-6">
                  {/* 主创意预览 Card（Operate 模式加载态使用 shadcn Skeleton） */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="scroll-mt-20 text-balance text-xl font-semibold sm:text-2xl">
                        {status === "loading" ? (
                          <Skeleton className="h-7 w-3/4" />
                        ) : (
                          <h2>{dir.headline}</h2>
                        )}
                      </CardTitle>
                      <CardDescription className="max-w-[66ch] leading-relaxed">
                        {status === "loading" ? (
                          <Skeleton className="mt-1 h-4 w-2/3" />
                        ) : (
                          dir.subheadline
                        )}
                      </CardDescription>
                      <CardAction>
                        <Badge variant="secondary">方向 {dir.key}</Badge>
                      </CardAction>
                    </CardHeader>

                    <CardContent className="flex flex-col gap-5">
                      {status === "loading" ? (
                        <div
                          aria-busy="true"
                          aria-label="正在生成主创意预览内容"
                          className="flex flex-col gap-4"
                        >
                          <Skeleton className="h-44 w-full rounded-lg" />
                          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <Skeleton className="h-28 w-full rounded-lg" />
                            <Skeleton className="h-28 w-full rounded-lg" />
                          </div>
                        </div>
                      ) : (
                        <>
                          {/* 主视觉构图区块 */}
                          <div className="flex flex-col gap-3 rounded-lg bg-primary p-5 text-primary-foreground">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                              <span className="font-semibold">
                                {dir.heroSceneTitle}
                              </span>
                              <span className="opacity-85">{dir.tagline}</span>
                            </div>
                            <p className="max-w-[66ch] text-sm leading-relaxed opacity-95">
                              {dir.heroSceneDescription}
                            </p>
                            <div className="flex flex-wrap gap-2 pt-1">
                              {dir.visualCues.map((cue) => (
                                <span
                                  key={cue}
                                  className="rounded-md bg-primary-foreground/14 px-2.5 py-1 text-xs text-primary-foreground"
                                >
                                  {cue}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <div className="flex min-w-0 flex-col gap-2">
                              <h3 className="text-sm font-semibold text-foreground">
                                渠道传播文案与行动号召
                              </h3>
                              <p className="text-sm font-medium text-primary">
                                {dir.deliverables.hook}
                              </p>
                              <p className="max-w-[64ch] text-xs leading-relaxed text-muted-foreground">
                                {dir.deliverables.body}
                              </p>
                              <div className="flex flex-col gap-1 pt-2 text-xs text-muted-foreground">
                                <p>
                                  <strong className="font-medium text-foreground">
                                    行动号召：
                                  </strong>
                                  {dir.deliverables.cta}
                                </p>
                                <p>
                                  <strong className="font-medium text-foreground">
                                    交付形态：
                                  </strong>
                                  {dir.deliverables.format}
                                </p>
                                <p>
                                  <strong className="font-medium text-foreground">
                                    发布排期：
                                  </strong>
                                  {dir.deliverables.schedule}
                                </p>
                              </div>
                            </div>

                            <div className="flex min-w-0 flex-col gap-2.5">
                              <h3 className="text-sm font-semibold text-foreground">
                                短片分镜时间轴
                              </h3>
                              <ol className="flex flex-col divide-y divide-border rounded-lg border border-border">
                                {dir.storyboard.map((step) => (
                                  <li
                                    key={step.beat}
                                    className="flex items-start justify-between gap-3 px-3.5 py-2.5 text-xs"
                                  >
                                    <div className="min-w-0">
                                      <p className="font-medium text-foreground">
                                        {step.beat}
                                      </p>
                                      <p className="mt-0.5 text-muted-foreground">
                                        {step.visual}
                                      </p>
                                    </div>
                                    <Badge
                                      variant="secondary"
                                      className="shrink-0 tabular-nums"
                                    >
                                      {step.duration}
                                    </Badge>
                                  </li>
                                ))}
                              </ol>
                            </div>
                          </div>
                        </>
                      )}
                    </CardContent>
                  </Card>

                  {/* 模拟预测指标 Card */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="scroll-mt-20">
                        <h2>模拟预测指标（方向 {dir.key}）</h2>
                      </CardTitle>
                      <CardDescription>
                        {dir.metrics.simulationNote} · {dir.metrics.confidence}
                      </CardDescription>
                      <CardAction>
                        <Badge variant="outline">模拟数据</Badge>
                      </CardAction>
                    </CardHeader>

                    <CardContent className="flex flex-col gap-5">
                      {status === "loading" ? (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                          <Skeleton className="h-20 w-full rounded-lg" />
                          <Skeleton className="h-20 w-full rounded-lg" />
                          <Skeleton className="h-20 w-full rounded-lg" />
                        </div>
                      ) : (
                        <>
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <div className="flex flex-col gap-1 rounded-lg border border-border bg-muted/40 p-4">
                              <span className="text-xs text-muted-foreground">
                                <span translate="no">Reach</span> · 预估触达
                              </span>
                              <span className="text-2xl font-semibold tabular-nums text-foreground">
                                {NUMBER_FMT.format(dir.metrics.reachRaw)}万
                              </span>
                              <span className="text-xs font-medium text-primary">
                                {dir.metrics.reachDelta}
                              </span>
                            </div>

                            <div className="flex flex-col gap-1 rounded-lg border border-border bg-muted/40 p-4">
                              <span className="text-xs text-muted-foreground">
                                <span translate="no">CTR</span> · 预估点击率
                              </span>
                              <span className="text-2xl font-semibold tabular-nums text-foreground">
                                {PERCENT_FMT.format(dir.metrics.ctrRaw)}%
                              </span>
                              <span className="text-xs font-medium text-primary">
                                {dir.metrics.ctrDelta}
                              </span>
                            </div>

                            <div className="flex flex-col gap-1 rounded-lg border border-border bg-muted/40 p-4">
                              <span className="text-xs text-muted-foreground">
                                <span translate="no">Conversion</span> · 预估转化率
                              </span>
                              <span className="text-2xl font-semibold tabular-nums text-foreground">
                                {PERCENT_FMT.format(dir.metrics.conversionRaw)}%
                              </span>
                              <span className="text-xs font-medium text-primary">
                                {dir.metrics.conversionDelta}
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-col gap-3">
                            <p className="text-xs font-medium text-foreground">
                              模拟渠道曝光权重
                            </p>
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                              {dir.metrics.channelBreakdown.map((ch) => (
                                <Progress
                                  key={ch.label}
                                  value={ch.share}
                                  className="gap-1.5"
                                >
                                  <ProgressLabel className="text-xs font-normal text-muted-foreground">
                                    {ch.label}
                                  </ProgressLabel>
                                  <ProgressValue className="text-xs" />
                                </Progress>
                              ))}
                            </div>
                          </div>
                        </>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              )
            })}
          </Tabs>

          {/* 最近活动记录 Card（使用 shadcn Table + 空态引导 + 删除撤销） */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 scroll-mt-20">
                <History className="size-4 text-muted-foreground" aria-hidden="true" />
                <h2>最近保存的活动记录</h2>
              </CardTitle>
              <CardDescription>
                本地持久化存储，独立隔离于当前展示页，删除后可点击页面顶部撤销恢复。
              </CardDescription>
              <CardAction>
                <Badge variant="secondary" className="tabular-nums">
                  {records.length} 条记录
                </Badge>
              </CardAction>
            </CardHeader>

            <CardContent>
              {records.length === 0 ? (
                <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-border bg-muted/30 p-6 text-center">
                  <BookmarkCheck
                    className="size-5 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-medium text-foreground">
                    暂无本地保存的活动记录
                  </p>
                  <p className="text-xs text-muted-foreground">
                    确认当前创意方向后，点击“Save 保存方案”即可存入本地列表。
                  </p>
                  <Button
                    type="button"
                    size="sm"
                    onClick={onSaveClick}
                    className="mt-1 touch-manipulation"
                  >
                    <Save data-icon="inline-start" aria-hidden="true" />
                    保存当前方向（方向 {currentDirection.key}）
                  </Button>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>方案名称</TableHead>
                      <TableHead>投放渠道</TableHead>
                      <TableHead className="text-right">
                        <span translate="no">Reach</span>
                      </TableHead>
                      <TableHead className="text-right">
                        <span translate="no">CTR</span>
                      </TableHead>
                      <TableHead className="text-right">
                        <span translate="no">Conversion</span>
                      </TableHead>
                      <TableHead className="text-right">操作</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {records.map((rec) => (
                      <TableRow key={rec.id}>
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-medium text-foreground">
                              {rec.title}
                            </span>
                            <span className="text-xs tabular-nums text-muted-foreground">
                              {rec.savedAtLabel}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {rec.channel}
                        </TableCell>
                        <TableCell className="text-right text-xs tabular-nums">
                          {rec.reach}
                        </TableCell>
                        <TableCell className="text-right text-xs tabular-nums">
                          {rec.ctr}
                        </TableCell>
                        <TableCell className="text-right text-xs tabular-nums">
                          {rec.conversion}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <Button
                              type="button"
                              variant="outline"
                              size="xs"
                              onClick={() => loadRecord(rec)}
                              className="touch-manipulation"
                            >
                              载入
                            </Button>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-xs"
                              onClick={() => handleDeleteWithUndo(rec)}
                              aria-label={`移除记录 ${rec.title}`}
                              className="touch-manipulation text-muted-foreground hover:text-destructive"
                            >
                              <Trash2 aria-hidden="true" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
