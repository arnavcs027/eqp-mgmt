const BASE_URL = '/api'

async function handleResponse(res) {
  const data = await res.json().catch(() => null)
  if (!res.ok) {
    throw new Error(data?.message || `Request failed with status ${res.status}`)
  }
  return data
}

export const api = {
  // Equipment
  getEquipment: (status) => {
    const url = status ? `${BASE_URL}/equipment?status=${status}` : `${BASE_URL}/equipment`
    return fetch(url).then(handleResponse)
  },

  createEquipment: (data) =>
    fetch(`${BASE_URL}/equipment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then(handleResponse),

  updateEquipment: (id, data) =>
    fetch(`${BASE_URL}/equipment/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then(handleResponse),

  deleteEquipment: (id) =>
    fetch(`${BASE_URL}/equipment/${id}`, { method: 'DELETE' }).then((res) => {
      if (!res.ok) return res.json().then((d) => { throw new Error(d?.message || 'Delete failed') })
    }),

  // Equipment Types
  getEquipmentTypes: () =>
    fetch(`${BASE_URL}/equipment-types`).then(handleResponse),

  // Maintenance
  logMaintenance: (data) =>
    fetch(`${BASE_URL}/maintenance`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then(handleResponse),

  getMaintenanceHistory: (equipmentId) =>
    fetch(`${BASE_URL}/equipment/${equipmentId}/maintenance`).then(handleResponse),
}
