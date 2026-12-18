import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { LocaleProvider } from './components/LocaleProvider'
import { SiteLayout } from './components/layout/SiteLayout'
import { CapturePage } from './pages/CapturePage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ServicePage } from './pages/ServicePage'
import { ServicesPage } from './pages/ServicesPage'
import { readCaptureMode } from './services/captureModeService'

export default function App() {
  const [captureMode] = useState(readCaptureMode)

  if (captureMode) return <CapturePage mode={captureMode} />

  return (
    <LocaleProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<HomePage />} />
            <Route path="servicos" element={<ServicesPage />} />
            <Route path="servicos/:slug" element={<ServicePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LocaleProvider>
  )
}
