import React, { useMemo, useState } from 'react'

export type NodeKind = 'text'|'number'|'date'|'select'|'yesno'|'summary'|'goodread'
export type FlowNode = {
  kind: NodeKind;
  field?: string;
  label: string;
  options?: string[];
  next?: string | Record<string,string> | ((data:any)=>string);
  note?: string;
}
export type FlowDef = { id:string; title:string; intro?:string; start:string; nodes: Record<string,FlowNode> }

export function go(path: string){ window.location.hash = path.startsWith('#')?path:`#${path}` }

function FieldBlock({ node, value, setValue }:{ node:FlowNode; value:any; setValue:(v:any)=>void }){
  switch(node.kind){
    case 'text': return <input className="input" placeholder="Type…" value={value||''} onChange={e=>setValue((e.target as HTMLInputElement).value)} />
    case 'number': return <input className="input" type="number" value={value||''} onChange={e=>setValue((e.target as HTMLInputElement).value)} />
    case 'date': return <input className="input" type="date" value={value||''} onChange={e=>setValue((e.target as HTMLInputElement).value)} />
    case 'select': return <div className="pills">{(node.options||[]).map(o=>(<button key={o} className={`pill ${value===o?'active':''}`} onClick={()=>setValue(o)}>{o}</button>))}</div>
    case 'yesno': return <div className="pills">{['Yes','No'].map(o=>(<button key={o} className={`pill ${value===o?'active':''}`} onClick={()=>setValue(o)}>{o}</button>))}</div>
    case 'summary': return <div className="summary">{node.note && <div className="flow-help">{node.note}</div>}</div>
    case 'goodread': return <div className="goodread"><div className="doc">Document preview placeholder (Goodread)</div></div>
    default: return null
  }
}

export function FlowScreen({ flow, onDone, onExit }:{ flow:FlowDef; onDone:(d:any)=>void; onExit:()=>void }){
  const [nodeId,setNodeId]=useState(flow.start)
  const [data,setData]=useState<any>({__started:false})
  const node = flow.nodes[nodeId]
  const steps = useMemo(()=>Object.values(flow.nodes).map(n=>n.label||'Step'),[flow])
  const value = node?.field ? data[node.field] : undefined
  const setValue = (v:any)=> node?.field && setData((d:any)=>({...d,[node.field!]:v}))

  function next(){
    let nx:any = node.next
    if (typeof nx==='function') nx = nx(data)
    if (nx && typeof nx==='object'){
      const v = node.field ? data[node.field] : undefined
      nx = (nx as any)[v] ?? Object.values(nx)[0]
    }
    if (!nx){ onDone(data); return }
    setNodeId(nx)
    window.scrollTo({ top:0, behavior:'smooth' })
  }
  function back(){
    const ids = Object.keys(flow.nodes)
    const prev = ids.find(id=>{
      const n:any = flow.nodes[id]; let nx = n.next
      if (typeof nx==='function') nx = nx(data)
      if (!nx) return false
      if (typeof nx==='string') return nx===nodeId
      if (typeof nx==='object') return Object.values(nx).includes(nodeId)
      return false
    })
    if (prev) setNodeId(prev); else onExit()
    window.scrollTo({ top:0, behavior:'smooth' })
  }

  return (
    <div className="flow">
      <aside className="flow-rail">
        <div style={{color:'var(--lexy)',fontWeight:800}}>Lexy</div>
        <div style={{marginTop:6,fontWeight:800}}>{flow.title}</div>
        <div className="flow-steps">
          {steps.slice(0,12).map((label,i)=>(
            <div key={i} className={`flow-step ${label===node?.label?'active':''}`}>
              <span className="dot" /><span style={{whiteSpace:'nowrap',textOverflow:'ellipsis',overflow:'hidden'}}>{label}</span>
            </div>
          ))}
        </div>
      </aside>

      <div className="flow-main">
        <div className="flow-head">
          <div style={{fontWeight:700}}>{node?.label || flow.title}</div>
          <div><button className="btn" onClick={onExit}>Exit</button></div>
        </div>

        <div className="flow-body">
          {flow.intro && !data.__started && (
            <div className="flow-card">
              <h1 className="flow-title">{flow.title}</h1>
              <p className="flow-help">{flow.intro}</p>
              <button className="btn primary" onClick={()=>setData((d:any)=>({...d,__started:true}))}>Start</button>
            </div>
          )}

          {(data.__started || !flow.intro) && node && (
            <div className="flow-card">
              <div className="flow-help" style={{marginTop:-6}}>{flow.title}</div>
              <h2 className="flow-title">{node.label}</h2>
              <div className="flow-field">
                <FieldBlock node={node} value={value} setValue={setValue} />
              </div>
            </div>
          )}
        </div>

        {(data.__started || !flow.intro) && (
          <div className="flow-actions">
            <button className="btn" onClick={back}>Back</button>
            <button className="btn primary" onClick={next}>Continue</button>
          </div>
        )}
      </div>
    </div>
  )
}