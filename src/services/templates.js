import { storage, id } from './storage'
import { api, apiEnabled } from './api'

export function listTemplates() {
  if (apiEnabled) return api.get('/templates')
  return storage.read(storage.KEYS.templates, [])
}

export function createTemplate(data) {
  if (apiEnabled) return api.post('/templates', data)
  const items = listTemplates()
  const item = { id: id(), name: data.name, content: data.content, createdAt: Date.now() }
  storage.write(storage.KEYS.templates, [item, ...items])
  return item
}

export function updateTemplate(templateId, data) {
  if (apiEnabled) return api.put(`/templates/${templateId}`, data)
  const items = listTemplates().map(t => t.id === templateId ? { ...t, ...data } : t)
  storage.write(storage.KEYS.templates, items)
}

export function deleteTemplate(templateId) {
  if (apiEnabled) return api.del(`/templates/${templateId}`)
  const items = listTemplates().filter(t => t.id !== templateId)
  storage.write(storage.KEYS.templates, items)
}


