"use client"

import {
  type CSSProperties,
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
} from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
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

const NUMBER_FMT = new Intl.NumberFormat("zh-CN", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

const PERCENT_FMT = new Intl.NumberFormat("zh-CN", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

// 页面作用域 OKLCH 语义令牌：90%+ 中性冷雾灰壳体托起纯白画布，克制炭靛蓝主色（不修改 globals.css）
const CRAFT_PRODUCT_THEME: CSSProperties = {
  "--background": "oklch(0.962 0.004 250)",
  "--foreground": "oklch(0.175 0.012 252)",
  "--card": "oklch(1 0 0)",
  "--card-foreground": "oklch(0.175 0.012 252)",
  "--popover": "oklch(1 0 0)",
  "--popover-foreground": "oklch(0.175 0.012 252)",
  "--primary": "oklch(0.265 0.042 255)",
  "--primary-foreground": "oklch(0.99 0 0)",
  "--secondary": "oklch(0.946 0.006 250)",
  "--secondary-foreground": "oklch(0.22 0.02 252)",
  "--muted": "oklch(0.95 0.005 250)",
  "--muted-foreground": "oklch(0.44 0.014 252)",
  "--accent": "oklch(0.935 0.016 250)",
  "--accent-foreground": "oklch(0.2 0.032 255)",
  "--destructive": "oklch(0.49 0.175 24)",
  "--border": "oklch(0.892 0.007 250)",
  "--input": "oklch(0.855 0.009 250)",
  "--ring": "oklch(0.39 0.055 255)",
} as CSSProperties

export function CraftProductChainShowcase() {
  const studio = useMuseStudioController({
    showcaseId: "craft-product-chain",
    skillCombo: "design-craft + shadcn-best-practices + web-interface-guidelines",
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

  const briefRef = useRef<HTMLTextAreaElement | null>(null)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [deletedBackup, setDeletedBackup] = useState<SavedCampaignRecord | null>(null)

  const hasUnsyncedBrief = input.brief.trim() !== appliedInput.brief.trim()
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
    if (!hasUnsyncedBrief) return
    const handleUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault()
    }
    window.addEventListener("beforeunload", handleUnload)
    return () => window.removeEventListener("beforeunload", handleUnload)
  }, [hasUnsyncedBrief])

  const handleDirectionChange = (next: DirectionKey) => {
    setActiveDirection(next)
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href)
      url.searchParams.set("dir", next)
      window.history.replaceState(null, "", url.toString())
    }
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

  const handleDeleteWithUndo = (record: SavedCampaignRecord) => {
    setDeletedBackup(record)
    removeRecord(record.id)
  }

  const handleUndoDelete = () => {
    if (!deletedBackup) return
    restoreRecord(deletedBackup)
    setDeletedBackup(null)
  }

  const handleLoadFromSheet = (record: SavedCampaignRecord) => {
    loadRecord(record)
    setHistoryOpen(false)
  }

  return (
    <div
      style={{
        ...CRAFT_PRODUCT_THEME,
        fontFamily:
          '"PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", sans-serif',
      }}
      className="flex min-h-dvh w-full flex-col overflow-x-clip bg-background text-foreground selection:bg-primary/15 selection:text-primary"
    >
      {/* WIG：主内容跳转链接 */}
      <a
        href="#cpc-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-primary-foreground"
      >
        跳至主工作区
      </a>

      {/* 单行产品级顶栏：全套 shadcn 幽灵工具动作 + Sheet 记录抽屉 + DropdownMenu 溢出菜单 */}
      <header className="sticky top-0 z-20 border-b border-border bg-card">
        <div className="mx-auto flex min-h-13 max-w-[1440px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:px-7">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 className="truncate text-[15px] font-semibold text-foreground">
              <span translate="no">Muse</span> · AI Campaign Studio
            </h1>
            <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
              第 {revision} 轮
            </span>
            {hasUnsyncedBrief && (
              <span className="shrink-0 text-xs font-medium text-primary">
                草稿未同步
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleSaveClick}
              className="min-h-9 touch-manipulation sm:min-h-7"
            >
              <Save data-icon="inline-start" aria-hidden="true" />
              Save
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => handleExport("md")}
              className="min-h-9 touch-manipulation sm:min-h-7"
            >
              <Download data-icon="inline-start" aria-hidden="true" />
              Export
            </Button>

            <Sheet open={historyOpen} onOpenChange={setHistoryOpen}>
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="min-h-9 touch-manipulation sm:min-h-7"
                  />
                }
              >
                <History data-icon="inline-start" aria-hidden="true" />
                <span>记录</span>
                <span className="tabular-nums text-muted-foreground">
                  {records.length}
                </span>
              </SheetTrigger>

              <SheetContent
                side="right"
                style={CRAFT_PRODUCT_THEME}
                className="flex overscroll-contain flex-col gap-0 p-0 sm:max-w-md"
              >
                <SheetHeader className="border-b border-border px-5 py-4">
                  <SheetTitle className="flex items-baseline gap-2 text-sm font-semibold">
                    <span>最近保存记录</span>
                    <span className="text-xs font-normal tabular-nums text-muted-foreground">
                      {records.length} 条
                    </span>
                  </SheetTitle>
                  <SheetDescription className="sr-only">
                    载入或移除本页本地保存的活动方案快照
                  </SheetDescription>
                </SheetHeader>

                {deletedBackup && (
                  <div
                    role="status"
                    className="flex items-center justify-between gap-2 border-b border-border bg-muted/60 px-5 py-2.5 text-xs text-foreground"
                  >
                    <span className="truncate">
                      已移除“{deletedBackup.title}”
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      onClick={handleUndoDelete}
                      className="shrink-0 touch-manipulation text-primary"
                    >
                      <Undo2 data-icon="inline-start" aria-hidden="true" />
                      撤销
                    </Button>
                  </div>
                )}

                <div className="flex-1 overflow-y-auto px-5 py-3">
                  {records.length === 0 ? (
                    <p className="py-10 text-center text-xs text-muted-foreground">
                      暂无已保存记录，点击顶栏 Save 即可保留当前版本。
                    </p>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow className="hover:bg-transparent">
                          <TableHead className="h-8 px-0 text-xs text-muted-foreground">
                            方案
                          </TableHead>
                          <TableHead className="h-8 px-2 text-right text-xs text-muted-foreground">
                            <span translate="no">CTR</span>
                          </TableHead>
                          <TableHead className="h-8 px-0 text-right text-xs text-muted-foreground">
                            操作
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {records.map((rec) => (
                          <TableRow key={rec.id}>
                            <TableCell className="max-w-[210px] px-0 py-2.5">
                              <div className="flex flex-col gap-0.5">
                                <span className="truncate text-xs font-medium text-foreground">
                                  {rec.title}
                                </span>
                                <span className="truncate text-[11px] tabular-nums text-muted-foreground">
                                  {rec.savedAtLabel} · {rec.reach} · {rec.conversion}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell className="px-2 py-2.5 text-right text-xs tabular-nums text-foreground">
                              {rec.ctr}
                            </TableCell>
                            <TableCell className="px-0 py-2.5 text-right">
                              <div className="inline-flex items-center gap-0.5">
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="xs"
                                  onClick={() => handleLoadFromSheet(rec)}
                                  className="touch-manipulation text-primary"
                                >
                                  载入
                                </Button>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon-xs"
                                  aria-label={`移除记录 ${rec.title}`}
                                  onClick={() => handleDeleteWithUndo(rec)}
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
                </div>
              </SheetContent>
            </Sheet>

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label="更多操作"
                    className="touch-manipulation"
                  />
                }
              >
                <MoreHorizontal aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                style={CRAFT_PRODUCT_THEME}
                className="w-48"
              >
                <DropdownMenuGroup>
                  <DropdownMenuLabel>导出格式</DropdownMenuLabel>
                  <DropdownMenuItem onClick={() => handleExport("md")}>
                    导出 <span translate="no">Markdown</span> (.md)
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleExport("json")}>
                    导出 <span translate="no">JSON</span> (.json)
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem onClick={resetDraft}>
                    恢复默认 Brief
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            <Separator orientation="vertical" className="mx-1 hidden h-4 sm:block" />

            <span className="hidden text-xs text-muted-foreground md:inline">
              <span translate="no">{MODEL_NAME}</span> ·{" "}
              <span translate="no">design-craft + shadcn + WIG</span>
            </span>
            <span className="text-xs text-muted-foreground md:hidden">
              <span translate="no">{MODEL_NAME}</span>
            </span>

            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "min-h-9 touch-manipulation text-muted-foreground hover:text-foreground sm:min-h-7"
              )}
            >
              返回画廊
            </Link>
          </div>
        </div>
      </header>

      {/* 主工作区：左宽对比与实拍校样画布（果）+ 右侧参数与 Brief 检查器（因） */}
      <main
        id="cpc-main"
        className="mx-auto flex w-full max-w-[1440px] flex-1 scroll-mt-16 flex-col gap-4 px-4 py-5 sm:px-7 lg:py-6"
      >
        {/* 实时状态与撤销移除通知（aria-live="polite"） */}
        <div aria-live="polite" className="flex flex-col gap-2">
          {actionFeedback && (
            <div
              role="status"
              className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-2 text-xs text-foreground"
            >
              <span className="flex items-center gap-2">
                <Check className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                <span>{actionFeedback}</span>
              </span>
              <Button
                type="button"
                variant="ghost"
                size="xs"
                onClick={() => setHistoryOpen(true)}
                className="shrink-0 touch-manipulation text-primary"
              >
                查看记录
              </Button>
            </div>
          )}

          {deletedBackup && !historyOpen && (
            <div
              role="status"
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-card px-4 py-2 text-xs text-foreground"
            >
              <span>已移除“{deletedBackup.title}”。</span>
              <div className="flex items-center gap-1.5">
                <Button
                  type="button"
                  variant="ghost"
                  size="xs"
                  onClick={handleUndoDelete}
                  className="touch-manipulation text-primary"
                >
                  <Undo2 data-icon="inline-start" aria-hidden="true" />
                  撤销移除
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="xs"
                  onClick={() => setDeletedBackup(null)}
                  className="touch-manipulation text-muted-foreground"
                >
                  关闭
                </Button>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_364px]">
          {/* 左侧主画布：同尺度对比矩阵 + 下划线 Tabs + 实拍校样与交付稿 */}
          <section aria-labelledby="cpc-center-title" className="min-w-0">
            <Card className="gap-0 py-0">
              <CardHeader className="border-b border-border px-5 py-3.5 sm:px-6">
                <CardTitle className="text-sm font-semibold">
                  <h2 id="cpc-center-title" className="scroll-mt-20">
                    A / B / C 方案权衡与实拍校样
                  </h2>
                </CardTitle>
                <CardAction className="flex items-center gap-3 text-xs text-muted-foreground">
                  {status === "loading" && (
                    <span className="inline-flex items-center gap-1.5 text-primary">
                      <Loader2
                        className="size-3.5 animate-spin motion-reduce:animate-none"
                        aria-hidden="true"
                      />
                      <span>同步中…</span>
                    </span>
                  )}
                  <span>模拟预估</span>
                </CardAction>
              </CardHeader>

              <CardContent className="flex flex-col gap-0 p-0">
                <Tabs
                  value={activeDirection}
                  onValueChange={(value) => {
                    if (value === "A" || value === "B" || value === "C") {
                      handleDirectionChange(value)
                    }
                  }}
                  className="gap-0"
                >
                  {/* 克制下划线方向切换栏 */}
                  <div className="border-b border-border px-5 sm:px-6">
                    <TabsList
                      variant="line"
                      className="h-11 w-full justify-start gap-5 bg-transparent p-0"
                    >
                      {DIRECTION_KEYS.map((key) => {
                        const dir = directions[key]
                        return (
                          <TabsTrigger
                            key={key}
                            value={key}
                            className="h-11 flex-none touch-manipulation rounded-none px-0 text-xs font-medium text-muted-foreground transition-colors data-active:font-semibold data-active:text-foreground"
                          >
                            <span>方向 {key}</span>
                            <span className="hidden text-muted-foreground sm:inline">
                              {dir.title}
                            </span>
                          </TabsTrigger>
                        )
                      })}
                    </TabsList>
                  </div>

                  {/* 去框化三行同尺度指标对比表：一眼看清 A/B/C 规模与转化差异，零胶囊阵 */}
                  <div className="border-b border-border bg-muted/25 px-5 py-2 sm:px-6">
                    <Table>
                      <TableHeader>
                        <TableRow className="border-border/70 hover:bg-transparent">
                          <TableHead className="h-8 px-0 text-[11px] font-medium text-muted-foreground">
                            方向与切入点
                          </TableHead>
                          <TableHead className="h-8 px-2 text-right text-[11px] font-medium text-muted-foreground">
                            <span translate="no">Reach</span>
                          </TableHead>
                          <TableHead className="h-8 px-2 text-right text-[11px] font-medium text-muted-foreground">
                            <span translate="no">CTR</span>
                          </TableHead>
                          <TableHead className="h-8 px-0 text-right text-[11px] font-medium text-muted-foreground">
                            <span translate="no">Conversion</span>
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {DIRECTION_KEYS.map((key) => {
                          const dir = directions[key]
                          const selected = activeDirection === key
                          const reachPct = Math.round(
                            (dir.metrics.reachRaw / maxReach) * 100
                          )
                          const ctrPct = Math.round((dir.metrics.ctrRaw / maxCtr) * 100)
                          const convPct = Math.round(
                            (dir.metrics.conversionRaw / maxConv) * 100
                          )

                          return (
                            <TableRow
                              key={key}
                              data-state={selected ? "selected" : undefined}
                              className={cn(
                                "border-border/60 transition-colors",
                                selected ? "bg-card" : "hover:bg-card/60"
                              )}
                            >
                              <TableCell className="px-0 py-2">
                                <button
                                  type="button"
                                  aria-current={selected ? "true" : undefined}
                                  onClick={() => handleDirectionChange(key)}
                                  className={cn(
                                    "flex w-full touch-manipulation items-baseline gap-2.5 border-l-2 pl-2.5 text-left text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                                    selected
                                      ? "border-primary font-semibold text-foreground"
                                      : "border-transparent text-muted-foreground hover:text-foreground"
                                  )}
                                >
                                  <span className="shrink-0">方向 {key}</span>
                                  <span className="hidden truncate font-normal text-muted-foreground sm:inline">
                                    {dir.angle}
                                  </span>
                                </button>
                              </TableCell>
                              <TableCell className="px-2 py-2 text-right text-xs tabular-nums">
                                <div className="flex flex-col items-end gap-1">
                                  <span
                                    className={cn(
                                      selected
                                        ? "font-semibold text-foreground"
                                        : "text-foreground/80"
                                    )}
                                  >
                                    {NUMBER_FMT.format(dir.metrics.reachRaw)}万
                                  </span>
                                  <div className="h-[2px] w-11 bg-border sm:w-14">
                                    <div
                                      className={cn(
                                        "h-full",
                                        selected ? "bg-primary" : "bg-muted-foreground/45"
                                      )}
                                      style={{ width: `${reachPct}%` }}
                                    />
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell className="px-2 py-2 text-right text-xs tabular-nums">
                                <div className="flex flex-col items-end gap-1">
                                  <span
                                    className={cn(
                                      selected
                                        ? "font-semibold text-foreground"
                                        : "text-foreground/80"
                                    )}
                                  >
                                    {PERCENT_FMT.format(dir.metrics.ctrRaw)}%
                                  </span>
                                  <div className="h-[2px] w-11 bg-border sm:w-14">
                                    <div
                                      className={cn(
                                        "h-full",
                                        selected ? "bg-primary" : "bg-muted-foreground/45"
                                      )}
                                      style={{ width: `${ctrPct}%` }}
                                    />
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell className="px-0 py-2 text-right text-xs tabular-nums">
                                <div className="flex flex-col items-end gap-1">
                                  <span
                                    className={cn(
                                      selected
                                        ? "font-semibold text-foreground"
                                        : "text-foreground/80"
                                    )}
                                  >
                                    {PERCENT_FMT.format(dir.metrics.conversionRaw)}%
                                  </span>
                                  <div className="h-[2px] w-11 bg-border sm:w-14">
                                    <div
                                      className={cn(
                                        "h-full",
                                        selected ? "bg-primary" : "bg-muted-foreground/45"
                                      )}
                                      style={{ width: `${convPct}%` }}
                                    />
                                  </div>
                                </div>
                              </TableCell>
                            </TableRow>
                          )
                        })}
                      </TableBody>
                    </Table>
                  </div>

                  {/* 选中方向实时视觉与文案校样（刷新期间连续可见，不闪烁空骨架） */}
                  {DIRECTION_KEYS.map((key) => {
                    const dir = directions[key]
                    const visual = DIRECTION_VISUAL_ASSETS[key]
                    return (
                      <TabsContent
                        key={key}
                        value={key}
                        className={cn(
                          "p-5 transition-opacity duration-150 motion-reduce:transition-none sm:p-6",
                          status === "loading" ? "opacity-60" : "opacity-100"
                        )}
                      >
                        <div className="grid grid-cols-1 gap-7 xl:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
                          {/* 左列：实拍主视觉图版 + 3 拍分镜节奏 */}
                          <div className="flex min-w-0 flex-col gap-5">
                            <figure className="m-0 flex flex-col gap-2.5">
                              <div className="relative aspect-[14/9] w-full overflow-hidden rounded-lg bg-foreground">
                                <Image
                                  src={visual.src}
                                  alt={visual.alt}
                                  width={visual.width}
                                  height={visual.height}
                                  unoptimized
                                  preload
                                  className={cn(
                                    "h-full w-full object-cover transition-[filter] duration-200 motion-reduce:transition-none",
                                    visual.objectPosition
                                  )}
                                  style={{ filter: photoFilter }}
                                />
                              </div>
                              <figcaption className="flex flex-col gap-1">
                                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                                  <span className="font-medium text-foreground">
                                    {dir.heroSceneTitle}
                                  </span>
                                  <span className="text-muted-foreground">
                                    {appliedInput.visualStyle} · {visual.lightingNote}
                                  </span>
                                </div>
                                <p className="max-w-[38em] text-xs leading-[1.75] text-muted-foreground">
                                  {dir.heroSceneDescription}
                                </p>
                              </figcaption>
                            </figure>

                            <Separator />

                            <div className="flex flex-col gap-2">
                              <h3 className="text-xs font-semibold text-foreground">
                                首支素材分镜节奏
                              </h3>
                              <ol className="flex flex-col divide-y divide-border/70">
                                {dir.storyboard.map((beat) => (
                                  <li
                                    key={beat.beat}
                                    className="flex items-baseline justify-between gap-3 py-2 text-xs"
                                  >
                                    <div className="min-w-0">
                                      <span className="font-medium text-foreground">
                                        {beat.beat}
                                      </span>
                                      <span className="ml-2 text-muted-foreground">
                                        {beat.visual}
                                      </span>
                                    </div>
                                    <span className="shrink-0 tabular-nums text-muted-foreground">
                                      {beat.duration}
                                    </span>
                                  </li>
                                ))}
                              </ol>
                            </div>
                          </div>

                          {/* 右列：中文精排核心创意稿、交付规范与渠道曝光占比 */}
                          <div className="flex min-w-0 flex-col gap-5 xl:border-l xl:border-border xl:pl-7">
                            <div className="flex flex-col gap-2.5">
                              <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-muted-foreground">
                                <span className="font-medium text-primary">
                                  方向 {dir.key} · {dir.tagline}
                                </span>
                                <span>{dir.metrics.confidence}</span>
                              </div>

                              <h3 className="text-balance text-xl font-semibold leading-[1.36] text-foreground sm:text-2xl">
                                {dir.headline}
                              </h3>

                              <p className="max-w-[36em] text-sm leading-[1.78] text-muted-foreground">
                                {dir.subheadline}
                              </p>
                            </div>

                            <Separator />

                            <div className="flex flex-col gap-2.5">
                              <p className="text-sm font-medium leading-[1.6] text-primary">
                                {dir.deliverables.hook}
                              </p>
                              <p className="max-w-[36em] text-[13px] leading-[1.78] text-foreground/85">
                                {dir.deliverables.body}
                              </p>

                              <dl className="flex flex-col gap-1.5 pt-1 text-xs leading-[1.6]">
                                <div className="flex gap-3">
                                  <dt className="w-14 shrink-0 text-muted-foreground">
                                    行动号召
                                  </dt>
                                  <dd className="min-w-0 font-medium text-foreground">
                                    {dir.deliverables.cta}
                                  </dd>
                                </div>
                                <div className="flex gap-3">
                                  <dt className="w-14 shrink-0 text-muted-foreground">
                                    交付形态
                                  </dt>
                                  <dd className="min-w-0 text-muted-foreground">
                                    {dir.deliverables.format}
                                  </dd>
                                </div>
                                <div className="flex gap-3">
                                  <dt className="w-14 shrink-0 text-muted-foreground">
                                    发布排期
                                  </dt>
                                  <dd className="min-w-0 text-muted-foreground">
                                    {dir.deliverables.schedule}
                                  </dd>
                                </div>
                              </dl>
                            </div>

                            <Separator />

                            <div className="flex flex-col gap-3">
                              <div className="flex items-baseline justify-between gap-2 text-xs">
                                <span className="font-semibold text-foreground">
                                  渠道曝光构成
                                </span>
                                <span className="text-[11px] tabular-nums text-muted-foreground">
                                  {dir.metrics.reachDelta} · {dir.metrics.ctrDelta}
                                </span>
                              </div>
                              <div className="flex flex-col gap-2.5">
                                {dir.metrics.channelBreakdown.map((ch) => (
                                  <Progress
                                    key={ch.label}
                                    value={ch.share}
                                    className="gap-1.5"
                                  >
                                    <ProgressLabel className="text-xs font-normal text-muted-foreground">
                                      {ch.label}
                                    </ProgressLabel>
                                    <ProgressValue className="text-xs text-foreground" />
                                  </Progress>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </TabsContent>
                    )
                  })}
                </Tabs>
              </CardContent>

              <CardFooter className="flex flex-wrap items-center justify-between gap-2 px-5 py-2.5 text-xs text-muted-foreground sm:px-6">
                <div className="flex min-w-0 items-baseline gap-2 truncate">
                  <span className="shrink-0">最近保存</span>
                  {records[0] ? (
                    <>
                      <span className="truncate font-medium text-foreground">
                        {records[0].title}
                      </span>
                      <span className="shrink-0 tabular-nums">
                        {records[0].savedAtLabel}
                      </span>
                    </>
                  ) : (
                    <span>暂无记录</span>
                  )}
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="xs"
                  onClick={() => setHistoryOpen(true)}
                  className="shrink-0 touch-manipulation text-primary"
                >
                  全部 {records.length} 条记录
                </Button>
              </CardFooter>
            </Card>
          </section>

          {/* 右侧固定宽参数与 Brief 工作台（与左侧对比画布同屏联动） */}
          <aside aria-labelledby="cpc-brief-title" className="min-w-0">
            <Card>
              <CardHeader className="border-b border-border">
                <CardTitle className="text-sm font-semibold">
                  <h2 id="cpc-brief-title" className="scroll-mt-20">
                    新品 Brief 与投放设定
                  </h2>
                </CardTitle>
                <CardAction className="text-xs tabular-nums text-muted-foreground">
                  {input.brief.trim().length} / 500
                </CardAction>
              </CardHeader>

              <CardContent className="flex flex-col gap-4">
                <div
                  data-invalid={Boolean(validationError) || undefined}
                  className="flex flex-col gap-1.5"
                >
                  <label
                    htmlFor="cpc-brief"
                    className="text-xs font-medium text-foreground"
                  >
                    活动 Brief
                  </label>
                  <Textarea
                    ref={briefRef}
                    id="cpc-brief"
                    name="campaign_brief"
                    autoComplete="off"
                    rows={5}
                    value={input.brief}
                    onChange={(e) => updateField("brief", e.target.value)}
                    onKeyDown={handleBriefKeyDown}
                    aria-invalid={Boolean(validationError)}
                    aria-describedby={validationError ? "cpc-brief-err" : undefined}
                    placeholder="例如：Lumen Air 3 开放式耳机，6.8g 全天佩戴，4 月 18 日首发…"
                    className="bg-background leading-[1.72]"
                  />
                  {validationError && (
                    <p
                      id="cpc-brief-err"
                      role="alert"
                      className="flex items-start gap-1.5 text-xs text-destructive"
                    >
                      <AlertCircle
                        className="mt-0.5 size-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{validationError}</span>
                    </p>
                  )}
                </div>

                <Separator />

                <div className="flex flex-col gap-3.5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="cpc-audience-trigger"
                      className="text-xs font-medium text-muted-foreground"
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
                        id="cpc-audience-trigger"
                        className="h-9 w-full bg-background text-xs"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent style={CRAFT_PRODUCT_THEME}>
                        <SelectGroup>
                          <SelectLabel>目标受众</SelectLabel>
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
                      htmlFor="cpc-channel-trigger"
                      className="text-xs font-medium text-muted-foreground"
                    >
                      主力渠道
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
                        id="cpc-channel-trigger"
                        className="h-9 w-full bg-background text-xs"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent style={CRAFT_PRODUCT_THEME}>
                        <SelectGroup>
                          <SelectLabel>投放渠道</SelectLabel>
                          {CHANNEL_OPTIONS.map((opt) => (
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
                      htmlFor="cpc-tone-trigger"
                      className="text-xs font-medium text-muted-foreground"
                    >
                      传播语气
                    </label>
                    <Select
                      value={input.tone}
                      onValueChange={(value) => {
                        if (typeof value === "string") {
                          updateField("tone", value as ToneOption)
                        }
                      }}
                    >
                      <SelectTrigger
                        id="cpc-tone-trigger"
                        className="h-9 w-full bg-background text-xs"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent style={CRAFT_PRODUCT_THEME}>
                        <SelectGroup>
                          <SelectLabel>传播语气</SelectLabel>
                          {TONE_OPTIONS.map((opt) => (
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
                      htmlFor="cpc-visual-trigger"
                      className="text-xs font-medium text-muted-foreground"
                    >
                      视觉风格
                    </label>
                    <Select
                      value={input.visualStyle}
                      onValueChange={(value) => {
                        if (typeof value === "string") {
                          updateField("visualStyle", value as VisualStyleOption)
                        }
                      }}
                    >
                      <SelectTrigger
                        id="cpc-visual-trigger"
                        className="h-9 w-full bg-background text-xs"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent style={CRAFT_PRODUCT_THEME}>
                        <SelectGroup>
                          <SelectLabel>视觉风格</SelectLabel>
                          {VISUAL_STYLE_OPTIONS.map((opt) => (
                            <SelectItem key={opt} value={opt}>
                              {opt}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* 自然触发的可恢复单行内联失败提示 */}
                {generationError && (
                  <div
                    role="alert"
                    className="flex flex-col gap-2 border-l-2 border-destructive bg-destructive/5 px-3 py-2 text-xs text-destructive"
                  >
                    <p className="leading-[1.55]">{generationError}</p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Button
                        type="button"
                        variant="destructive"
                        size="xs"
                        onClick={retryGenerate}
                        className="touch-manipulation"
                      >
                        <RotateCcw data-icon="inline-start" aria-hidden="true" />
                        忽略限制重试
                      </Button>
                      {hasUnsyncedBrief && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="xs"
                          onClick={() => updateField("brief", appliedInput.brief)}
                          className="touch-manipulation text-muted-foreground"
                        >
                          还原上轮
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>

              {/* 唯一实心主提交按钮 */}
              <CardFooter>
                <Button
                  type="button"
                  size="lg"
                  disabled={status === "loading"}
                  onClick={handleGenerateClick}
                  className="w-full touch-manipulation"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2
                        data-icon="inline-start"
                        className="animate-spin motion-reduce:animate-none"
                        aria-hidden="true"
                      />
                      生成三套方向…
                    </>
                  ) : (
                    "Generate 生成三套方向"
                  )}
                </Button>
              </CardFooter>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  )
}
