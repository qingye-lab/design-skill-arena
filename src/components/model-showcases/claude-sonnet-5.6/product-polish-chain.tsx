"use client"

import { useEffect, useRef } from "react"
import type { CSSProperties } from "react"
import { Hanken_Grotesk } from "next/font/google"
import { AlertCircle, CheckCircle2, Download, LoaderCircle, RotateCcw, Save } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"

import { BRIEF_MAX, CONTROL_KEYS, CONTROL_LABELS, VARIANT_IDS, useStudio, type Studio, type StudioSpec, type VariantId } from "./core"

/*
 * product-polish-chain = impeccable (decisions + polish) -> shadcn-best-practices (composition)
 * -> web-interface-guidelines (audit of the finished code, findings and fixes in PROVENANCE.md).
 *
 * impeccable, Operate: a working product screen. World = a walnut and aluminium desk set, so the
 *   page lends type, palette, density and one signature move: the creative is framed as a
 *   dimensioned drawing (ruler ticks on two edges, the proof points as a title block).
 *   Palette (set as semantic tokens on the page root, shared components untouched): ground #EFF1EE,
 *   walnut #4A3326, brass ring #B8862F, sand accent #EBDDBF. One family (Hanken Grotesk + CJK sans),
 *   fixed scale, tabular numerals, elevation by ring only.
 * shadcn: only existing files from components/ui are composed (Card, Tabs, Select, Textarea, Button,
 *   Badge, Progress, Skeleton, Separator, Table); semantic colour tokens; gap-* not space-*;
 *   size-* for equal sides; Skeleton for loading; Progress for measurable work. Missing in this repo
 *   (Field, Alert, ToggleGroup, Spinner): composed locally with the same data-invalid / aria-invalid
 *   contract and noted in PROVENANCE.md.
 */

const hanken = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--ppc-sans" })
const CJK = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC",system-ui,sans-serif'
const SERIF = '"Songti SC","Noto Serif CJK SC","Source Han Serif SC",serif'

const THEME = {
  "--background": "#EFF1EE",
  "--foreground": "#1E2420",
  "--card": "#FFFFFF",
  "--card-foreground": "#1E2420",
  "--popover": "#FFFFFF",
  "--popover-foreground": "#1E2420",
  "--primary": "#4A3326",
  "--primary-foreground": "#FFFFFF",
  "--secondary": "#E4E8E3",
  "--secondary-foreground": "#2A2F2B",
  "--muted": "#E9ECE8",
  "--muted-foreground": "#566058",
  "--accent": "#EBDDBF",
  "--accent-foreground": "#3A2A12",
  "--border": "#D5DAD3",
  "--input": "#B9C1B7",
  "--ring": "#B8862F",
  "--destructive": "#B3261E",
  "--radius": "0.625rem",
  colorScheme: "light",
} as CSSProperties

const spec: StudioSpec = {
  showcaseId: "product-polish-chain",
  product: "栖木 桌面收纳三件套",
  tagline: "胡桃木与阳极氧化铝，把桌面收成一个整体",
  launch: "4 月 22 日发售",
  brief:
    "「栖木」是一套桌面收纳：胡桃木笔筒、铝制收纳盘和显示器增高架，榫卯结构，不用螺丝，三件可以叠放成一个整体。4 月 22 日发售，三件套 699 元。希望让每天坐在桌前八小时的人，觉得桌面本身也值得被认真对待。",
  audiences: [
    { id: "wfh", label: "居家办公者", hint: "桌面是第二个办公室", size: 450000, lift: { ctr: 1.1, conversion: 1.14 } },
    { id: "design", label: "设计师与程序员", hint: "在意材质与细节", size: 210000, lift: { ctr: 1.18, conversion: 1.22 } },
    { id: "gift", label: "乔迁与入职送礼", hint: "决策周期长", size: 170000, lift: { ctr: 0.92, conversion: 1.28 } },
  ],
  variants: [
    {
      id: "A",
      name: "榫卯不用螺丝",
      strategy: "工艺卖点：榫卯结构，三件叠放",
      kicker: "4 月 22 日发售",
      headline: "三件收纳，一颗螺丝都没用。",
      body: "胡桃木笔筒、铝制收纳盘、显示器增高架，全部用榫卯咬合。{audience}每天面对八小时的桌面，终于可以收得整整齐齐。",
      cta: "三件套 699 元，4 月 22 日发售",
      proof: ["胡桃木，实木厚 12 毫米", "阳极氧化铝，重 0.9 千克", "三件叠放，占地 30 厘米"],
      lift: {},
    },
    {
      id: "B",
      name: "桌面的整体感",
      strategy: "审美主张：一张整洁的桌面",
      kicker: "桌面整理",
      headline: "桌面整洁了，人也会安静一点。",
      body: "把线、笔、小物件各自归位，留出一整块空桌面。{tone}地说一句：好桌面不是堆出来的，是留出来的。",
      cta: "看看三件怎么叠放",
      proof: ["叠放演示视频 30 秒", "桌面整理清单可下载", "三件可单独选购"],
      lift: { reach: 1.18, ctr: 1.12, conversion: 0.88 },
    },
    {
      id: "C",
      name: "给新同事的礼物",
      strategy: "送礼场景：入职与乔迁",
      kicker: "入职第一天",
      headline: "入职第一天，送一张好桌面。",
      body: "不会出错的礼物，是每天都会用到的东西。附手写卡片位，支持免费刻名字。",
      cta: "选作入职礼物",
      proof: ["免费刻名字，7 天内发货", "礼盒包装，附卡片位", "7 天无理由退换"],
      lift: { reach: 0.84, ctr: 0.94, conversion: 1.3 },
    },
  ],
  recent: ["Brief 已导入：栖木桌面收纳", "材质与榫卯结构图已归档", "渠道排期草稿：小红书与邮件"],
}

const nf = new Intl.NumberFormat("zh-CN")
const compact = new Intl.NumberFormat("zh-CN", { notation: "compact", maximumFractionDigits: 1 })
const pct = new Intl.NumberFormat("zh-CN", { style: "percent", minimumFractionDigits: 2, maximumFractionDigits: 2 })
const delta = new Intl.NumberFormat("zh-CN", { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: "exceptZero" })

export default function ProductPolishChain() {
  const m = useStudio(spec)

  // Deep link: ?v=A|B|C reflects and restores the selected direction (after mount, so first paint stays deterministic).
  // `ready` flips inside the same post-mount timer that reads the URL, so React Strict Mode's
  // double-invoked effects can never write the default variant back before it has been read.
  const ready = useRef(false)
  useEffect(() => {
    const id = window.setTimeout(() => {
      ready.current = true
      const v = new URLSearchParams(window.location.search).get("v")
      if (v === "A" || v === "B" || v === "C") m.setVariant(v)
    }, 0)
    return () => window.clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    if (!ready.current) return
    const url = new URL(window.location.href)
    url.searchParams.set("v", m.variant)
    window.history.replaceState(null, "", url)
  }, [m.variant])

  return (
    <div className={`${hanken.variable} ppc-root min-h-screen bg-background text-foreground`} style={{ ...THEME, fontFamily: `var(--ppc-sans), ${CJK}` }}>
      <style>{`
        .ppc-root button, .ppc-root [role="tab"], .ppc-root [role="combobox"], .ppc-root label { touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
        .ppc-root ::selection { background: #4A3326; color: #fff; }
        .ppc-root { scrollbar-color: #B9C1B7 transparent; scrollbar-width: thin; }
        .ppc-serif { font-family: ${SERIF}; }
        .ppc-balance { text-wrap: balance; }
        .ppc-num { font-variant-numeric: tabular-nums; }
        .ppc-ruler-x { height: 14px; background-image: repeating-linear-gradient(90deg, #7B6A5E 0 1px, transparent 1px 8px), repeating-linear-gradient(90deg, #4A3326 0 1.5px, transparent 1.5px 40px); background-size: 100% 6px, 100% 12px; background-repeat: no-repeat; }
        .ppc-ruler-y { width: 14px; background-image: repeating-linear-gradient(0deg, #7B6A5E 0 1px, transparent 1px 8px), repeating-linear-gradient(0deg, #4A3326 0 1.5px, transparent 1.5px 40px); background-size: 6px 100%, 12px 100%; background-repeat: no-repeat; }
        .ppc-in { animation: ppc-in 220ms cubic-bezier(.22,1,.36,1) both; }
        @keyframes ppc-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .ppc-in { animation: none; } .ppc-root [data-slot="skeleton"] { animation: none; } }
      `}</style>

      <a href="#ppc-main" className="sr-only z-50 rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus-visible:ring-3 focus-visible:ring-ring">
        跳到主要内容
      </a>

      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
          <p className="text-base font-semibold" translate="no">Muse <span className="text-sm font-normal text-muted-foreground">AI Campaign Studio</span></p>
          <p className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <Badge variant="default" translate="no">{m.modelName}</Badge>
            <span translate="no">{m.chain}</span>
          </p>
        </div>
      </header>

      <main id="ppc-main" className="mx-auto grid max-w-[1360px] gap-6 px-4 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="flex min-w-0 flex-col gap-6">
          <div className="flex flex-col gap-1">
            <h1 className="ppc-balance scroll-mt-20 text-2xl font-semibold leading-tight sm:text-3xl">{spec.product}</h1>
            <p className="text-sm text-muted-foreground">{spec.launch}，{spec.tagline}</p>
          </div>
          <PreviewCard m={m} />
          <ForecastCard m={m} />
          <ActivityCard m={m} />
        </div>
        <aside className="min-w-0 lg:sticky lg:top-4 lg:max-h-[calc(100dvh-2rem)] lg:self-start lg:overflow-y-auto" aria-label="Brief 与设置">
          <BriefCard m={m} />
        </aside>
      </main>
    </div>
  )
}

function PreviewCard({ m }: { m: Studio }) {
  const r = m.rendered
  const style = r.style.id
  const tone =
    style === "pop"
      ? "bg-primary text-primary-foreground"
      : style === "soft"
        ? "bg-accent text-accent-foreground"
        : style === "editorial"
          ? "bg-secondary text-secondary-foreground"
          : "bg-card text-card-foreground"
  return (
    <Card>
      <CardHeader>
        <CardTitle role="heading" aria-level={2}>创意预览</CardTitle>
        <CardDescription aria-live="polite">{m.loading ? `${m.stages[m.stage]}…` : m.statusText}</CardDescription>
        <CardAction>
          <Badge variant={m.saveStatus === "saved" ? "secondary" : "outline"}>{m.saveStatus === "saved" ? "已保存" : m.saveStatus === "dirty" ? "有未保存的修改" : "未保存"}</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Tabs value={m.variant} onValueChange={(v) => m.setVariant(v as VariantId)}>
          <TabsList variant="line" aria-label="创意方向" className="h-auto w-full justify-start overflow-x-auto">
            {VARIANT_IDS.map((id) => (
              <TabsTrigger key={id} value={id} className="h-auto min-h-11 flex-1 flex-col gap-0.5 px-2 py-1.5 text-center whitespace-normal sm:flex-row sm:gap-2 sm:px-3">
                <span className="ppc-num font-semibold" aria-hidden>{id}</span>
                <span>{spec.variants.find((v) => v.id === id)?.name}</span>
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value={m.variant} aria-busy={m.loading}>
            {m.phase === "error" && m.error ? <ErrorNote m={m} /> : null}
            {m.loading ? (
              <div className="flex min-h-[26rem] flex-col gap-3 rounded-lg border p-6" role="status" aria-label="正在生成预览">
                <Skeleton className="h-9 w-4/5" />
                <Skeleton className="h-9 w-3/5" />
                <Skeleton className="mt-2 h-4 w-full" />
                <Skeleton className="h-4 w-11/12" />
                <Skeleton className="mt-4 h-11 w-56" />
              </div>
            ) : (
              <div key={`${m.variant}-${m.run}-${style}`} className={`ppc-in relative flex min-h-[26rem] overflow-hidden rounded-lg border ${tone}`}>
                <div className="ppc-ruler-y shrink-0 border-r" aria-hidden />
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="ppc-ruler-x border-b" aria-hidden />
                  <div className="flex flex-1 flex-col gap-4 p-5 sm:p-8">
                    <h3 className={`ppc-balance max-w-[16em] break-words text-[1.9rem] font-semibold leading-[1.28] sm:text-[2.45rem] ${style === "editorial" ? "ppc-serif" : ""}`}>{r.headline}</h3>
                    <p className="max-w-[34em] break-words text-base leading-7 opacity-85">{r.body}</p>
                    <div className="flex flex-col gap-0 rounded-md border bg-background/60 text-sm text-foreground">
                      {r.proof.map((p, i) => (
                        <div key={p} className="min-w-0">
                          {i > 0 ? <Separator /> : null}
                          <p className="break-words px-3 py-2"><span className="ppc-num mr-2 text-muted-foreground">{i + 1}</span>{p}</p>
                        </div>
                      ))}
                    </div>
                    <p className="mt-auto inline-flex w-fit max-w-full break-words rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground ring-1 ring-primary-foreground/30">{r.cta}</p>
                    <p className="break-words text-xs leading-5 opacity-75">
                      {r.kicker}。{r.channel.label}，{r.channel.detail}。受众：{r.audience.label}。第&nbsp;{m.run}&nbsp;稿。{m.stale ? "设置已改动，点击 Generate 更新。" : ""}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

function ErrorNote({ m }: { m: Studio }) {
  return (
    <div role="alert" className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
      <p className="flex min-w-0 flex-1 basis-56 items-start gap-2">
        <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
        <span className="min-w-0 break-words"><strong>没有生成新稿。</strong>{m.error}当前显示第&nbsp;{m.run}&nbsp;稿。</span>
      </p>
      <Button type="button" variant="outline" size="lg" className="h-11" onClick={m.retry}>
        <RotateCcw data-icon="inline-start" aria-hidden /> 重试
      </Button>
    </div>
  )
}

function ForecastCard({ m }: { m: Studio }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle role="heading" aria-level={2}>预测对比</CardTitle>
        <CardDescription>模拟数据，非真实投放结果。涨跌幅相对方向 A。</CardDescription>
        <CardAction><Badge variant="outline">模拟</Badge></CardAction>
      </CardHeader>
      <CardContent>
        <Table>
          <TableCaption className="text-left">方向 {m.variant} 的 Reach 模拟区间 {compact.format(m.forecast.reachRange[0])} 至 {compact.format(m.forecast.reachRange[1])}</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead scope="col">方向</TableHead>
              <TableHead scope="col" className="text-right">Reach</TableHead>
              <TableHead scope="col" className="text-right">CTR</TableHead>
              <TableHead scope="col" className="text-right">Conversion</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {VARIANT_IDS.map((id) => {
              const f = m.forecasts[id]
              const on = id === m.variant
              return (
                <TableRow key={id} data-state={on ? "selected" : undefined}>
                  <TableHead scope="row" className="font-medium">
                    <button type="button" onClick={() => m.setVariant(id)} aria-pressed={on} className="-mx-1 inline-flex min-h-11 items-center gap-2 rounded-md px-1 text-left font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                      <span className="ppc-num">{id}</span>
                      <span>{spec.variants.find((v) => v.id === id)?.name}</span>
                    </button>
                  </TableHead>
                  {(["reach", "ctr", "conversion"] as const).map((k) => (
                    <TableCell key={k} className="ppc-num text-right">
                      <span className={on ? "font-semibold" : ""}>{k === "reach" ? compact.format(f.reach) : pct.format(f[k])}</span>
                      <span className="block text-xs text-muted-foreground">{id === "A" ? "基准" : delta.format(f[k] / m.forecasts.A[k] - 1)}</span>
                    </TableCell>
                  ))}
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

function ActivityCard({ m }: { m: Studio }) {
  return (
    <Card>
      <CardHeader><CardTitle role="heading" aria-level={2}>最近活动</CardTitle></CardHeader>
      <CardContent>
        <ul className="flex flex-col">
          {m.log.map((e, i) => (
            <li key={e.id} className="min-w-0">
              {i > 0 ? <Separator /> : null}
              <p className="flex items-start justify-between gap-4 py-2.5 text-sm leading-6">
                <span className={`min-w-0 break-words ${e.kind === "error" || e.kind === "check" ? "text-destructive" : ""}`}>{e.text}</span>
                <span className="ppc-num shrink-0 text-muted-foreground">{e.at}</span>
              </p>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

function BriefCard({ m }: { m: Studio }) {
  const bad = Boolean(m.briefError)
  const failed = m.phase === "error"
  // Invalid Brief on Generate: the hook logs the check; move focus to the field that needs fixing.
  const submit = () => {
    if (m.briefIssue) document.getElementById("ppc-brief")?.focus()
    m.generate()
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle role="heading" aria-level={2}>Brief 与设置</CardTitle>
        <CardDescription>产品、受众、上线日期。</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5" data-invalid={bad ? "" : undefined}>
          <label htmlFor="ppc-brief" className="text-sm font-medium">Brief</label>
          <Textarea
            id="ppc-brief"
            name="brief"
            autoComplete="off"
            rows={6}
            value={m.settings.brief}
            onChange={(e) => m.setField("brief", e.target.value)}
            onBlur={m.touchBrief}
            aria-invalid={bad}
            aria-describedby="ppc-brief-note"
            placeholder="例如：产品卖点、目标人群、上线日期…"
            className="min-h-32 resize-y leading-6"
          />
          <div id="ppc-brief-note" className="flex items-start justify-between gap-3 text-xs">
            {bad ? <p role="alert" className="min-w-0 break-words text-destructive">{m.briefError}</p> : <p className="text-muted-foreground">离开输入框时检查。</p>}
            <span className={`ppc-num shrink-0 ${bad ? "text-destructive" : "text-muted-foreground"}`}>{nf.format(m.briefCount)}&nbsp;/&nbsp;{nf.format(BRIEF_MAX)}</span>
          </div>
        </div>

        {CONTROL_KEYS.map((key) => {
          const items = Object.fromEntries(m.options[key].map((o) => [o.id, o.label]))
          const labelId = `ppc-${key}-label`
          return (
            <div key={key} className="flex flex-col gap-1.5">
              <label id={labelId} htmlFor={`ppc-${key}`} className="text-sm font-medium">{CONTROL_LABELS[key]}</label>
              <Select items={items} value={m.settings[key]} onValueChange={(v) => v && m.setField(key, v)} name={key}>
                <SelectTrigger id={`ppc-${key}`} aria-labelledby={labelId} className="h-11 w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {m.options[key].map((o) => (
                      <SelectItem key={o.id} value={o.id}>{o.label}</SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          )
        })}

        <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm text-muted-foreground">
          <input type="checkbox" name="fail-next" checked={m.failNext} onChange={(e) => m.setFailNext(e.target.checked)} className="mt-0.5 size-4 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" />
          <span>下次 Generate 模拟失败，查看错误与重试，输入会保留。</span>
        </label>
      </CardContent>
      <CardFooter className="flex flex-col items-stretch gap-3">
        {m.loading ? (
          <Progress value={((m.stage + 1) / m.stages.length) * 100} aria-label="生成进度">
            <span className="text-sm font-medium">{m.stages[m.stage]}…</span>
          </Progress>
        ) : null}
        <div aria-live="polite" className="min-h-5 text-sm">
          {m.notice && !failed ? (
            <p className={`flex items-start gap-1.5 ${m.notice.tone === "error" ? "text-destructive" : "text-foreground"}`}>
              {m.notice.tone === "success" ? <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden /> : null}
              <span className="min-w-0 break-words">{m.notice.text}</span>
            </p>
          ) : null}
        </div>
        <Button type="button" size="lg" className="h-11 w-full" onClick={submit} disabled={m.loading}>
          {m.loading ? <LoaderCircle data-icon="inline-start" className="motion-safe:animate-spin" aria-hidden /> : failed ? <RotateCcw data-icon="inline-start" aria-hidden /> : null}
          {m.loading ? "生成中…" : failed ? "重试" : "Generate"}
        </Button>
        <div className="grid grid-cols-2 gap-3">
          <Button type="button" variant="outline" size="lg" className="h-11" onClick={m.save} disabled={m.loading}>
            <Save data-icon="inline-start" aria-hidden /> Save
          </Button>
          <Button type="button" variant="outline" size="lg" className="h-11" onClick={() => m.exportPack("md")} disabled={m.loading}>
            <Download data-icon="inline-start" aria-hidden /> Export
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}
