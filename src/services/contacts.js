import { storage, id } from './storage'

export function listContacts() {
  return storage.read(storage.KEYS.contacts, [])
}

export function listContactsByCompany(companyId) {
  return listContacts().filter(c => c.companyId === companyId)
}

export function createContact(data) {
  const items = listContacts()
  const item = {
    id: id(),
    companyId: data.companyId,
    name: data.name,
    email: data.email || '',
    phone: data.phone || '',
    createdAt: Date.now(),
  }
  storage.write(storage.KEYS.contacts, [item, ...items])
  return item
}


