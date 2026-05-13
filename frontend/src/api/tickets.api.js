import api from './axios.js'

export async function getTickets(filters = {}) {
  const { data } = await api.get('/tickets', { params: filters })
  return data
}

export async function getTicket(id) {
  const { data } = await api.get(`/tickets/${id}`)
  return data.data
}

export async function getTicketByReference(reference) {
  const { data } = await api.get(`/tickets/track/${reference}`)
  return data.data
}

export async function createTicket(payload) {
  const { data } = await api.post('/tickets', payload)
  return data.data
}

export async function updateTicketStatus(id, status) {
  const { data } = await api.patch(`/tickets/${id}/status`, { status })
  return data.data
}

export async function assignTicket(id, userId) {
  const { data } = await api.patch(`/tickets/${id}/assign`, { assigned_to: userId })
  return data.data
}

export async function addComment(id, body) {
  const { data } = await api.post(`/tickets/${id}/comments`, { body })
  return data.data
}
