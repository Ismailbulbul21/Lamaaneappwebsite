import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ContactPage } from './pages/ContactPage'
import { DataDeletionPage } from './pages/DataDeletionPage'
import { HomePage } from './pages/HomePage'
import { ChildSafetyPage } from './pages/ChildSafetyPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { TermsPage } from './pages/TermsPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="policy" element={<PrivacyPage />} />
        <Route path="privacy" element={<Navigate to="/policy" replace />} />
        <Route path="terms" element={<TermsPage />} />
        <Route path="child-safety" element={<ChildSafetyPage />} />
        <Route path="data-deletion" element={<DataDeletionPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
