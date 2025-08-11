import React, { useMemo, useState } from 'react'

export function go(path: string){ window.location.hash = path.startsWith('#')?path:`#${path}` }

export const LAWYERS = [
  { id:'l1', name:'Camille Yona, Esq.', firm:'Yona Law Group', stateBars:['CA'], practiceAreas:['Business Formation','Employment','Litigation'], hourlyRate:425, languages:['English','Farsi'], years:6, responseHours:6, rating:4.9, summary:'Trial-ready litigator for employment & business disputes.' },
  { id:'l2', name:'Nathaniel Sussman, Esq.', firm:'Sussman IP', stateBars:['CA','NY'], practiceAreas:['IP / Trademark','Business Formation'], hourlyRate:575, languages:['English'], years:14, responseHours:12, rating:4.8, summary:'Brand protection & startup counsel.' },
  { id:'l3', name:'Ava Rahimi, Esq.', firm:'Rahimi & Partners', stateBars:['CA','NV'], practiceAreas:['Real Estate','Business Formation'], hourlyRate:495, languages:['English','Farsi'], years:9, responseHours:8, rating:4.7, summary:'CRE deals and entity structuring.' },
  { id:'l4', name:'Sofia Nguyen, Esq.', firm:'Nguyen Injury Law', stateBars:['CA'], practiceAreas:['Personal Injury','Litigation'], hourlyRate:0, languages:['English','Vietnamese'], years:12, responseHours:6, rating:4.8, summary:'PI plaintiff-side; contingency; rapid triage.' },
]

export function score(l:any,p:any){ let s=0
  if (p.practiceArea && l.practiceAreas.includes(p.practiceArea)) s+=40
  if (p.state && l.stateBars.includes(p.state)) s+=25
  if (p.language && l.languages.includes(p.language)) s+=10
  if (typeof p.budget==='number' && l.hourlyRate && l.hourlyRate<=p.budget) s+=10
  s+=Math.max(0,15-Math.min(15,Math.round((l.responseHours||24)/2)))
  s+=Math.min(10,Math.floor((l.years||0)/2)); return s
}

export function computeMatches(p:any){
  let list=[...LAWYERS]
  if (p.state) list=list.filter(x=>x.stateBars.includes(p.state))
  if (p.practiceArea) list=list.filter(x=>x.practiceAreas.includes(p.practiceArea))
  if (p.language) list=list.filter(x=>x.languages.includes(p.language))
  if (p.budget!=null) list=list.filter(x=>(x.hourlyRate||1e9)<=p.budget)
  const ranked=list.map(l=>({l,s:score(l,p)})).sort((a,b)=>b.s-a.s).map(x=>x.l)
  sessionStorage.setItem('lexy.matches', JSON.stringify(ranked))
}

export function getMatches(){ try{ return JSON.parse(sessionStorage.getItem('lexy.matches')||'[]') }catch{ return [] } }

export function Sidebar(){
  return (
    <aside className="sidebar">
      <div className="logo">Lexy</div>
      <nav>
        <button onClick={()=>go('/home')}>Home</button>
        <button onClick={()=>go('/workflows')}>My Workflows</button>
        <button onClick={()=>go('/directory')}>Find a Lawyer</button>
      </nav>
      <div className="foot">© {new Date().getFullYear()} Lexy</div>
    </aside>
  )
}

export function Topbar(){
  return (
    <header className="topbar">
      <div className="h3">Lexy</div>
      <div>
        <button className="btn" onClick={()=>go('/workflows')}>Open Workflows</button>
        <button className="btn primary" style={{marginLeft:8}} onClick={()=>go('/directory')}>Find a Lawyer</button>
      </div>
    </header>
  )
}

export function LawyerCard({ lawyer, onView }:{lawyer:any; onView:(x:any)=>void}){
  return (
    <div className="law" onClick={()=>onView(lawyer)}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline'}}>
        <div style={{fontWeight:700}}>{lawyer.name}</div>
        <div>⭐ {lawyer.rating.toFixed(1)}</div>
      </div>
      <div className="meta">{lawyer.firm} • Bar: {lawyer.stateBars.join(', ')}</div>
      <div className="meta">{lawyer.practiceAreas.join(' · ')}</div>
      <div className="meta">{lawyer.hourlyRate?`$${lawyer.hourlyRate}/hr`:'Contingency'} • ~{lawyer.responseHours}h • {lawyer.years} yrs</div>
      <div style={{textAlign:'right',color:'var(--lexy)',fontSize:13,marginTop:8,fontWeight:700}}>View Profile →</div>
    </div>
  )
}

function saveLead(payload:any){
  const k='lexy.leads.v1'; const arr=JSON.parse(localStorage.getItem(k)||'[]')
  arr.push({...payload, id:crypto.randomUUID(), at:new Date().toISOString()})
  localStorage.setItem(k, JSON.stringify(arr))
}

export function DirectoryList(){
  const [sort,setSort]=useState<'best'|'rate'|'rating'>('best')
  const [active,setActive]=useState<any|null>(null)
  const base = getMatches().length ? getMatches() : LAWYERS
  const sorted = useMemo(()=>{
    const a=[...base]
    if (sort==='rate') a.sort((x,y)=>(x.hourlyRate||1e9)-(y.hourlyRate||1e9))
    if (sort==='rating') a.sort((x,y)=>y.rating-x.rating)
    return a
  },[sort, base])
  return (
    <>
      <section className="section">
        <div className="directory">
          <div className="list">
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12,borderBottom:'1px solid var(--line)',paddingBottom:10}}>
              <div style={{fontWeight:800}}>Matches</div>
              <select className="select" value={sort} onChange={e=>setSort(e.target.value as any)}>
                <option value="best">Sort: Best Match</option>
                <option value="rate">Sort: Lowest Rate</option>
                <option value="rating">Sort: Highest Rating</option>
              </select>
            </div>
            <div className="grid2">
              {sorted.map(l=><LawyerCard key={l.id} lawyer={l} onView={setActive} />)}
            </div>
          </div>
          <div className="map">
            <div className="box">Map placeholder</div>
            <div className="meta" style={{fontSize:12,marginTop:8,textAlign:'center'}}>Hook up Google Maps/Mapbox later.</div>
          </div>
        </div>
      </section>
      {active && (
        <section className="section" style={{maxWidth:900}}>
          <div className="card">
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
              <div>
                <div className="h3">{active.name}</div>
                <div className="meta">{active.firm} • {active.practiceAreas.join(' · ')} • {active.hourlyRate?`$${active.hourlyRate}/hr`:'Contingency'}</div>
              </div>
              <button className="btn" onClick={()=>setActive(null)}>Close</button>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16,marginTop:16}}>
              <div>
                <div className="meta">Bar: {active.stateBars.join(', ')}</div>
                <div className="meta">Languages: {active.languages.join(', ')}</div>
                <div className="meta">Experience: {active.years} yrs</div>
                <div className="meta">First response: ~{active.responseHours} hours</div>
                <p style={{marginTop:8}}>{active.summary}</p>
              </div>
              <div>
                <div style={{fontWeight:700,marginBottom:6}}>Request a consultation</div>
                <input className="input" placeholder="Your name" id="lead_name"/>
                <input className="input" placeholder="Email" style={{marginTop:8}} id="lead_email"/>
                <input className="input" placeholder="Phone (optional)" style={{marginTop:8}} id="lead_phone"/>
                <textarea className="input" rows={4} placeholder="Briefly describe your matter" style={{marginTop:8}} id="lead_msg"></textarea>
                <button className="btn primary" style={{marginTop:10}} onClick={()=>{
                  const name=(document.getElementById('lead_name') as HTMLInputElement).value
                  const email=(document.getElementById('lead_email') as HTMLInputElement).value
                  const phone=(document.getElementById('lead_phone') as HTMLInputElement).value
                  const msg=(document.getElementById('lead_msg') as HTMLTextAreaElement).value
                  if(!name || !email){ alert('Please enter name and email.'); return }
                  saveLead({lawyerId:active.id, lawyerName:active.name, name, email, phone, message:msg})
                  setActive(null); alert('Sent!')
                }}>Send</button>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  )
}