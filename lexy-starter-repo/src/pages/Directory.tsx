import React from 'react'
import { Sidebar, Topbar, DirectoryList } from '../components/UI'

export default function Directory(){
  return (
    <div className="shell">
      <Sidebar />
      <main style={{flex:1, display:'flex', flexDirection:'column'}}>
        <Topbar />
        <DirectoryList />
      </main>
    </div>
  )
}