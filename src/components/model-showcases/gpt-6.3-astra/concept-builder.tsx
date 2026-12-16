"use client"

import Image from "next/image"
import { useState } from "react"
import { Aperture, Check, Download, RectangleHorizontal, Save, Square, Wand2 } from "lucide-react"
import { fields, labels, letters, useCampaign, type Campaign } from "./core"

const lamp: Campaign = {
  product: "Luma 雾面氛围灯",
  brief: "为 Luma 便携氛围灯推出三张家居场景图。表现雾面玻璃的温润光线，让读者想象它在床头、书桌和客厅的样子。",
  audiences: ["独居青年", "新居家庭", "室内设计师"],
  concepts: {
    A: ["蓝调卧室", "夜有微光", "一盏 Luma，陪你读完睡前最后一页。", "预约新品"],
    B: ["日光书房", "光落桌边", "雾面玻璃滤去刺眼的光，书桌也有了午后。", "了解灯光模式"],
    C: ["静谧客厅", "一室安静", "轻触调暗 Luma，把客厅留给彼此。", "选购双灯组合"],
  },
}
const scenes = [
  "/model-assets/gpt-6.3-astra/luma-evening.webp",
  "/model-assets/gpt-6.3-astra/luma-day.webp",
  "/model-assets/gpt-6.3-astra/luma-duo.webp",
]
type Studio = ReturnType<typeof useCampaign>

function Filmstrip({ studio }: { studio: Studio }) {
  return <nav aria-label="创意方向">{letters.map((letter,index) => <button key={letter} aria-pressed={studio.direction === letter} onClick={() => studio.select(letter)}>
    <Image unoptimized width={156} height={104} src={scenes[index]} alt=""/>
    <span>{letter} {lamp.concepts[letter][0]} {studio.direction === letter && <Check/>}</span>
  </button>)}</nav>
}

function Lightbox({ studio }: { studio: Studio }) {
  const [square, setSquare] = useState(false)
  return <section className="luma-stage">
    <div className="flex items-center flex-wrap justify-between gap-2">
      <h2>{studio.settings.渠道} · {studio.name}</h2>
      <div className="flex gap-1" role="group" aria-label="画面比例">
        <button aria-pressed={!square} onClick={() => setSquare(false)}><RectangleHorizontal/> 横版</button><button aria-pressed={square} onClick={() => setSquare(true)}><Square/> 方版</button>
      </div>
    </div>
    <figure data-square={square} data-mint={studio.index === 1} style={{filter:studio.filter}}>
      <div className="luma-shot"><Image unoptimized fetchPriority="high" fill src={scenes[studio.index]} alt={`${studio.name}中的 Luma 雾面氛围灯`}/></div>
      <figcaption><strong>Luma</strong><h3>{studio.title}</h3><span>{studio.action}</span></figcaption>
    </figure>
    <p>{studio.caption}</p>
    <div className="luma-forecast"><span>模拟预测</span><dl>{labels.map((label,index) => <div key={label}><dt>{label}</dt><dd>{studio.metrics[index]}</dd></div>)}</dl></div>
  </section>
}

function Inspector({ studio }: { studio: Studio }) {
  return <aside>
    <h2>创意设置</h2>
    <label htmlFor="luma-brief">发布 Brief</label><textarea id="luma-brief" rows={4} {...studio.briefProps}/>
    {studio.invalid && <p id="brief-error" role="alert">{studio.error}</p>}
    {fields.map(field => <label className="luma-setting" key={field}>{field}<select disabled={studio.busy} value={studio.settings[field]} onChange={event => studio.change(field,event.target.value)}>{studio.options[field].map(value => <option key={value}>{value}</option>)}</select></label>)}
    <button className="luma-render" aria-disabled={studio.busy} onClick={studio.generate}><Wand2/> {studio.generateText}</button>
    <label className="flex gap-2 items-center min-h-11 cursor-pointer"><input {...studio.failureToggle}/> 模拟下次生成失败</label>
    <p role="status" data-error={studio.failed}>{studio.feedback}</p>
    <h2>最近活动</h2>{studio.events.map((entry,position) => <p key={position}>{entry}</p>)}
  </aside>
}

export default function ConceptBuilder() {
  const studio = useCampaign("concept-builder", lamp)
  return <main className="luma">
    <header className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3"><Aperture/><strong>Muse</strong> AI Campaign Studio</div>
      <span>GPT-6.3 Astra / frontend-app-builder</span>
    </header>
    <div className="luma-title flex flex-wrap items-center justify-between gap-3"><h1>Luma 氛围灯 <span>新品发布 · V{studio.version}</span></h1>
      <div className="flex gap-2"><button disabled={studio.busy} onClick={studio.save}><Save/>保存 Save</button><button disabled={studio.busy} onClick={studio.download}><Download/>导出 Export</button></div>
    </div>
    <div className="luma-shell"><Filmstrip studio={studio}/><Lightbox studio={studio}/><Inspector studio={studio}/></div>
    <style>{`
      .luma{--ink:#f5f7fc;--quiet:#b5bece;--surface:#222731;--edge:#3a414f;--active:#afd3fe;--pad:max(3%,(100% - 1400px)/2);min-height:100svh;background:#171b22;color:var(--ink);font:400 14px/1.55 "Helvetica Neue","PingFang SC",sans-serif;color-scheme:dark;accent-color:var(--active)}
      .luma header{padding:14px var(--pad);background:var(--surface);border-bottom:1px solid var(--edge)}.luma header svg{color:var(--active)}.luma header strong{font-size:23px}.luma header span,.luma h1 span,.luma aside p,.luma .luma-forecast span,.luma dt{font-size:13px;font-weight:400;color:var(--quiet)}.luma .luma-title{margin:22px var(--pad)}.luma h1{font-weight:600;font-size:24px}.luma h1 span{margin-left:12px}.luma h2{font-weight:600;font-size:16px}
      .luma button{display:flex;align-items:center;gap:8px;justify-content:center;min-height:40px;padding:0 14px;border-radius:6px;background:var(--surface);border:1px solid #596171;cursor:pointer;font-size:14px;font-weight:500;transition:background-color .16s}.luma button svg{width:16px;height:16px}.luma button:hover,.luma select:hover{background:#3c4554}.luma :disabled,.luma [aria-disabled=true]{opacity:.65;cursor:wait}.luma :focus-visible{outline:3px solid #f3c589;outline-offset:3px}
      .luma .luma-shell{display:grid;grid-template-columns:13% minmax(0,1fr) minmax(300px,25%);gap:2.5%;padding:0 var(--pad) 36px}.luma nav{display:flex;flex-direction:column;gap:18px;padding-top:54px}.luma nav button{display:block;padding:4px;border:2px solid transparent;background:none;color:var(--quiet);text-align:left}.luma nav button:hover{background:var(--edge)}.luma nav img{aspect-ratio:1.52;width:100%;object-fit:cover;border-radius:3px}.luma nav span{display:flex;gap:3px;align-items:center;justify-content:space-between;padding:8px 3px 4px;font-size:13px}.luma nav [aria-pressed=true]{border-color:var(--active);background:#243548;color:var(--active)}
      .luma .luma-stage{container-type:inline-size}.luma .luma-stage button{border:none;min-height:38px;padding:0 10px;font-size:13px;color:var(--quiet)}.luma .luma-stage [aria-pressed=true]{background:#3d526e;color:var(--ink)}.luma figure{position:relative;isolation:isolate;aspect-ratio:1.6;max-width:100%;margin:16px auto;border-radius:4px;overflow:hidden;background:#153453;container-type:inline-size}.luma .luma-shot{position:absolute;inset:0}.luma figure img{object-fit:cover}.luma figure[data-square=true]{aspect-ratio:1;max-width:min(100%,520px);background:#ece6dd}.luma [data-square=true] .luma-shot{top:37.5%}.luma figure[data-square=true] figcaption{display:grid;grid-template-columns:1fr auto;align-items:center;inset:0 7% 62.5%;width:auto;color:#1e232a;text-shadow:none;padding-block:4%}.luma [data-square=true] h3{grid-row:2;grid-column:1/-1;margin:0;font-size:7.5cqw}.luma figcaption{position:absolute;left:7%;top:14%;width:40%;color:white;font-family:Georgia,"Songti SC",serif;text-shadow:0 2px 10px #0b152477}.luma [data-mint=true] figcaption{color:#231f1a;text-shadow:0 1px 10px #f6f2eac8}.luma figcaption strong{font-size:4.5cqw;font-weight:400}.luma h3{font-size:8cqw;line-height:1.25;margin:14% 0 8%;text-wrap:balance}.luma figcaption span{font-size:clamp(13px,2.5cqw,22px)}.luma .luma-stage p{overflow-wrap:anywhere;font-size:16px;line-height:1.75}
      .luma .luma-forecast{display:flex;align-items:center;gap:12%;border-top:1px solid var(--edge);margin-top:22px;padding-top:18px}.luma dl{display:flex;flex:1;justify-content:space-between;gap:12px;font-variant-numeric:tabular-nums}.luma dd{font-size:clamp(20px,3.6cqw,30px);font-weight:600}
      .luma aside{background:var(--surface);padding:22px;border-radius:10px}.luma aside h2{margin-bottom:17px}.luma textarea,.luma select{background:#181e27;border:1px solid #657187;border-radius:6px;padding:9px;font-size:14px}.luma textarea{display:block;width:100%;resize:vertical;line-height:1.75;margin:8px 0 14px}.luma .luma-setting{display:flex;justify-content:space-between;align-items:center;min-height:52px}.luma select{width:65%;cursor:pointer}.luma .luma-render{background:var(--active);width:100%;margin-top:18px;color:#12253f;font-size:15px;font-weight:600;min-height:46px}.luma .luma-render:hover{background:#d2e6ff}.luma aside p{margin:6px 0}.luma [role=status]{min-height:24px;color:var(--active)}.luma [role=alert],.luma [data-error=true]{color:#ffafa5}.luma aside h2:not(:first-child){border-top:1px solid var(--edge);margin:16px 0 10px;padding-top:18px}
      @media(max-width:1050px){.luma .luma-shell{grid-template-columns:minmax(0,1fr) 300px;gap:20px}.luma nav{flex-direction:row;grid-column:1/-1;gap:12px;padding:0}.luma nav button{flex:1;max-width:150px}}
      @media(max-width:760px){.luma .luma-shell{display:flex;flex-direction:column}.luma nav{gap:6px}.luma nav span{font-size:12px;padding:7px 0 4px}.luma nav span svg{display:none}.luma button,.luma .luma-stage button{min-height:44px}.luma textarea,.luma select{font-size:16px}.luma .luma-forecast{display:block;margin-top:14px;padding-top:12px}.luma dl{margin-top:8px}.luma .luma-title{margin-block:16px}}
      @media(prefers-reduced-motion:reduce){.luma button{transition:none}}
    `}</style>
  </main>
}
