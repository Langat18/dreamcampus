import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, MapPin, DollarSign, Check, Trash2 } from 'lucide-react'
import { useGuestBookings, useCancelBooking } from '@/hooks/index.js'
import {
  PageHeader, PageLoader, EmptyState, Alert,
} from '@/components/shared/UI.jsx'
import { formatDate } from '@/utils/index.js'

const BOOKING_STATUS_CONFIG = {
  pending:     { badge: 'bg-yellow-100 text-yellow-700', label: 'Pending' },
  confirmed:   { badge: 'bg-green-100 text-green-700',   label: 'Confirmed' },
  checked_in:  { badge: 'bg-blue-100 text-blue-700',    label: 'Checked In' },
  checked_out: { badge: 'bg-gray-100 text-gray-700',    label: 'Checked Out' },
  cancelled:   { badge: 'bg-red-100 text-red-700',      label: 'Cancelled' },
}

export default function MyBookingsPage() {
  const [filter, setFilter] = useState('all')
  const { data: bookings, isLoading } = useGuestBookings()
  const cancelMutation = useCancelBooking()

  const handleCancel = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      cancelMutation.mutate(bookingId)
    }
  }

  const filteredBookings = (bookings || []).filter((booking) => {
    if (filter === 'all') return true
    if (filter === 'active') return ['pending', 'confirmed', 'checked_in'].includes(booking.status)
    if (filter === 'completed') return ['checked_out', 'cancelled'].includes(booking.status)
    return booking.status === filter
  })

  return (
    <div>
      <PageHeader
        title="My Bookings"
        subtitle="View and manage your accommodation reservations"
        action={
          <Link
            to="/guest/accommodation"
            className="btn-ksg w-auto px-5 py-2.5 text-sm"
          >
            Book Another
          </Link>
        }
      />

      <div className="bg-white rounded-2xl border border-[#e8dfc8] mb-6">
        <div className="flex gap-1 p-1">
          {[
            { value: 'all', label: 'All Bookings' },
            { value: 'active', label: 'Active' },
            { value: 'completed', label: 'Completed' },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={`flex-1 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                filter === tab.value
                  ? 'bg-ksg-brown text-white'
                  : 'text-ksg-brown/60 hover:text-ksg-brown'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <PageLoader />
      ) : !filteredBookings || filteredBookings.length === 0 ? (
        <EmptyState
          icon={<Calendar size={24} />}
          title="No bookings yet"
          description="Start booking your accommodation today."
        />
      ) : (
        <div className="space-y-4">
          {filteredBookings.map((booking) => {
            const statusConfig = BOOKING_STATUS_CONFIG[booking.status] || BOOKING_STATUS_CONFIG.pending
            const canCancel = ['pending', 'confirmed'].includes(booking.status)

            return (
              <div
                key={booking.id}
                className="bg-white rounded-2xl border border-[#e8dfc8] p-6 hover:shadow-ksg-md
                           transition-all"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-ksg-brown/50 uppercase tracking-widest mb-1">
                      Booking Reference
                    </p>
                    <p className="font-mono text-lg font-bold text-ksg-brown">
                      {booking.reference}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-ksg-brown/50 uppercase tracking-widest mb-1">
                      Hostel
                    </p>
                    <p className="font-semibold text-ksg-brown">
                      {booking.room?.hostel?.name}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-ksg-brown/50 uppercase tracking-widest mb-1">
                      Room
                    </p>
                    <p className="font-semibold text-ksg-brown">
                      {booking.room?.room_number}
                      <span className="text-xs text-ksg-brown/50 ml-1">
                        ({booking.room?.class})
                      </span>
                    </p>
                  </div>

                  <div className="flex items-end justify-between md:justify-start md:flex-col">
                    <p className="text-xs text-ksg-brown/50 uppercase tracking-widest mb-1">
                      Status
                    </p>
                    <span className={`inline-block px-3 py-1.5 rounded-full text-xs font-semibold ${statusConfig.badge}`}>
                      {statusConfig.label}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-[#ede4d0]">
                  <div>
                    <p className="text-xs text-ksg-brown/50 uppercase tracking-widest mb-1">
                      Check-in
                    </p>
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-ksg-brown/60" />
                      <span className="text-sm font-medium text-ksg-brown">
                        {formatDate(booking.check_in)}
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-ksg-brown/50 uppercase tracking-widest mb-1">
                      Check-out
                    </p>
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-ksg-brown/60" />
                      <span className="text-sm font-medium text-ksg-brown">
                        {formatDate(booking.check_out)}
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-ksg-brown/50 uppercase tracking-widest mb-1">
                      Guests
                    </p>
                    <span className="text-sm font-medium text-ksg-brown">
                      {booking.guest_count}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs text-ksg-brown/50 uppercase tracking-widest mb-1">
                      Total Price
                    </p>
                    <div className="flex items-center gap-1.5">
                      <DollarSign size={14} className="text-ksg-lime-dk" />
                      <span className="text-sm font-bold text-ksg-lime-dk">
                        KES {booking.total_price?.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {canCancel && (
                  <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-[#ede4d0]">
                    <button
                      onClick={() => handleCancel(booking.id)}
                      disabled={cancelMutation.isPending}
                      className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600
                                 hover:bg-red-100 rounded-lg font-medium text-sm transition-colors
                                 disabled:opacity-50"
                    >
                      <Trash2 size={14} />
                      {cancelMutation.isPending ? 'Cancelling...' : 'Cancel Booking'}
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
