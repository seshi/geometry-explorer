import { useEffect, useState } from 'react'
import { Download, Share, X } from 'lucide-react'

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

export default function InstallAppButton() {
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(null)
  const [showHelp, setShowHelp] = useState(false)
  const [installed, setInstalled] = useState(false)
  const [isAppleMobile, setIsAppleMobile] = useState(false)

  useEffect(() => {
    const standalone = window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true
    setInstalled(standalone)
    setIsAppleMobile(/iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))

    const onPrompt = (event: Event) => {
      event.preventDefault()
      setPromptEvent(event as InstallPromptEvent)
    }
    const onInstalled = () => { setInstalled(true); setPromptEvent(null); setShowHelp(false) }
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  const install = async () => {
    if (!promptEvent) { setShowHelp(value => !value); return }
    await promptEvent.prompt()
    const choice = await promptEvent.userChoice
    if (choice.outcome === 'accepted') setInstalled(true)
    setPromptEvent(null)
  }

  if (installed) return <span className="pwa-installed" title="Geometry Explorer is installed">App installed ✓</span>

  return <div className="pwa-install-wrap">
    <button className="pwa-install-button" type="button" onClick={install} aria-expanded={showHelp}>
      <Download size={16}/><span>Install app</span>
    </button>
    {showHelp && <div className="pwa-install-help" role="dialog" aria-label="Install Geometry Explorer">
      <button className="pwa-help-close" type="button" onClick={() => setShowHelp(false)} aria-label="Close install instructions"><X size={16}/></button>
      <strong>Install Geometry Explorer</strong>
      {isAppleMobile ? <>
        <p>In Safari, tap the <Share size={14} className="inline-share-icon"/> Share button, choose <b>Add to Home Screen</b>, then tap <b>Add</b>.</p>
      </> : <>
        <p>Open this page in Chrome or Edge. Use the install icon in the address bar, or choose <b>Install Geometry Explorer</b> from the browser menu.</p>
      </>}
      <small>Open the app once while online so its lessons and 3D studio can be saved for offline use.</small>
    </div>}
  </div>
}
