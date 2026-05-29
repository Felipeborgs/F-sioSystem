import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import Dashboard from './pages/Dashboard'
import Patients from './pages/Patients'
import Schedule from './pages/Schedule'
import Finance from './pages/Finance'
import Reports from './pages/Reports'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="pacientes" element={<Patients />} />
          <Route path="agenda" element={<Schedule />} />
          <Route path="financeiro" element={<Finance />} />
          <Route path="relatorios" element={<Reports />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
