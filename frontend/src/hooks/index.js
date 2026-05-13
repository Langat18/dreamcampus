import { useCallback, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import Echo from 'laravel-echo'
import Pusher from 'pusher-js'

import { useAuthStore }      from '@/store/authStore.js'
import { getRoleDashboard }  from '@/utils/index.js'
import * as authApi          from '@/api/auth.api.js'
import * as ticketApi        from '@/api/tickets.api.js'
import * as reportApi        from '@/api/reports.api.js'
import * as accommodationApi from '@/api/accommodation.api.js'

export function useAuth() {
  const navigate = useNavigate()
  const { setAuth, clearAuth, user, isLoggedIn, role } = useAuthStore()

  const loginMutation = useMutation({
    mutationFn: (creds) => authApi.login(creds),
  })

  const registerStaffMutation = useMutation({
    mutationFn: (payload) => authApi.registerStaff(payload),
    onSuccess: (authUser) => {
      const { token, ...user } = authUser
      setAuth(user, token)
      navigate(getRoleDashboard(user.role))
    },
  })

  const registerGuestMutation = useMutation({
    mutationFn: (payload) => authApi.registerGuest(payload),
    onSuccess: (authUser, payload) => {
      const { token, ...user } = authUser
      setAuth(user, token)
      if (payload.service_id === 2) {
        navigate('/guest/accommodation')
      } else {
        navigate('/guest/track')
      }
    },
  })

  const login = useCallback((credentials, serviceId = null) => {
    loginMutation.mutate(credentials, {
      onSuccess: (authUser) => {
        const { token, ...user } = authUser
        setAuth(user, token)
        if (serviceId === 2) {
          navigate('/guest/accommodation')
        } else {
          navigate(getRoleDashboard(user.role))
        }
      },
    })
  }, [loginMutation, setAuth, navigate])

  const logoutFn = useCallback(async () => {
    try { await authApi.logout() } catch { }
    clearAuth()
    navigate('/')
  }, [clearAuth, navigate])

  return {
    user, isLoggedIn, role,
    login,
    isLoggingIn:        loginMutation.isPending,
    loginError:         loginMutation.error,
    registerStaff:      registerStaffMutation.mutate,
    isRegisteringStaff: registerStaffMutation.isPending,
    registerStaffError: registerStaffMutation.error,
    registerGuest:      registerGuestMutation.mutate,
    isRegisteringGuest: registerGuestMutation.isPending,
    registerGuestError: registerGuestMutation.error,
    logout:             logoutFn,
  }
}

export function useTickets(filters = {}) {
  const qc = useQueryClient()

  const ticketsQuery = useQuery({
    queryKey: ['tickets', filters],
    queryFn:  () => ticketApi.getTickets(filters),
    staleTime: 30_000,
  })

  const createMutation = useMutation({
    mutationFn: (payload) => ticketApi.createTicket(payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tickets'] }),
  })

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }) => ticketApi.updateTicketStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tickets'] }),
  })

  const addCommentMutation = useMutation({
    mutationFn: ({ id, body }) => ticketApi.addComment(id, body),
    onSuccess: (_, { id }) => qc.invalidateQueries({ queryKey: ['ticket', id] }),
  })

  return {
    tickets:      ticketsQuery.data?.data ?? [],
    pagination:   ticketsQuery.data,
    isLoading:    ticketsQuery.isLoading,
    isError:      ticketsQuery.isError,
    createTicket: createMutation.mutate,
    isCreating:   createMutation.isPending,
    updateStatus: updateStatusMutation.mutate,
    addComment:   addCommentMutation.mutate,
  }
}

export function useTicket(id) {
  return useQuery({
    queryKey: ['ticket', id],
    queryFn:  () => ticketApi.getTicket(id),
    enabled:  !!id,
  })
}

export function useServices() {
  return useQuery({
    queryKey: ['services'],
    queryFn:  reportApi.getCampusSummaries,
    staleTime: 5 * 60_000,
  })
}

window.Pusher = Pusher
let echoInstance = null

function getEcho() {
  if (!echoInstance) {
    echoInstance = new Echo({
      broadcaster: 'reverb',
      key:         import.meta.env.VITE_REVERB_APP_KEY,
      wsHost:      import.meta.env.VITE_REVERB_HOST,
      wsPort:      import.meta.env.VITE_REVERB_PORT ?? 8080,
      forceTLS:    import.meta.env.VITE_REVERB_SCHEME === 'https',
      enabledTransports: ['ws', 'wss'],
      authEndpoint: `${import.meta.env.VITE_API_BASE_URL}/broadcasting/auth`,
      auth: {
        headers: { Authorization: `Bearer ${localStorage.getItem('ksg_token')}` },
      },
    })
  }
  return echoInstance
}

export function useRealtimeTickets() {
  const qc     = useQueryClient()
  const deptId = useAuthStore((s) => s.deptId)

  useEffect(() => {
    if (!deptId) return
    const echo    = getEcho()
    const channel = `department.${deptId}`
    echo.private(channel)
      .listen('TicketCreated', () => qc.invalidateQueries({ queryKey: ['tickets'] }))
      .listen('TicketUpdated', () => qc.invalidateQueries({ queryKey: ['tickets'] }))
    return () => echo.leave(channel)
  }, [deptId, qc])
}

export function useRealtimeTicket(ticketId) {
  const qc = useQueryClient()

  useEffect(() => {
    if (!ticketId) return
    const echo    = getEcho()
    const channel = `ticket.${ticketId}`
    echo.private(channel)
      .listen('TicketCommentAdded',  () => qc.invalidateQueries({ queryKey: ['ticket', ticketId] }))
      .listen('TicketStatusChanged', () => qc.invalidateQueries({ queryKey: ['ticket', ticketId] }))
    return () => echo.leave(channel)
  }, [ticketId, qc])
}

export function useAccommodationHostels() {
  return useQuery({
    queryKey: ['accommodations', 'hostels'],
    queryFn:  accommodationApi.getHostels,
    staleTime: 5 * 60_000,
  })
}

export function useAccommodationHostel(hostelId) {
  return useQuery({
    queryKey: ['accommodations', 'hostel', hostelId],
    queryFn:  () => accommodationApi.getHostel(hostelId),
    enabled:  !!hostelId,
    staleTime: 5 * 60_000,
  })
}

export function useHostelRooms(hostelId, filters = {}) {
  return useQuery({
    queryKey: ['accommodations', 'rooms', hostelId, filters],
    queryFn:  () => accommodationApi.getHostelRooms(hostelId, filters),
    enabled:  !!hostelId,
    staleTime: 30_000,
  })
}

export function useRoom(hostelId, roomId) {
  return useQuery({
    queryKey: ['accommodations', 'room', hostelId, roomId],
    queryFn:  () => accommodationApi.getRoom(hostelId, roomId),
    enabled:  !!hostelId && !!roomId,
  })
}

export function useCheckRoomAvailability() {
  return useMutation({
    mutationFn: ({ hostelId, roomId, checkIn, checkOut }) =>
      accommodationApi.checkAvailability(hostelId, roomId, checkIn, checkOut),
  })
}

export function useBookRoom() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload) => accommodationApi.createBooking(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['accommodations', 'bookings'] })
      qc.invalidateQueries({ queryKey: ['accommodations', 'rooms'] })
    },
  })
}

export function useGuestBookings() {
  return useQuery({
    queryKey: ['accommodations', 'bookings', 'guest'],
    queryFn:  accommodationApi.getGuestBookings,
    staleTime: 30_000,
  })
}

export function useGuestBooking(bookingId) {
  return useQuery({
    queryKey: ['accommodations', 'booking', bookingId],
    queryFn:  () => accommodationApi.getGuestBooking(bookingId),
    enabled:  !!bookingId,
  })
}

export function useCancelBooking() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (bookingId) => accommodationApi.cancelBooking(bookingId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['accommodations', 'bookings'] }),
  })
}