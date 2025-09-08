import { storage, id } from './storage'

export function listLogs() {
  return storage.read(storage.KEYS.logs, [])
}

export function createLog(data) {
  const items = listLogs()
  const item = {
    id: id(),
    contactId: data.contactId,
    templateId: data.templateId || null,
    notes: data.notes || '',
    date: data.date || new Date().toISOString(),
  }
  storage.write(storage.KEYS.logs, [item, ...items])
  return item
}


