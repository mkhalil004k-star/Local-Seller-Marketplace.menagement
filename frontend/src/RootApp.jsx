import { useEffect } from 'react'
import App from './App.jsx'

function RootApp() {
  useEffect(() => {
    const loader = document.getElementById('app-loader')
    if (!loader) return undefined

    loader.classList.add('app-loader-hidden')
    const timeout = window.setTimeout(() => loader.remove(), 250)
    return () => window.clearTimeout(timeout)
  }, [])

  return <App />
}

export default RootApp
