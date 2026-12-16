"use client"

import { ArrowDown, ArrowDownUp, ArrowUp, ChartNoAxesCombined, Check, Download, LoaderCircle, Save } from "lucide-react"
import { useState } from "react"
import { fields, labels, letters, useCampaign, type Campaign } from "./core"

const pulse: Campaign = {
  product: "Pace Mini 运动手表",
  brief: "Pace Mini 跑表首发，主推 26 克轻巧表身与双频定位。为城市夜跑人群制作预售素材，首发价 699 元。",
  audiences: ["城市跑者", "越野跑者", "入门跑友"],
  concepts: {
    A: ["轻装开跑", "轻至 26 克", "Pace Mini，把负担留在起点。", "立即预订 ¥699"],
    B: ["精准定位", "穿过城市峡谷", "双频定位，记录高楼之间的每一次转弯。", "查看跑步轨迹"],
    C: ["夜跑计划", "今晚跑五公里", "跟着腕上计划，完成你的第一个 5K。", "加入夜跑计划"],
  },
}

export default function UxProReference() {
  const run = useCampaign("ux-pro-reference", pulse)
  const [sort, setSort] = useState({ column: 0, descending: true })
  const rows = letters.map(letter => ({letter, data: run.forecast(letter)})).sort((left,right) => {
    const difference = parseFloat(right.data[sort.column]) - parseFloat(left.data[sort.column])
    return sort.descending ? difference : -difference
  })
  return <main className="pace">
    <header className="flex items-center flex-wrap gap-3 justify-between">
      <div className="flex items-center gap-3"><ChartNoAxesCombined aria-hidden="true"/><strong>Muse</strong> AI Campaign Studio</div>
      <span>GPT-6.3 Astra / ui-ux-pro-max</span>
    </header>
    <div className="pace-title flex items-center flex-wrap justify-between gap-3">
      <h1>Pace Mini 预售投放</h1><div className="flex gap-2"><button onClick={run.save} disabled={run.busy}><Save/>保存 Save</button><button onClick={run.download} disabled={run.busy}><Download/>导出 Export</button></div>
    </div>
    <section className="pace-setup">
      <div><label htmlFor="pace-brief">活动 Brief</label><textarea id="pace-brief" rows={3} {...run.briefProps}/>
        {run.invalid && <p role="alert" id="brief-error">{run.error}</p>}
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-2">{fields.map(field => <label key={field}>{field}<select disabled={run.busy} value={run.settings[field]} onChange={event => run.change(field,event.target.value)}>{run.options[field].map(option => <option key={option}>{option}</option>)}</select></label>)}</div>
      <div><button className="pace-run" aria-disabled={run.busy} onClick={run.generate}>{run.busy && <LoaderCircle className="motion-safe:animate-spin"/>}{run.generateText}</button>
        <label className="flex items-center gap-2 min-h-11 cursor-pointer"><input {...run.failureToggle}/>模拟下次生成失败</label>
        <p role="status" data-failed={run.failed}>{run.feedback}</p>
      </div>
    </section>
    <div className="pace-analysis">
      <section>
        <div className="flex items-center flex-wrap gap-2 justify-between"><h2>创意方向对比</h2><span>模拟数据 · {run.settings.渠道}</span></div>
        <table><caption>点击列名排序，选择方向查看素材</caption>
          <thead><tr><th scope="col">方向</th>{labels.map((label,column) => {
            const sorted = sort.column === column
            const Icon = !sorted ? ArrowDownUp : sort.descending ? ArrowDown : ArrowUp
            return <th key={label} scope="col" aria-sort={sorted ? sort.descending ? "descending" : "ascending" : "none"}>
              <button onClick={() => setSort({column,descending:!sorted || !sort.descending})}>{label}<Icon/></button>
            </th>
          })}</tr></thead>
          <tbody>{rows.map(({letter,data}) => <tr key={letter} data-chosen={run.direction === letter}>
            <th scope="row"><button onClick={() => run.select(letter)} aria-pressed={run.direction === letter}>{letter} {pulse.concepts[letter][0]}{run.direction === letter && <Check/>}</button></th>
            {data.map((value,column) => <td key={column}>{value}<i aria-hidden="true"><b style={{transform:`scaleX(${parseFloat(value)/[170,7,4][column]})`}}/></i></td>)}
          </tr>)}</tbody>
        </table>
        <p className="pace-summary" aria-live="polite">当前方向 {run.direction}：触达 {run.metrics[0]}，点击率 {run.metrics[1]}，转化率 {run.metrics[2]}。</p>
      </section>
      <section>
        <div className="flex items-center justify-between"><h2>素材预览</h2><span>{run.name} / V{run.version}</span></div>
        <article style={{backgroundColor:["#17398d","#104a56","#352b75"][run.index],filter:run.filter}}>
          <strong>Pace Mini</strong><h3>{run.title}</h3><p>{run.caption}</p><b>{run.action}</b>
          <div className="pace-strap" aria-hidden="true"><div><span>5.00</span>km</div></div>
        </article>
      </section>
    </div>
    <section className="flex flex-wrap items-center gap-x-8 gap-y-3"><h2>最近活动</h2>{run.events.map((event,position) => <span key={position}>{event}</span>)}</section>
    <style>{`
      .pace{--brand:#1e40af;--ink:#1e3a8a;--sub:#475569;--outline:#dbeafe;--pale:#e9eef6;--action:#d97706;--danger:#b91c1c;--inset:max(4%,(100% - 1320px)/2);min-height:100svh;background:#f8fafc;color:var(--ink);padding-bottom:32px;font:400 16px/1.5 "Fira Sans","PingFang SC",sans-serif;accent-color:var(--brand)}
      .pace header{background:var(--brand);color:#fff;padding:16px var(--inset);font-size:14px}.pace strong,.pace h1,.pace h2,.pace td{font-family:"Fira Code",ui-monospace,"PingFang SC",monospace;font-weight:650}.pace strong{font-size:22px}.pace h1{font-size:24px}.pace h2{font-size:18px}.pace .pace-title{margin:24px var(--inset) 16px}
      .pace button{display:flex;align-items:center;justify-content:center;gap:8px;padding:8px 16px;background:white;border:1px solid #8295b2;min-height:44px;border-radius:8px;cursor:pointer;font-size:14px;font-weight:600;transition:background-color .18s}.pace button svg{width:16px;height:16px}.pace button:hover,.pace select:hover{background:var(--pale)}.pace :disabled,.pace [aria-disabled=true]{opacity:.65;cursor:wait}.pace :focus-visible{outline:3px solid var(--brand);outline-offset:2px}
      .pace section{padding:20px;background:white;border:1px solid var(--outline);border-radius:12px;min-width:0}.pace>section{margin-inline:var(--inset)}.pace section span,.pace caption{color:var(--sub);font-size:14px}.pace .pace-setup{display:grid;grid-template-columns:1.5fr 1.2fr .65fr;gap:24px;font-size:14px}.pace label{font-weight:550}.pace textarea,.pace select{display:block;margin-top:4px;border:1px solid #8295b2;padding:8px;border-radius:6px;width:100%;min-height:44px;color:#1a2b46;font-size:16px;font-weight:400}.pace select{cursor:pointer}.pace textarea{min-height:121px;resize:vertical;line-height:1.6}.pace .pace-run{width:100%;background:var(--action);color:black;border-color:transparent;margin-top:25px}.pace .pace-run:hover{background:#ef9426}.pace [data-failed=true],.pace [role=alert]{color:var(--danger)}
      .pace .pace-analysis{display:grid;grid-template-columns:1.17fr 1fr;gap:16px;margin:16px var(--inset)}.pace table{width:100%;table-layout:fixed;text-align:right;font-variant-numeric:tabular-nums}.pace caption{text-align:left;margin:4px 0 12px}.pace th:first-child{width:28%;text-align:left}.pace th{font-size:14px}.pace tr{border-bottom:1px solid var(--outline)}.pace th button{width:100%;padding:6px 8px;border:none;gap:4px;justify-content:flex-end;background:transparent}.pace th:first-child button{justify-content:flex-start}.pace tbody tr:hover{background:#f5f8ff}.pace tr[data-chosen=true]{background:#edf4ff}.pace th button[aria-pressed=true]{background:var(--brand);color:white}.pace td{padding:12px 8px}.pace td i{display:block;height:5px;background:var(--pale);margin-top:6px}.pace td b{display:block;height:100%;background:#3b82f6;transform-origin:left;transition:transform .22s}.pace [data-chosen=true] td b{background:var(--brand)}.pace .pace-summary{margin-top:18px;font-size:14px}
      .pace article{position:relative;isolation:isolate;overflow:hidden;min-height:302px;border-radius:8px;color:white;padding:32px 41% 32px 6%;margin-top:16px;overflow-wrap:anywhere}.pace h3{font-size:clamp(24px,2.6vw,40px);font-weight:800;line-height:1.25;margin:20px 0 8px}.pace article b{display:inline-block;background:#ffe3a3;color:#1b2f58;padding:6px 12px;margin-top:20px;border-radius:4px;font-size:14px}
      .pace .pace-strap{width:21%;background:linear-gradient(90deg,#222736,#3e4858,#181e2a);position:absolute;height:160%;right:10%;top:-30%;transform:rotate(19deg);display:grid;place-items:center;z-index:-1}.pace .pace-strap>div{width:150%;aspect-ratio:1;border-radius:50%;background:#101622;border:5px solid #aab6c6;box-shadow:0 8px 18px #0005,inset 0 0 0 4px #242d3d;display:flex;flex-direction:column;align-items:center;justify-content:center;outline:3px dashed #f9ae4b;outline-offset:-15px;font-size:12px}.pace .pace-strap span{font-weight:750;color:white;font-size:clamp(17px,2vw,32px);line-height:1.1}
      @media(max-width:1050px){.pace .pace-analysis{grid-template-columns:1fr}.pace .pace-setup{grid-template-columns:1fr 1fr}.pace .pace-run{margin-top:0}.pace .pace-strap{width:120px}.pace .pace-strap span{font-size:30px}}
      @media(max-width:700px){.pace .pace-setup{grid-template-columns:minmax(0,1fr);gap:16px}.pace section{padding:16px}.pace th button{font-size:12px;flex-direction:column;padding:4px 0;gap:2px}.pace th:first-child{width:25%}.pace th:first-child button{flex-direction:row;flex-wrap:wrap;justify-content:center}.pace td{font-size:13px;padding:12px 4px}.pace .pace-strap{width:21%}.pace .pace-strap span{font-size:16px}.pace .pace-strap>div{outline-offset:-10px}.pace article{font-size:14px;min-height:0}}
      @media(prefers-reduced-motion:reduce){.pace button,.pace td b{transition:none}}
    `}</style>
  </main>
}
