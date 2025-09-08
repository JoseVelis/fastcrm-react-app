import { storage, id } from './storage'

export function listTemplates() {
  return storage.read(storage.KEYS.templates, [])
}

export function createTemplate(data) {
  const items = listTemplates()
  const item = { id: id(), name: data.name, content: data.content, createdAt: Date.now() }
  storage.write(storage.KEYS.templates, [item, ...items])
  return item
}

export function updateTemplate(templateId, data) {
  const items = listTemplates().map(t => t.id === templateId ? { ...t, ...data } : t)
  storage.write(storage.KEYS.templates, items)
}

export function deleteTemplate(templateId) {
  const items = listTemplates().filter(t => t.id !== templateId)
  storage.write(storage.KEYS.templates, items)
}


