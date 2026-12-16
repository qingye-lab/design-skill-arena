"use client"

import { ArrowDownToLine, Bookmark, Check } from "lucide-react"
import { fields, labels, letters, useCampaign, type Campaign } from "./core"

const soda: Campaign = {
  product: "Poko 鲜果气泡水",
  brief: "Poko 三款鲜果气泡水同步上新。主打真果汁、零添加糖，把午后第一口冰汽水拍成一张夏日海报。",
  audiences: ["年轻上班族", "校园社团", "户外玩家"],
  concepts: {
    A: ["海盐柠檬", "酸得正好", "一颗西西里黄柠，撞上细密海盐气泡。", "尝鲜价 ¥6.9"],
    B: ["白桃乌龙", "桃气出逃", "白桃的甜之后，是一口清透的冷泡乌龙。", "试试白桃味"],
    C: ["青柚薄荷", "清凉冒泡", "青柚加薄荷，冰一下，才够痛快。", "解锁限定装"],
  },
}

function Tin({ flavor, color }: { flavor: string; color: string }) {
  return <svg viewBox="0 0 380 480" aria-hidden="true" className="poko-tin">
    <defs>
      <linearGradient id="poko-metal"><stop stopColor="#73777e"/><stop offset=".2" stopColor="white"/><stop offset=".6" stopColor="#9b9ba2"/><stop offset=".85" stopColor="white"/><stop offset="1" stopColor="#535562"/></linearGradient>
      <linearGradient id="poko-glaze"><stop stopOpacity=".23"/><stop offset=".22" stopColor="white" stopOpacity=".44"/><stop offset=".44" stopColor="white" stopOpacity="0"/><stop offset=".87" stopOpacity=".14"/><stop offset="1" stopColor="white" stopOpacity=".35"/></linearGradient>
    </defs>
    <g fill="none" stroke="#fff" strokeWidth="4">{[[27,138,13],[90,56,6],[325,369,22],[341,95,13],[284,421,9],[48,298,24],[37,229,6]].map(([left,top,radius]) => <circle key={left} cx={left} cy={top} r={radius}/>)}</g>
    <g transform="rotate(15 190 240)">
      <rect x="95" y="31" width="190" height="422" rx="24" fill="url(#poko-metal)"/>
      <path id="poko-body" d="M99 42 Q100 58 82 80 L82 405 Q82 421 101 442 Q190 456 279 442 Q298 421 298 405 L298 80 Q281 58 281 42Z" fill={color}/>
      <rect x="92" y="32" width="196" height="10" rx="5" fill="url(#poko-metal)"/>
      <g fill="#1336a3" textAnchor="middle" fontWeight="900"><text x="190" y="112" fontSize="20">{flavor}</text>
        <text transform="rotate(-9 190 218)" x="185" y="239" fontFamily="Georgia,serif" fontStyle="italic" fontSize="100" textLength="203" lengthAdjust="spacingAndGlyphs">Poko</text>
        <text x="190" y="399" fontSize="15">鲜果气泡水　330 mL</text>
      </g>
      <g transform="translate(190 315)" stroke="#fff" strokeWidth="5" fill="none"><circle r="48"/>{Array.from({ length: 8 }, (_, index) => <path key={index} d="M0 0V-46" transform={`rotate(${index*45})`}/>)}</g>
      <path d="M99 42 Q100 58 82 80 L82 405 Q82 421 101 442 Q190 456 279 442 Q298 421 298 405 L298 80 Q281 58 281 42Z" fill="url(#poko-glaze)"/>
    </g>
  </svg>
}

export default function DesignLogic() {
  const mix = useCampaign("design-logic", soda)
  const colors = ["#ffe536", "#ffa6b1", "#b3ed77"]
  return <main className="poko">
    <header className="flex items-center justify-between flex-wrap gap-3"><div className="flex items-center gap-4"><strong>Muse</strong> AI Campaign Studio</div>
      <div className="flex gap-4 items-center flex-wrap"><small>GPT-6.3 Astra / frontend-design</small>
        <button onClick={mix.save} disabled={mix.busy}><Bookmark size={18}/> 保存 Save</button>
        <button onClick={mix.download} disabled={mix.busy}><ArrowDownToLine size={18}/> 导出 Export</button>
      </div>
    </header>
    <div className="poko-desk">
      <section>
        <h1>Poko 夏日上新 <small>{mix.settings.渠道}海报 / 第 {mix.version} 版</small></h1>
        <article style={{ backgroundColor: colors[mix.index], filter: mix.filter }}>
          <Tin color={colors[mix.index]} flavor={mix.name}/>
          <div><em>Poko!</em><h2>{mix.title}</h2><p>{mix.caption}</p><b>{mix.action}</b></div>
        </article>
        <div className="poko-choices">{letters.map((letter, index) => <button key={letter} aria-pressed={mix.direction === letter} onClick={() => mix.select(letter)}>
          <span style={{background:colors[index]}}>{letter}</span>{soda.concepts[letter][0]}{mix.direction === letter && <Check size={16}/>}</button>)}</div>
        <div className="poko-data"><h3>效果预测 <small>模拟数据</small></h3>{labels.map((label, position) => <div key={label}>{label}<b>{mix.metrics[position]}</b></div>)}</div>
      </section>
      <aside>
        <label>创意 Brief<textarea {...mix.briefProps} rows={4}/></label>
        {mix.invalid && <p role="alert" id="brief-error">{mix.error}</p>}
        {fields.map(field => <label className="poko-field" key={field}>{field}<select disabled={mix.busy} value={mix.settings[field]} onChange={event => mix.change(field,event.target.value)}>{mix.options[field].map(option => <option key={option}>{option}</option>)}</select></label>)}
        <button className="poko-mix" disabled={mix.busy} onClick={mix.generate}>{mix.generateText}</button>
        <label className="flex items-center gap-2 text-sm"><input {...mix.failureToggle}/>模拟下次生成失败</label>
        <p role="status" data-failed={mix.failed}>{mix.feedback}</p>
        <h3>最近活动</h3><ul>{mix.events.map((entry,index) => <li key={index}>{entry}</li>)}</ul>
      </aside>
    </div>
    <style>{`
      .poko{min-height:100svh;background:#f5f9ff;color:#102c75;padding:0 max(4%,(100% - 1320px)/2) 36px;font:500 16px/1.55 "Avenir Next","PingFang SC",sans-serif}
      .poko header{padding:16px 0;border-bottom:2px solid #173da8}.poko strong,.poko em{font:900 italic 37px/1 Georgia,serif;letter-spacing:-.075em}.poko small{font-size:13px;color:#405785;font-weight:500}
      .poko button{display:flex;align-items:center;gap:7px;font-size:14px;min-height:44px;cursor:pointer}.poko button:hover,.poko select:hover{color:#0064cd;text-decoration:underline}.poko button:disabled{opacity:.6;cursor:wait}
      .poko :focus-visible{outline:3px solid #c03255;outline-offset:4px}.poko .poko-desk{display:grid;grid-template-columns:1fr minmax(300px,27%);gap:5%;padding-top:32px}.poko section{min-width:0;container-type:inline-size}
      .poko h1{display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:26px;font-weight:800;margin-bottom:18px}
      .poko article{isolation:isolate;position:relative;display:flex;align-items:center;min-height:54cqw;border-radius:4px 72px 4px 4px;overflow:hidden;transition:background-color .3s;color:#1035a4}
      .poko article div{padding:6% 0 6% 6%;width:55%;overflow-wrap:anywhere}.poko .poko-tin{position:absolute;width:47%;right:1%;filter:drop-shadow(12px 22px 9px #49261638);z-index:-1}
      .poko em{font-size:15cqw;display:block;transform:rotate(-7deg);transform-origin:left bottom}.poko h2{font-size:8.8cqw;font-weight:1000;line-height:1.15;letter-spacing:-.05em;text-wrap:balance}.poko article p{font-size:clamp(13px,2.1cqw,20px);max-width:19em;margin:1em 0}.poko article b{font-size:clamp(14px,2.6cqw,26px)}
      .poko .poko-choices,.poko .poko-data{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:20px 0}.poko .poko-choices button{flex:1;justify-content:center;font-size:16px;border-bottom:3px solid transparent;padding-bottom:12px}.poko .poko-choices [aria-pressed=true]{border-color:currentColor;font-weight:bold}.poko .poko-choices span{display:grid;place-items:center;border-radius:50%;width:34px;height:34px}
      .poko .poko-data{padding:4px 0;font-size:14px}.poko .poko-data b{display:block;font-size:clamp(21px,4cqw,38px);line-height:1.3;letter-spacing:-.04em}.poko h3,.poko aside>label:first-child{font-size:19px;font-weight:700}.poko h3 small{display:block}
      .poko aside{padding-top:6px}.poko textarea{width:100%;display:block;resize:vertical;margin:20px 0 6px;border:1px solid #afbfdb;border-radius:12px;font-size:16px;line-height:1.7;font-weight:400;padding:16px;background:white}
      .poko .poko-field{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #cfdaec;min-height:58px}.poko select{cursor:pointer;text-align:right;padding:10px 4px;font-weight:650}.poko .poko-mix{margin:26px 0 14px;width:100%;background:#173da8;color:white;justify-content:center;min-height:54px;border-radius:40px;font-size:17px;font-weight:bold}.poko .poko-mix:hover{background:#0a286d;color:white}
      .poko aside p{min-height:42px;padding-top:8px;font-size:14px}.poko [role=alert],.poko [data-failed=true]{color:#ab153c}.poko aside h3{margin:14px 0}.poko li{font-size:14px;padding:5px 0;color:#405785}
      @media(max-width:900px){.poko .poko-desk{grid-template-columns:1fr;gap:28px}.poko header>div:nth-child(2){gap:2px 20px}.poko header small{width:100%}.poko .poko-choices button{flex-wrap:wrap;gap:4px;font-size:13px}.poko .poko-choices span{width:25px;height:25px}.poko .poko-choices svg{display:none}.poko .poko-data{flex-wrap:wrap}.poko h3{width:100%}.poko h3 small{display:inline}.poko article{border-radius:4px 36px 4px 4px}.poko article div{padding-block:9%}}
      @media(prefers-reduced-motion:reduce){.poko article{transition:none}}
    `}</style>
  </main>
}
