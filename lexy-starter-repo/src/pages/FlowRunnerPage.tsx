import React from 'react'
import { FlowScreen } from '../components/FlowEngine'
import { FLOWS } from '../flows'
import { computeMatches } from '../components/UI'

export default function FlowRunnerPage({ flowId }:{ flowId:string|null }){
  const flow = flowId ? FLOWS[flowId] : null
  if (!flow) return (<div className="section"><div className="h2">Flow not found</div></div>)

  function onDone(data:any){
    // Map to matching prefs (simple heuristics)
    if (flow.id==='entity-formation'){
      const formationState = data.mustBeCA==='Yes' ? 'CA' : 'DE'
      computeMatches({ practiceArea:'Business Formation', state:formationState })
      window.location.hash = '/directory'
    } else if (flow.id==='personal-injury'){
      // Try to infer state from location field
      const location:string = data.injuryLocation || data.sf_where || data.mm_provider || ''
      const m = location.match(/\b(AL|AK|AZ|AR|CA|CO|CT|DE|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MI|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY)\b/)
      const st = m? m[1] : 'CA'
      computeMatches({ practiceArea:'Personal Injury', state:st })
      window.location.hash = '/directory'
    } else if (flow.id==='name-trademark'){
      computeMatches({ practiceArea:'IP / Trademark', state:data.state || 'CA' })
      window.location.hash = '/directory'
    } else {
      computeMatches({ practiceArea:'Business Formation', state:'CA' })
      window.location.hash = '/directory'
    }
  }

  return <FlowScreen flow={flow} onDone={onDone} onExit={()=>{ history.back() }} />
}