import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Capacitor } from '@capacitor/core'
import './index.css'
import App from './App.tsx'
import { warmApi } from './api/client'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Wake cloud API immediately so login/search don't sit on a cold start.
void warmApi()

// Native Android/iOS shell: status bar style + no PWA service worker.
async function bootNative() {
  if (!Capacitor.isNativePlatform()) return
  try {
    const { StatusBar, Style } = await import('@capacitor/status-bar')
    await StatusBar.setOverlaysWebView({ overlay: false })
    await StatusBar.setBackgroundColor({ color: '#0a0618' })
    await StatusBar.setStyle({ style: Style.Dark })
  } catch {
    /* plugin optional until sync */
  }
}
void bootNative()

// PWA: website only — Capacitor APK must not register a SW (breaks API).
if ('serviceWorker' in navigator && !Capacitor.isNativePlatform()) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      /* Installability is a bonus; the website must work without it. */
    })
  })
}
