import { NavLink, Route, Routes } from 'react-router-dom'
// import './App.css'

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center gap-6">
          <h1 className="font-semibold text-lg">FastCRM</h1>
          <nav className="flex gap-4 text-sm">
            <NavLink to="/templates" className={({isActive}) => isActive ? 'text-blue-600' : 'text-slate-600'}>Plantillas</NavLink>
            <NavLink to="/contacts" className={({isActive}) => isActive ? 'text-blue-600' : 'text-slate-600'}>Contactos</NavLink>
            <NavLink to="/companies" className={({isActive}) => isActive ? 'text-blue-600' : 'text-slate-600'}>Empresas</NavLink>
            <NavLink to="/logs" className={({isActive}) => isActive ? 'text-blue-600' : 'text-slate-600'}>Historial</NavLink>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        {children}
      </main>
    </div>
  )
}

import TemplatesPage from './pages/TemplatesPage.jsx'
import ContactsPage from './pages/ContactsPage.jsx'
import CompaniesPage from './pages/CompaniesPage.jsx'
import LogsPage from './pages/LogsPage.jsx'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<TemplatesPage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/contacts" element={<ContactsPage />} />
        <Route path="/companies" element={<CompaniesPage />} />
        <Route path="/logs" element={<LogsPage />} />
      </Routes>
    </Layout>
  )
}

export default App
