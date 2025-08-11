import React from 'react'
import { Sidebar, Topbar, go } from '../components/UI'

export default function Workflows(){
  return (
    <div className="shell">
      <Sidebar />
      <main style={{flex:1, display:'flex', flexDirection:'column'}}>
        <Topbar />
        <section className="section">
          <div style={{marginBottom:8}}>
            <div className="h2">Workflows</div>
            <div className="muted" style={{marginTop:6}}>These flows are the intake. Complete one and we’ll run matching automatically.</div>
          </div>
          <div className="grid2" style={{marginTop:16}}>
            <div className="card">
              <div className="h3">Entity Formation</div>
              <div className="muted">Delaware by default (or California if required). Founders, roles, EIN, doc preview.</div>
              <button className="btn" style={{marginTop:10}} onClick={()=>go('/flow/entity-formation')}>Start</button>
            </div>
            <div className="card">
              <div className="h3">Personal Injury Intake</div>
              <div className="muted">Car accident, slip & fall, med mal. Incident → treatment → liability → goals.</div>
              <button className="btn" style={{marginTop:10}} onClick={()=>go('/flow/personal-injury')}>Start</button>
            </div>
            <div className="card">
              <div className="h3">Name & Trademark</div>
              <div className="muted">DBA, entity name, trademark & domain availability in one place.</div>
              <button className="btn" style={{marginTop:10}} onClick={()=>go('/flow/name-trademark')}>Start</button>
            </div>
            <div className="card">
              <div className="h3">Governance Docs</div>
              <div className="muted">Operating agreements & bylaws with Goodread preview and signature.</div>
              <button className="btn" style={{marginTop:10}} onClick={()=>go('/flow/governance-docs')}>Start</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}