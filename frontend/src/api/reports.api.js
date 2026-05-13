import api from './axios.js'

export async function getServices() {
  const { data } = await api.get('/services')
  return data.data
}

export async function getService(id) {
  const { data } = await api.get(`/services/${id}`)
  return data.data
}

export async function getCampusSummaries(range) {
  const { data } = await api.get('/reports/campuses', { params: range })
  return data.data
}

export async function getDepartmentSummaries(campusId, range) {
  const { data } = await api.get('/reports/departments', {
    params: { campus_id: campusId, ...range },
  })
  return data.data
}

export async function exportReport(range) {
  const response = await api.get('/reports/export', {
    params: range,
    responseType: 'blob',
  })
  return response.data
}
