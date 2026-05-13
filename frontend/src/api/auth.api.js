import api from './axios.js'

export async function login(credentials) {
  const { data } = await api.post('/auth/login', credentials)
  return data.data
}

export async function registerStaff(payload) {
  const { data } = await api.post('/auth/register/staff', payload)
  return data.data
}

export async function registerGuest(payload) {
  const { data } = await api.post('/auth/register/guest', payload)
  return data.data
}

export async function logout() {
  await api.post('/auth/logout')
}

export async function getMe() {
  const { data } = await api.get('/auth/me')
  return data.data
}

export async function forgotPassword(email) {
  const { data } = await api.post('/auth/forgot-password', { email })
  return data
}

export async function resetPassword(payload) {
  const { data } = await api.post('/auth/reset-password', payload)
  return data
}
