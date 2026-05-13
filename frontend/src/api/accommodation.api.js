import api from './axios.js'

export async function getHostels() {
  const { data } = await api.get('/accommodations/hostels')
  return data.data ?? []
}

export async function getHostel(id) {
  const { data } = await api.get(`/accommodations/hostels/${id}`)
  return data.data
}

export async function getHostelRooms(hostelId, filters = {}) {
  const { data } = await api.get(`/accommodations/hostels/${hostelId}/rooms`, { params: filters })
  return data.data ?? []
}

export async function getRoom(hostelId, roomId) {
  const { data } = await api.get(`/accommodations/hostels/${hostelId}/rooms/${roomId}`)
  return data.data
}

export async function getRoomsByClass(hostelId, roomClass) {
  const { data } = await api.get(`/accommodations/hostels/${hostelId}/rooms`, {
    params: { class: roomClass },
  })
  return data.data ?? []
}

export async function checkAvailability(hostelId, roomId, checkIn, checkOut) {
  const { data } = await api.post(`/accommodations/rooms/${roomId}/check-availability`, {
    hostel_id: hostelId,
    check_in: checkIn,
    check_out: checkOut,
  })
  return data.data
}

export async function createBooking(payload) {
  const { data } = await api.post('/accommodations/bookings', payload)
  return data.data
}

export async function getGuestBookings() {
  const { data } = await api.get('/accommodations/bookings/guest')
  return data.data ?? []
}

export async function getGuestBooking(bookingId) {
  const { data } = await api.get(`/accommodations/bookings/${bookingId}`)
  return data.data
}

export async function cancelBooking(bookingId) {
  const { data } = await api.delete(`/accommodations/bookings/${bookingId}`)
  return data.data
}
