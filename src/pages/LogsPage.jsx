import { useMemo, useState } from 'react'
import Card from '../components/Card.jsx'
import { listContacts } from '../services/contacts'
import { listTemplates } from '../services/templates'
import { createLog, listLogs } from '../services/logs'

export default function LogsPage() {
  const [contacts] = useState(() => listContacts())
  const [templates] = useState(() => listTemplates())
  const [contactId, setContactId] = useState('')
  const [templateId, setTemplateId] = useState('')
  const [notes, setNotes] = useState('')
  const [logs, setLogs] = useState(() => listLogs())

  function handleSubmit(e) {
    e.preventDefault()
    if (!contactId) return
    createLog({ contactId, templateId: templateId || null, notes })
    setLogs(listLogs())
    setNotes('')
  }

  const contactsById = useMemo(() => Object.fromEntries(contacts.map(c => [c.id, c])), [contacts])
  const templatesById = useMemo(() => Object.fromEntries(templates.map(t => [t.id, t])), [templates])

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Historial</h2>
      <Card title="Registrar interacción">
        <form onSubmit={handleSubmit} className="grid gap-3 md:grid-cols-4">
          <div className="grid gap-1 md:col-span-2">
            <label className="text-sm text-slate-600">Contacto</label>
            <select className="rounded-md border px-3 py-2" value={contactId} onChange={e=>setContactId(e.target.value)}>
              <option value="">Selecciona contacto</option>
              {contacts.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="grid gap-1 md:col-span-2">
            <label className="text-sm text-slate-600">Plantilla (opcional)</label>
            <select className="rounded-md border px-3 py-2" value={templateId} onChange={e=>setTemplateId(e.target.value)}>
              <option value="">-</option>
              {templates.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <div className="grid gap-1 md:col-span-4">
            <label className="text-sm text-slate-600">Notas</label>
            <textarea className="w-full rounded-md border px-3 py-2" rows={3} value={notes} onChange={e=>setNotes(e.target.value)} />
          </div>
          <div className="md:col-span-4">
            <button className="rounded-md bg-blue-600 px-4 py-2 text-white">Registrar</button>
          </div>
        </form>
      </Card>

      <Card title="Interacciones registradas">
        {logs.length === 0 ? <p className="text-sm text-slate-600">No hay registros.</p> : (
          <ul className="divide-y">
            {logs.map(l => (
              <li key={l.id} className="py-2 text-sm">
                <span className="font-medium">{contactsById[l.contactId]?.name || 'Contacto'}</span>
                {l.templateId ? ` · Plantilla: ${templatesById[l.templateId]?.name || 'N/A'}` : ''}
                {l.notes ? ` · ${l.notes}` : ''}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}


