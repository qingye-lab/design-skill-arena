"use client"

import { AudioLines, Check, Download, Save, WandSparkles } from "lucide-react"
import { fields, labels, letters, useCampaign, type Campaign } from "./core"

const loop: Campaign = {
  product: "Loopbox 口袋节拍器",
  brief: "Loopbox 是能录下街头声音的节拍创作 App。为首发制作社交媒体招募素材，邀请独立音乐人免费试用 14 天。",
  audiences: ["独立音乐人", "短视频创作者", "音乐新手"],
  concepts: {
    A: ["城市采样", "把街道变成鼓机", "录下车铃、脚步和雨声，拼成第一段城市节拍。", "免费试用 14 天"],
    B: ["灵感速记", "随手录，随时编", "哼两小节，Loopbox 自动对齐每一拍。", "下载试用版"],
    C: ["合奏邀请", "来接下一拍", "把四小节发给朋友，一人一轨，合写一首歌。", "参加合奏计划"],
  },
}

export default function ImpeccableFullFlow() {
  const track = useCampaign("impeccable-full-flow", loop)
  const rhythm = ["411243125142311342341341", "112345432123433221235432", "532342133125311153234213"][track.index]
  return <main className="loopbox">
    <header className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3"><AudioLines size={28}/><strong>Muse</strong> AI Campaign Studio</div>
      <span>GPT-6.3 Astra　/　impeccable</span>
    </header>
    <div className="loop-project flex flex-wrap items-center justify-between gap-3">
      <h1>Loopbox 首发招募</h1>
      <div className="flex flex-wrap items-center gap-3"><span>{track.dirty ? "待保存" : `版本 ${track.version}`}</span>
        <button onClick={track.save} disabled={track.busy}><Save/> 保存 Save</button><button onClick={track.download} disabled={track.busy}><Download/> 导出 Export</button>
      </div>
    </div>
    <div className="loop-work">
      <section className="loop-config">
        <label htmlFor="loop-note">活动 Brief</label>
        <textarea id="loop-note" {...track.briefProps} rows={5}/>
        {track.invalid && <p role="alert" id="brief-error">{track.error}</p>}
        <div className="loop-inputs">{fields.map(field => <label key={field}>{field}
          <select value={track.settings[field]} disabled={track.busy} onChange={event => track.change(field,event.target.value)}>{track.options[field].map(option => <option key={option}>{option}</option>)}</select>
        </label>)}</div>
        <button className="loop-generate" aria-disabled={track.busy} onClick={track.generate}><WandSparkles/>{track.generateText}</button>
        <label className="flex gap-2 items-center min-h-11 cursor-pointer"><input {...track.failureToggle}/>模拟下次生成失败</label>
        <p role="status" data-error={track.failed}>{track.feedback}</p>
      </section>
      <section className="loop-preview">
        <div className="loop-directions" role="group" aria-label="创意方向">{letters.map(letter => <button key={letter} aria-pressed={track.direction === letter} onClick={() => track.select(letter)}>{track.direction === letter && <Check/>}{letter} {loop.concepts[letter][0]}</button>)}</div>
        <article style={{backgroundColor:["#ff806f","#c7baff","#a7dfc6"][track.index],filter:track.filter}}>
          <h2>Loopbox</h2>
          <div className="loop-beats" aria-hidden="true">{rhythm.split("").map((height,position) => <i key={position} style={{height:`${Number(height)*20}%`,borderRadius:track.index === 1 ? 50 : 3,backgroundColor:position%6 === 0 ? "#fff6de" : "#26193a"}}/>)}</div>
          <h3>{track.title}</h3><p>{track.caption}</p><b>{track.action}</b>
        </article>
        <div className="flex flex-wrap gap-2 justify-between"><span>{track.settings.渠道}预览</span><span>{track.settings.受众} · {track.name}</span></div>
      </section>
      <aside>
        <div><h2>投放预测</h2><p>方向 {track.direction} · 模拟数据</p>
          <dl>{labels.map((label, position) => <div key={label}><dt>{label}</dt><dd>{track.metrics[position]}</dd></div>)}</dl>
        </div>
        <div><h2>最近活动</h2><ol>{track.events.map((event, position) => <li key={position}>{event}</li>)}</ol></div>
      </aside>
    </div>
    <style>{`
      .loopbox{min-height:100svh;background:#f7f6fa;color:#271c37;font:400 14px/1.55 "Avenir Next","PingFang SC",sans-serif;--gutter:max(3.6%,(100% - 1340px)/2);accent-color:#702c69;caret-color:#852d66;scrollbar-color:#aba1b7 #f7f6fa}
      .loopbox ::selection{color:white;background:#6a305f}.loopbox header{background:#2d1c40;color:#fff5fa;padding:17px var(--gutter)}.loopbox strong{font-size:24px}.loopbox header svg{color:#ff9f86}.loopbox .loop-project{padding:24px var(--gutter)}.loopbox h1{font-weight:650;font-size:25px;text-wrap:balance}.loopbox span:not(header span),.loopbox aside p,.loopbox li{color:#60546d}
      .loopbox button{display:flex;justify-content:center;align-items:center;gap:7px;min-height:40px;padding:0 14px;font-weight:600;cursor:pointer;background:white;border:1px solid #b4aebe;border-radius:7px}.loopbox button svg{width:16px;height:16px}.loopbox button:hover,.loopbox select:hover{background:#eee8f3}.loopbox button:active{background:#e6dbee}.loopbox :disabled,.loopbox [aria-disabled=true]{opacity:.6;cursor:wait}.loopbox :focus-visible{outline:3px solid #93366b;outline-offset:3px}
      .loopbox .loop-work{display:grid;grid-template-columns:minmax(274px,24%) minmax(0,1fr) minmax(225px,19%);margin:0 var(--gutter) 36px;background:white;border:1px solid #ded9e6;border-radius:14px}.loopbox section,.loopbox aside{padding:26px;min-width:0}.loopbox h2,.loopbox .loop-config>label:first-child{font-size:18px;font-weight:600}
      .loopbox .loop-inputs{display:grid;gap:12px;margin:18px 0 24px}.loopbox select,.loopbox textarea{display:block;margin-top:6px;resize:vertical;width:100%;border:1px solid #91869e;border-radius:7px;padding:9px 10px;line-height:1.65}.loopbox select{cursor:pointer}.loopbox .loop-generate{background:#69325f;color:white;min-height:46px;border:none;width:100%;font-size:16px}.loopbox .loop-generate:hover{background:#4b1e43}.loopbox [role=status]{min-height:22px;color:#236245}.loopbox [role=alert],.loopbox [data-error=true]{color:#ad2341}
      .loopbox .loop-preview{background:#f0edf4;container-type:inline-size}.loopbox .loop-directions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}.loopbox .loop-directions button{padding:6px;border-color:transparent;background:transparent}.loopbox .loop-directions button:hover{background:#e5dfeb}.loopbox .loop-directions [aria-pressed=true]{background:#fff;border-color:#6e5785}
      .loopbox article{padding:7%;margin:18px auto;overflow-wrap:anywhere;border-radius:5px;color:#26193a}.loopbox article h2{font-size:6cqw;font-weight:800;letter-spacing:-.04em;line-height:1.1}.loopbox .loop-beats{height:30cqw;display:flex;align-items:center;gap:1%;margin:6% 0}.loopbox i{flex:1;transition:height .35s cubic-bezier(.16,1,.3,1)}.loopbox h3{font-size:8cqw;font-weight:900;text-wrap:balance}.loopbox article p{font-size:clamp(14px,2.8cqw,21px);margin:1% 0 6%}.loopbox b{display:inline-block;padding:2% 4%;background:#26193a;color:white;font-weight:600;border-radius:4px}
      .loopbox aside{display:flex;flex-direction:column;gap:42px}.loopbox aside p{margin:6px 0 14px}.loopbox dl div{display:flex;justify-content:space-between;align-items:baseline;gap:6px;padding:16px 0;border-bottom:1px solid #e4dfe9}.loopbox dd{font-size:22px;font-weight:650;font-variant-numeric:tabular-nums}.loopbox li{padding-top:16px;overflow-wrap:anywhere}
      @media(max-width:1100px){.loopbox .loop-work{grid-template-columns:280px minmax(0,1fr)}.loopbox aside{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr}.loopbox section,.loopbox aside{padding:20px}}
      @media(max-width:790px){.loopbox .loop-work{display:flex;flex-direction:column}.loopbox .loop-inputs{grid-template-columns:repeat(2,minmax(0,1fr))}.loopbox .loop-preview{order:-1;border-radius:14px 14px 0 0}.loopbox section,.loopbox aside{padding:16px}.loopbox .loop-directions button{font-size:13px;padding:2px;gap:3px}.loopbox .loop-directions svg{display:none}.loopbox button{min-height:44px}.loopbox select,.loopbox textarea{font-size:16px}.loopbox aside{grid-template-columns:1fr;gap:24px}.loopbox .loop-project{padding-block:16px}}
      @media(prefers-reduced-motion:reduce){.loopbox i{transition:none}}
    `}</style>
  </main>
}
