import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import { Layout } from './components/LayoutArea/Layout/Layout'
import { AdminLogin } from './components/AdminArea/AdminLogin/AdminLogin'
import { AdminPage } from './components/AdminArea/AdminPage/AdminPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/panel" element={<AdminPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
