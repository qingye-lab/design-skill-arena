"use client"

import { Field } from "@base-ui/react/field"
import { Download, LoaderCircle, PenTool, Save, WandSparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { fields, labels, letters, useCampaign, type Campaign, type Direction } from "./core"

const typeLab: Campaign = {
  product: "字游 · 动态海报工具",
  brief: "字游开放首轮公测。用一个汉字演示动态排版效果，邀请设计师上传作品，免费导出首张动态海报。",
  audiences: ["平面设计师", "独立创作者", "设计系学生"],
  concepts: {
    A: ["字形拉伸", "让字乘风", "拉长一笔，风就有了方向。拖动字形，设计自己的动态标题。", "免费试做海报"],
    B: ["循环节奏", "回声有形", "设定循环间隔，让每个字跟着音乐一拍一拍地出现。", "试用节拍模板"],
    C: ["空间叠印", "一字成山", "叠印三层笔画，用远近错位排出一座山。", "下载叠印预设"],
  },
}

const glyphs = {
  A: { paper: "#e1f367", ink: "#132f2b", echo: "#79ac56", path: "M14 182Q35 143 35 79V22H155V114Q155 166 179 180L192 142M61 54L131 154M128 51Q103 117 54 154" },
  B: { paper: "#202453", ink: "#fff5e5", echo: "#755eee", path: "M24 23H176V177H24ZM69 69H131V131H69Z" },
  C: { paper: "#ffbd99", ink: "#541d32", echo: "#e96353", path: "M25 69V171H175V69M100 19V166" },
}

function TypeSpecimen({ direction }: { direction: Direction }) {
  const art = glyphs[direction]
  return (
    <svg aria-hidden="true" viewBox="-32 -25 270 252" fill="none" strokeLinejoin="round" className="zy-character">
      {Array.from({ length: 10 }, (_, step) => {
        const d = 9 - step
        const pose = { A: `translate(${-d * 4} ${d * 2}) skewX(-6)`, B: `rotate(${5 * d} 100 100) scale(${1 - d * 0.032})`, C: `translate(${d * 4} ${-d * 3})` }
        return <path key={step} d={art.path} stroke={d ? art.echo : art.ink} strokeWidth={d ? 2 : 18} transform={pose[direction]} />
      })}
    </svg>
  )
}

export default function ProductPolishChain() {
  const work = useCampaign("product-polish-chain", typeLab, { linkDirection: true, warnOnLeave: true })
  const palette = glyphs[work.direction]
  const ActionIcon = work.busy ? LoaderCircle : WandSparkles
  return (
    <div className="ziyou bg-background text-foreground" lang="zh-CN">
      <a href="#zy-work" className="sr-only focus:not-sr-only">跳到工作区</a>
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3" translate="no"><PenTool aria-hidden="true" /><strong>Muse</strong> AI Campaign Studio</div>
        <span translate="no">GPT-6.3 Astra · impeccable + shadcn-best-practices + web-interface-guidelines</span>
      </header>
      <main id="zy-work" tabIndex={-1}>
        <div className="zy-title flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-3">
            <h1>字游公测招募</h1>
            <span className="text-muted-foreground">第 {work.version} 版{work.dirty && " · 未保存"}</span>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="lg" onClick={work.save} disabled={work.busy}><Save aria-hidden="true" data-icon="inline-start" />保存 Save</Button>
            <Button variant="outline" size="lg" onClick={work.download} disabled={work.busy}><Download aria-hidden="true" data-icon="inline-start" />导出 Export</Button>
          </div>
        </div>
        <form onSubmit={event => { event.preventDefault(); work.generate() }}>
          <fieldset className="zy-setup">
            <legend className="sr-only">创意设置</legend>
            <Field.Root data-invalid={work.invalid || undefined} className="min-w-0">
              <div className="flex items-baseline justify-between">
                <label htmlFor="zy-brief">发布 Brief</label>
                <span className="text-muted-foreground tabular-nums">{work.brief.length} / 280</span>
              </div>
              <Textarea id="zy-brief" name="brief" autoComplete="off" rows={4} {...work.briefProps} />
              {work.invalid && <p className="text-destructive" id="brief-error" role="alert">{work.error}</p>}
            </Field.Root>
            <fieldset className="zy-options" disabled={work.busy}>
              <legend className="sr-only">投放条件</legend>
              {fields.map(field => (
                <Field.Root key={field} disabled={work.busy} data-disabled={work.busy || undefined} className="min-w-0">
                  <label htmlFor={`zy-${field}`}>{field}</label>
                  <Select name={field} autoComplete="off" value={work.settings[field]} disabled={work.busy} onValueChange={value => { if (value) work.change(field, value) }}>
                    <SelectTrigger id={`zy-${field}`} className="w-full"><SelectValue /></SelectTrigger>
                    <SelectContent className="motion-reduce:animate-none!">
                      <SelectGroup>{work.options[field].map(value => <SelectItem value={value} key={value}>{value}</SelectItem>)}</SelectGroup>
                    </SelectContent>
                  </Select>
                </Field.Root>
              ))}
            </fieldset>
            <div className="zy-actions">
              <Button type="submit" disabled={work.busy} focusableWhenDisabled className="w-full" size="lg">
                <ActionIcon data-icon="inline-start" aria-hidden="true" className={work.busy ? "motion-safe:animate-spin" : undefined} />{work.generateText}
              </Button>
              <label className="inline-flex min-h-11 cursor-pointer items-center gap-2">
                <input name="simulate" autoComplete="off" {...work.failureToggle} />模拟下次生成失败
              </label>
              <p role="status" aria-live="polite" data-failed={work.failed}>{work.feedback}</p>
            </div>
          </fieldset>
        </form>
        <Separator />
        <div className="zy-proof">
          <Tabs value={work.direction} onValueChange={value => {
            if (value === "A" || value === "B" || value === "C") work.select(value)
          }} className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <TabsList variant="line" aria-label="创意方向">
                {letters.map(letter => <TabsTrigger key={letter} value={letter}>{letter} {typeLab.concepts[letter][0]}</TabsTrigger>)}
              </TabsList>
              <span className="text-muted-foreground">{work.settings.渠道} · 海报预览</span>
            </div>
            {letters.map(letter => (
              <TabsContent value={letter} key={letter}>
                {work.direction === letter && <>
                  <article style={{ backgroundColor: palette.paper, color: palette.ink, filter: work.filter }}>
                    <div>
                      <strong>字游</strong>
                      <h2>{work.title}</h2>
                      <span>{work.action}</span>
                    </div>
                    <TypeSpecimen direction={letter} />
                  </article>
                  <p className="zy-caption">{work.caption}</p>
                </>}
              </TabsContent>
            ))}
          </Tabs>
          <aside>
            <h2>投放预测 <span className="text-muted-foreground">模拟数据</span></h2>
            <p className="text-muted-foreground">{work.direction} · {work.name}，面向{work.settings.受众}</p>
            <dl aria-live="polite">{labels.map((label, i) => <div key={label}><dt translate="no">{label}</dt><dd>{work.metrics[i]}</dd></div>)}</dl>
            <Separator />
            <h2>最近活动</h2>
            <ol>{work.events.map((event, index) => <li key={index}>{event}</li>)}</ol>
          </aside>
        </div>
      </main>
      <style>{`
        .ziyou{--background:#fbfcf9;--foreground:#031816;--muted:#e5efe9;--muted-foreground:#4c6461;--primary:#085a4c;--primary-foreground:#fff;--input:#809b93;--border:#b8cbc4;--ring:#09715b;--destructive:#ac1c39;--pad:max(4%,(100% - 1300px)/2);min-height:100svh;font:400 14px/1.55 var(--font-ui);accent-color:var(--primary);caret-color:var(--primary);scrollbar-color:var(--input) var(--background);-webkit-tap-highlight-color:#14504426;color-scheme:light}
        .ziyou ::selection{background:#bce9cc;color:var(--foreground)}.ziyou header{padding:16px var(--pad);background:#11312d;color:#fff}.ziyou header svg{color:#e1f367}.ziyou header strong{font-size:23px;line-height:1.2}.ziyou header span{font-size:13px;color:#d1e2dc;overflow-wrap:anywhere}
        .ziyou main{margin:0 var(--pad);padding-bottom:max(36px,env(safe-area-inset-bottom));scroll-margin-top:16px}.ziyou h1,.ziyou h2{text-wrap:balance;font-weight:650}.ziyou h1{font-size:26px}.ziyou .zy-title{padding:23px 0 18px}.ziyou :is(button,a,input){touch-action:manipulation;cursor:pointer}.ziyou :is(button,textarea){transition-property:opacity,transform}.ziyou :is(a,button,textarea,input,[role=tabpanel]):focus-visible{outline:3px solid var(--ring);outline-offset:3px}.ziyou :disabled{cursor:wait}.ziyou [data-slot=select-trigger]:hover{background:var(--muted)}
        .ziyou .zy-setup{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(336px,1fr) minmax(200px,19%);gap:3%;padding-bottom:24px}.ziyou fieldset{min-width:0}.ziyou .zy-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 16px}.ziyou label{display:inline-flex;font-weight:500;margin-bottom:5px}.ziyou textarea{min-height:110px;line-height:1.65;resize:vertical}.ziyou .zy-actions{padding-top:26px}.ziyou .zy-actions button{min-height:44px}.ziyou .zy-actions label{margin:0}.ziyou [role=status]{min-height:22px;color:var(--primary)}.ziyou [data-failed=true]{color:var(--destructive)}
        .ziyou .zy-proof{display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,24%);gap:4%;padding-top:20px}.ziyou [data-slot=tabs-list]{min-height:44px;max-width:100%}.ziyou [role=tab]{min-height:38px}.ziyou [data-slot=tabs-content]{margin-top:10px;container-type:inline-size}.ziyou article{display:grid;grid-template-columns:48% 52%;padding:4.5% 6%;align-items:center;border-radius:5px}.ziyou article strong{font-size:clamp(16px,3.2cqw,36px);font-weight:800}.ziyou article h2{font-size:clamp(25px,7.6cqw,88px);font-weight:850;line-height:1.14;margin:14% 0 9%;letter-spacing:-.025em}.ziyou article span{font-size:clamp(13px,1.9cqw,20px);font-weight:600}.ziyou .zy-character{width:100%;transform:translateX(3%);animation:zy-set .28s cubic-bezier(.16,1,.3,1)}@keyframes zy-set{from{opacity:.65;transform:translateX(7%)}}.ziyou .zy-caption{font-size:16px;margin-top:14px;overflow-wrap:anywhere;line-height:1.75}
        .ziyou aside{min-width:0;padding-top:6px}.ziyou aside h2{font-size:18px;margin-bottom:8px}.ziyou aside h2 span{font-size:13px;font-weight:400;margin-left:6px}.ziyou dl{margin:12px 0 22px}.ziyou dl div{display:flex;justify-content:space-between;align-items:baseline;padding:8px 0}.ziyou dd{font-size:23px;font-weight:600;font-variant-numeric:tabular-nums}.ziyou aside [data-slot=separator]{margin-bottom:22px}.ziyou li{padding:6px 0;overflow-wrap:anywhere}.ziyou li:not(:first-child){color:var(--muted-foreground)}
        @media(max-width:950px){.ziyou .zy-setup{grid-template-columns:1fr 1fr;gap:14px 20px}.ziyou .zy-actions{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;grid-column:1/-1;padding:0}.ziyou .zy-actions button{width:auto;min-width:160px}.ziyou .zy-proof{grid-template-columns:minmax(0,1fr) 220px}}
        @media(max-width:760px){.ziyou{--pad:max(16px,env(safe-area-inset-left),env(safe-area-inset-right))}.ziyou .zy-title{padding:16px 0}.ziyou .zy-setup,.ziyou .zy-proof{grid-template-columns:minmax(0,1fr);gap:16px}.ziyou .zy-setup{padding-bottom:12px}.ziyou .zy-options{column-gap:12px}.ziyou .zy-actions{gap:2px 12px}.ziyou .zy-actions button{min-width:140px}.ziyou [role=status]{flex-basis:100%}.ziyou button,.ziyou [role=tab]{min-height:44px}.ziyou [data-slot=tabs-list]{min-height:50px;width:100%}.ziyou [role=tab]{padding-inline:1px}.ziyou article{min-height:60cqw}.ziyou textarea{font-size:16px}.ziyou .zy-proof{padding-top:10px}.ziyou aside{padding-top:0}.ziyou dl div{padding:4px 0}}
        @media(prefers-reduced-motion:reduce){.ziyou *,.ziyou *::after{animation:none!important;transition:none!important}}
      `}</style>
    </div>
  )
}
