const KEYS = {
  templates: 'fastcrm.templates',
  contacts: 'fastcrm.contacts',
  companies: 'fastcrm.companies',
  logs: 'fastcrm.logs',
}

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch (e) {
    return fallback
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function id() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

export const storage = {
  KEYS,
  read,
  write,
}


