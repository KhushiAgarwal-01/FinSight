import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { useState } from 'react'
import { MainLayout } from './components/layout/MainLayout'
import { HelpPanel } from './components/layout/HelpPanel'
import { Dashboard } from './pages/Dashboard'
import { Insights } from './pages/Insights'
import { Transactions } from './pages/Transactions'

export default function App() {
  const [helpOpen, setHelpOpen] = useState(false)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout helpOpen={helpOpen} setHelpOpen={setHelpOpen} />}>
          <Route index element={<Dashboard />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="insights" element={<Insights />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
      <HelpPanel open={helpOpen} onClose={() => setHelpOpen(false)} />
    </BrowserRouter>
  )
}
