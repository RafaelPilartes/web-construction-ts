import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { LocaleProvider } from './components/LocaleProvider'
import { SiteLayout } from './components/layout/SiteLayout'
import { AboutPage } from './pages/AboutPage'
import { CapturePage } from './pages/CapturePage'
import { CareersPage } from './pages/CareersPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PartnersPage } from './pages/PartnersPage'
import { ProjectPage } from './pages/ProjectPage'
import { ProjectsPage } from './pages/ProjectsPage'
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
            <Route path="obras" element={<ProjectsPage />} />
            <Route path="obras/:slug" element={<ProjectPage />} />
            <Route path="sobre" element={<AboutPage />} />
            <Route path="parceiros" element={<PartnersPage />} />
            <Route path="carreiras" element={<CareersPage />} />
            <Route path="contactos" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LocaleProvider>
  )
}
