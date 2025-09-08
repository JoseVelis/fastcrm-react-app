import { storage, id } from './storage'

export function listCompanies() {
  return storage.read(storage.KEYS.companies, [])
}

export function createCompany(data) {
  const items = listCompanies()
  const item = { id: id(), name: data.name, createdAt: Date.now() }
  storage.write(storage.KEYS.companies, [item, ...items])
  return item
}


