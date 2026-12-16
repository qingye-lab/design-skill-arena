"use client"

import { CheckCircle2, Circle, Download, Save } from "lucide-react"
import { fields, labels, letters, useCampaign, type Campaign } from "./core"

const coffee: Campaign = {
  product: "SOLA 热带挂耳系列",
  brief: "为 SOLA 春季限定挂耳咖啡做一组产地海报。三种风味各有一只热带鸟做包装主角，邀请新客订购 9 包品鉴装。",
  audiences: ["咖啡新客", "手冲爱好者", "办公室人群"],
  concepts: {
    A: ["橙花", "醒在橙花里", "埃塞俄比亚水洗，明亮的柑橘和白花香。", "预订九包品鉴装"],
    B: ["红莓", "一口红莓", "肯尼亚浅烘，酸甜如刚摘下的红莓。", "尝鲜红莓单品"],
    C: ["可可", "慢慢回甘", "巴西日晒，可可和榛子的余韵。", "订购可可风味"],
  },
}
const paper = ["#ffb140", "#ff949a", "#abe0c6"]
const plumage = ["#137568", "#6d3474", "#9a4523"]

function TropicalPrint({ index }: { index: number }) {
  return <svg className="sola-print" viewBox="0 0 430 400" aria-hidden="true">
    <circle cx="230" cy="204" r="177" fill="#fff1c5"/>
    <path fill="#113d36" d="M59 416Q26 234 143 189C128 38 298 43 300 158Q307 193 269 239L396 426Z"/>
    <path fill={plumage[index]} d="M118 428Q81 243 210 211Q250 323 388 411ZM291 140Q413 87 384 24Q309 22 291 140M306 172Q382 118 428 165Q397 229 306 172"/>
    <path fill="#fff1c5" d="M161 184Q167 103 216 114Q264 120 262 161Q260 205 206 233Z"/>
    <path fill="#f25327" d="M193 119C76 102 -16 150 12 249Q32 191 197 191Z"/>
    <path fill="#113d36" d="M44 147Q73 163 61 205Q23 214 12 249Q-7 185 44 147"/>
    <path fill={paper[index]} d="M51 144Q109 120 193 136V161Z"/>
    <circle cx="220" cy="148" r="16" fill="#113d36"/><circle cx="225" cy="142" r="5" fill="#fff1c5"/>
    <g fill="none" stroke={paper[index]} strokeWidth="8" strokeLinecap="round"><path d="M155 292Q182 343 239 371M139 332Q164 379 202 397M183 263Q203 312 257 340"/></g>
    <path fill={plumage[index]} d="M67 410Q-9 357 13 275Q87 309 67 410"/>
    <g fill="#f25327"><circle cx="351" cy="252" r="23"/><circle cx="399" cy="231" r="19"/><circle cx="380" cy="286" r="18"/></g>
  </svg>
}

export default function DesignImpeccable() {
  const roast = useCampaign("design-impeccable", coffee)
  return <main className="sola">
    <header className="flex flex-wrap items-center justify-between gap-3"><div><strong>Muse</strong> AI Campaign Studio</div><small>GPT-6.3 Astra / frontend-design + impeccable</small></header>
    <div className="sola-head flex flex-wrap items-center justify-between gap-3">
      <h1>SOLA 热带挂耳首发</h1><div className="flex flex-wrap gap-3 items-center"><small>{roast.settings.渠道} · 第 {roast.version} 版</small>
        <button disabled={roast.busy} onClick={roast.save}><Save/>保存 Save</button><button disabled={roast.busy} onClick={roast.download}><Download/>导出 Export</button>
      </div>
    </div>
    <section className="sola-proofs" aria-label="创意方向">
      {letters.map((letter,index) => {
        const current = roast.direction === letter
        const Mark = current ? CheckCircle2 : Circle
        return <div className="sola-cover" key={letter} data-current={current} style={{backgroundColor:paper[index]}}>
          <button onClick={() => roast.select(letter)} aria-pressed={current}><Mark/>{letter}　{coffee.concepts[letter][0]}</button>
          <article style={{filter:roast.filter}}>
            {current && <div className="sola-copy"><strong>SOLA</strong><h2>{roast.title}</h2><p>{roast.caption}</p><b>{roast.action}</b></div>}
            <TropicalPrint index={index}/>
          </article>
        </div>
      })}
    </section>
    <div className="sola-results"><h2>{roast.direction} · {roast.name} <small>模拟预测</small></h2>
      <dl>{labels.map((label,index) => <div key={label}><dt>{label}</dt><dd>{roast.metrics[index]}</dd></div>)}</dl>
    </div>
    <section className="sola-console">
      <div><label htmlFor="sola-brief">创意 Brief</label><textarea id="sola-brief" rows={3} {...roast.briefProps}/>{roast.invalid && <p role="alert" id="brief-error">{roast.error}</p>}</div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-2">{fields.map(field => <label key={field}>{field}<select value={roast.settings[field]} disabled={roast.busy} onChange={event => roast.change(field,event.target.value)}>{roast.options[field].map(option => <option key={option}>{option}</option>)}</select></label>)}</div>
      <div><button className="sola-go" onClick={roast.generate} aria-disabled={roast.busy}>{roast.generateText}</button>
        <label className="flex gap-2 min-h-11 items-center cursor-pointer"><input {...roast.failureToggle}/>模拟下次生成失败</label>
        <p role="status" data-error={roast.failed}>{roast.feedback}</p>
      </div>
    </section>
    <footer className="flex gap-x-6 gap-y-2 flex-wrap items-baseline"><h2>最近活动</h2>{roast.events.map((entry,index) => <small key={index}>{entry}</small>)}</footer>
    <style>{`
      .sola{--forest:#103e36;--paper:#fffbee;--gutter:max(4%,(100% - 1280px)/2);background:var(--paper);min-height:100svh;color:var(--forest);font:500 15px/1.55 "Avenir Next","PingFang SC",sans-serif;accent-color:#ffb140;caret-color:#ffb140;scrollbar-color:#327d6b var(--paper)}
      .sola ::selection{background:#ffcb63;color:#143831}.sola header{padding:14px var(--gutter);background:var(--forest);color:var(--paper)}.sola header strong{font:italic 800 28px Georgia,serif;margin-right:12px}.sola small{font-size:14px;font-weight:400}.sola .sola-head{margin:22px var(--gutter)}.sola h1{font-weight:700;font-size:25px}.sola button{cursor:pointer;min-height:42px;padding:6px 16px;border:1px solid #578074;border-radius:8px;display:flex;align-items:center;justify-content:center;gap:8px;font-size:14px;font-weight:600}.sola button:hover{background:#e0eedc}.sola :disabled,.sola [aria-disabled=true]{opacity:.65;cursor:wait}.sola button svg{width:17px;height:17px}.sola :focus-visible{outline:3px solid #5137c5;outline-offset:3px}
      .sola .sola-proofs{margin:0 var(--gutter);display:flex;gap:12px}.sola .sola-cover{flex:1;min-width:0;border-radius:14px;display:flex;flex-direction:column;transition:flex-grow .36s cubic-bezier(.16,1,.3,1);color:#102f29}.sola .sola-cover[data-current=true]{flex-grow:4.3}.sola .sola-cover button{border:none;justify-content:flex-start;padding:12px 9%;font-size:16px;min-height:50px}.sola .sola-cover button:hover{background:#ffffff4a}.sola [data-current=true] button{padding-left:6%}.sola .sola-cover button:focus-visible{outline-offset:-5px}
      .sola article{position:relative;flex:1;overflow:hidden;border-radius:0 0 14px 14px;min-height:300px}.sola .sola-copy{width:55%;padding:0 0 5% 6%;overflow-wrap:anywhere}.sola .sola-copy strong{font:900 clamp(56px,7vw,96px)/1 Georgia,serif;letter-spacing:-.04em}.sola .sola-copy h2{font-size:clamp(28px,3.1vw,48px);font-weight:900;text-wrap:balance}.sola .sola-copy p{margin:8px 0 24px}.sola .sola-copy b{border-bottom:2px solid currentColor;padding-bottom:3px}.sola .sola-print{position:absolute;bottom:-1%;width:48%;right:0}.sola [data-current=false] .sola-print{max-width:none;width:340px;right:50%;transform:translateX(50%)}
      .sola .sola-results,.sola dl,.sola dl div{display:flex;align-items:baseline;justify-content:space-between;gap:14px}.sola .sola-results{margin:20px var(--gutter) 26px}.sola h2{font-size:18px;font-weight:650}.sola h2 small{margin-left:12px}.sola dl{width:66%}.sola dd{font-size:26px;font-weight:700;font-variant-numeric:tabular-nums}
      .sola .sola-console{margin:0 var(--gutter);padding:24px 28px;background:var(--forest);color:var(--paper);border-radius:14px;display:grid;grid-template-columns:1.35fr 1fr .6fr;gap:3%;font-size:14px}.sola textarea,.sola select{display:block;margin-top:5px;padding:8px;background:#194b42;resize:vertical;border:1px solid #86ab9e;border-radius:6px;width:100%;font-weight:400;min-height:42px}.sola textarea{min-height:119px;line-height:1.75;font-size:15px}.sola select{cursor:pointer}.sola .sola-go{width:100%;margin-top:26px;min-height:46px;background:#ffb140;color:#10332c;border:none;font-size:16px}.sola .sola-go:hover{background:#ffd383}.sola .sola-console :focus-visible{outline-color:#ffe292}.sola [data-error=true],.sola [role=alert]{color:#ffc2c2}.sola footer{margin:24px var(--gutter) 0;padding-bottom:36px}.sola footer h2{font-size:16px}
      @media(max-width:980px){.sola .sola-console{grid-template-columns:1fr 1fr;gap:18px}.sola .sola-go{margin-top:0}.sola .sola-cover button{font-size:14px;padding-inline:7px}.sola .sola-results{flex-wrap:wrap}.sola dl{width:100%}}
      @media(max-width:760px){.sola .sola-proofs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.sola .sola-cover{display:contents}.sola .sola-cover button{background:inherit;justify-content:center;padding:4px;gap:5px}.sola [data-current=true] button{box-shadow:inset 0 0 0 2px var(--forest)}.sola article{grid-column:1/-1;grid-row:2;min-height:230px;border-radius:12px;background:inherit}.sola [data-current=false] article{display:none}.sola .sola-copy{padding:6% 0 7% 5%;font-size:13px}.sola .sola-copy strong{font-size:11vw}.sola .sola-copy h2{font-size:6vw}.sola .sola-copy p{margin-bottom:14px}.sola .sola-console{grid-template-columns:minmax(0,1fr);padding:18px}.sola textarea,.sola select{font-size:16px}.sola dl div{display:block}.sola dd{font-size:22px}.sola button{min-height:44px}.sola .sola-head small{width:100%}.sola .sola-head{margin-block:16px}}
      @media(prefers-reduced-motion:reduce){.sola .sola-cover{transition:none}}
    `}</style>
  </main>
}
