import { useState } from 'react'
import Card from '../components/Card.jsx'
import { createCompany, listCompanies } from '../services/companies'

export default function CompaniesPage() {
  const [items, setItems] = useState(() => listCompanies())
  const [name, setName] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim()) return
    createCompany({ name })
    setItems(listCompanies())
    setName('')
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Empresas</h2>
      <Card title="Nueva empresa">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input className="w-full rounded-md border px-3 py-2" placeholder="Nombre de la empresa" value={name} onChange={e=>setName(e.target.value)} />
          <button className="rounded-md bg-blue-600 px-4 py-2 text-white">Crear</button>
        </form>
      </Card>

      <div className="grid gap-3">
        {items.length === 0 ? <p className="text-sm text-slate-600">No hay empresas.</p> :
          items.map(c => (
            <Card key={c.id} title={c.name}>
              <p className="text-xs text-slate-500">ID: {c.id}</p>
            </Card>
          ))}
      </div>
    </div>
  )
}


