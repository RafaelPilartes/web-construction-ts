import { useState } from 'react'
import { LocaleProvider } from './components/LocaleProvider'
import { CapturePage } from './pages/CapturePage'
import { HomePage } from './pages/HomePage'
import { readCaptureMode } from './services/captureModeService'

export default function App() {
  const [captureMode] = useState(readCaptureMode)

  if (captureMode) return <CapturePage mode={captureMode} />

  return (
    <LocaleProvider>
      <HomePage />
    </LocaleProvider>
  )
}
