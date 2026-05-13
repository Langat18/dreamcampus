import api from '@/api/axios.js'

export function submitFeedback(formData) {
  return api.post('/feedback', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}