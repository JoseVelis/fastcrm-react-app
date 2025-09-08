import { useMemo, useState } from 'react'
import Card from '../components/Card.jsx'
import { listCompanies } from '../services/companies'
import { createContact, listContactsByCompany } from '../services/contacts'

export default function ContactsPage() {
  const [companies] = useState(() => listCompanies())
  const [companyId, setCompanyId] = useState(companies[0]?.id || '')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')

  const contacts = useMemo(() => companyId ? listContactsByCompany(companyId) : [], [companyId])

  function handleSubmit(e) {
    e.preventDefault()
    if (!companyId || !name.trim()) return
    createContact({ companyId, name, email, phone })
    setName('')
    setEmail('')
    setPhone('')
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Contactos</h2>
      <Card title="Nuevo contacto">
        <form onSubmit={handleSubmit} className="grid gap-3 md:grid-cols-4">
          <div className="grid gap-1 md:col-span-2">
            <label className="text-sm text-slate-600">Empresa</label>
            <select className="rounded-md border px-3 py-2" value={companyId} onChange={e=>setCompanyId(e.target.value)}>
              <option value="">Selecciona empresa</option>
              {companies.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="grid gap-1">
            <label className="text-sm text-slate-600">Nombre</label>
            <input className="rounded-md border px-3 py-2" value={name} onChange={e=>setName(e.target.value)} />
          </div>
          <div className="grid gap-1">
            <label className="text-sm text-slate-600">Email</label>
            <input className="rounded-md border px-3 py-2" value={email} onChange={e=>setEmail(e.target.value)} />
          </div>
          <div className="grid gap-1">
            <label className="text-sm text-slate-600">Teléfono</label>
            <input className="rounded-md border px-3 py-2" value={phone} onChange={e=>setPhone(e.target.value)} />
          </div>
          <div className="md:col-span-4">
            <button className="rounded-md bg-blue-600 px-4 py-2 text-white">Crear</button>
          </div>
        </form>
      </Card>

      <Card title="Listado por empresa">
        {companyId ? (
          contacts.length === 0 ? <p className="text-sm text-slate-600">Sin contactos.</p> : (
            <ul className="divide-y">
              {contacts.map(c => (
                <li key={c.id} className="py-2 text-sm">
                  <span className="font-medium">{c.name}</span>
                  {c.email ? ` · ${c.email}` : ''}
                  {c.phone ? ` · ${c.phone}` : ''}
                </li>
              ))}
            </ul>
          )
        ) : <p className="text-sm text-slate-600">Selecciona una empresa para ver contactos.</p>}
      </Card>
    </div>
  )
}


