import { useMemo, useState } from 'react'
import Card from '../components/Card.jsx'
import { createTemplate, deleteTemplate, listTemplates, updateTemplate } from '../services/templates'

export default function TemplatesPage() {
  const [items, setItems] = useState([])
  const [name, setName] = useState('')
  const [content, setContent] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function resetForm() {
    setName('')
    setContent('')
    setEditingId(null)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!name.trim() || !content.trim()) {
      setError('Completa nombre y contenido')
      return
    }
    setLoading(true)
    try {
      if (editingId) {
        await updateTemplate(editingId, { name, content })
      } else {
        await createTemplate({ name, content })
      }
      const next = await listTemplates()
      setItems(next)
      resetForm()
    } finally {
      setLoading(false)
    }
  }

  function handleEdit(t) {
    setEditingId(t.id)
    setName(t.name)
    setContent(t.content)
  }

  async function handleDelete(id) {
    await deleteTemplate(id)
    const next = await listTemplates()
    setItems(next)
    if (editingId === id) resetForm()
  }

  const isEditing = useMemo(() => Boolean(editingId), [editingId])

  async function load() {
    setItems(await listTemplates())
  }

  useMemo(() => { load() }, [])

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Plantillas</h2>
      <Card title={isEditing ? 'Editar plantilla' : 'Nueva plantilla'}>
        <form onSubmit={handleSubmit} className="grid gap-3 md:grid-cols-2">
          <div className="grid gap-1">
            <label className="text-sm text-slate-600">Nombre</label>
            <input className="w-full rounded-md border px-3 py-2" value={name} onChange={e=>setName(e.target.value)} placeholder="Nombre" />
          </div>
          <div className="grid gap-1 md:col-span-2">
            <label className="text-sm text-slate-600">Contenido</label>
            <textarea className="w-full rounded-md border px-3 py-2" rows={4} value={content} onChange={e=>setContent(e.target.value)} placeholder="Hola {{nombre}}..." />
          </div>
          {error ? <p className="text-sm text-red-600 md:col-span-2">{error}</p> : null}
          <div className="md:col-span-2 flex gap-2">
            <button disabled={loading} className="rounded-md bg-blue-600 px-4 py-2 text-white disabled:opacity-60" type="submit">
              {loading ? 'Guardando...' : isEditing ? 'Guardar cambios' : 'Crear'}
            </button>
            {isEditing ? (
              <button type="button" className="rounded-md border px-4 py-2" onClick={resetForm}>Cancelar</button>
            ) : null}
          </div>
        </form>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {items.length === 0 ? (
          <p className="text-sm text-slate-600">No hay plantillas.</p>
        ) : items.map(t => (
          <Card key={t.id} title={t.name} actions={
            <div className="flex gap-2">
              <button className="text-blue-600 text-sm" onClick={()=>handleEdit(t)}>Editar</button>
              <button className="text-red-600 text-sm" onClick={()=>handleDelete(t.id)}>Eliminar</button>
            </div>
          }>
            <p className="whitespace-pre-wrap text-sm text-slate-700">{t.content}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}


