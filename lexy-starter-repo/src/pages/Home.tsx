import React from 'react'
import { Sidebar, Topbar, DirectoryList, go } from '../components/UI'

export default function Home(){
  return (
    <div className="shell">
      <Sidebar />
      <main style={{flex:1, display:'flex', flexDirection:'column'}}>
        <Topbar />
        <section className="section hero">
          <h1 className="h1">I am looking for…</h1>
          <p className="muted">Start a business, handle an injury claim, or find the right attorney.</p>
          <div className="grid2" style={{marginTop:16}}>
            <button className="card btn" onClick={()=>go('/workflows')}>
              <div className="h3">Start a Business</div>
              <div className="muted">LLC / C‑Corp / Subsidiary, roles, EIN, docs.</div>
            </button>
            <button className="card btn" onClick={()=>go('/workflows')}>
              <div className="h3">Personal Injury</div>
              <div className="muted">Incident intake → summary → matched counsel.</div>
            </button>
          </div>
        </section>
        <DirectoryList />
      </main>
    </div>
  )
}