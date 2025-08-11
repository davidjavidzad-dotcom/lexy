import React, { useEffect, useMemo, useState } from 'react'
import Home from './pages/Home'
import Workflows from './pages/Workflows'
import Directory from './pages/Directory'
import FlowRunnerPage from './pages/FlowRunnerPage'

const routes: Record<string, React.FC<any>> = {
  '/home': Home,
  '/workflows': Workflows,
  '/directory': Directory
}

function useHash() {
  const parse = () => location.hash.replace(/^#/, '') || '/home'
  const [path, setPath] = useState(parse())
  useEffect(() => {
    const h = () => setPath(parse())
    window.addEventListener('hashchange', h)
    return () => window.removeEventListener('hashchange', h)
  }, [])
  return path
}

export default function App(){
  const path = useHash()
  const flowMatch = path.startsWith('/flow/') ? path.slice(6) : null
  const Page = flowMatch ? FlowRunnerPage : (routes[path] || Home)
  return <Page flowId={flowMatch} />
}