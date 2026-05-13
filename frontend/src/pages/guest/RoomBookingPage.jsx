import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, MapPin, DollarSign, Users, Zap } from 'lucide-react'
import { useRoom, useBookRoom } from '@/hooks/index.js'
import {
  PageLoader, Alert,
} from '@/components/shared/UI.jsx'
import BookingForm from '@/components/accommodation/BookingForm.jsx'

const ROOM_CLASS_COLORS = {
  standard:  { bg: 'bg-blue-50',   text: 'text-blue-700',   badge: 'bg-blue-100' },
  deluxe:    { bg: 'bg-purple-50', text: 'text-purple-700', badge: 'bg-purple-100' },
  executive: { bg: 'bg-amber-50',  text: 'text-amber-700',  badge: 'bg-amber-100' },
}

export default function RoomBookingPage() {
  const { hostelId, roomId } = useParams()
  const navigate = useNavigate()
  const { data: room, isLoading } = useRoom(hostelId, roomId)
  const bookingMutation = useBookRoom()

  const handleBooking = (bookingData) => {
    bookingMutation.mutate(bookingData, {
      onSuccess: (booking) => {
        navigate('/guest/bookings', {
          state: { message: `Booking confirmed! Reference: ${booking.reference}` },
        })
      },
    })
  }

  if (isLoading) return <PageLoader />
  if (!room) return <Alert type="error">Room not found.</Alert>

  const classConfig = ROOM_CLASS_COLORS[room.class] || ROOM_CLASS_COLORS.standard

  return (
    <div>
      <Link
        to={`/guest/accommodation/${hostelId}`}
        className="inline-flex items-center gap-2 text-sm text-ksg-brown/50
                   hover:text-ksg-brown mb-6 transition-colors"
      >
        <ArrowLeft size={14} /> Back to hostel
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-[#e8dfc8] overflow-hidden mb-6">
            <div className={`${classConfig.bg} h-64 flex items-center justify-center relative`}>
              {room.image && (
                <img
                  src={room.image}
                  alt={`Room ${room.room_number}`}
                  className="w-full h-full object-cover"
                />
              )}
              {!room.image && (
                <Zap size={48} className="text-ksg-brown/20" />
              )}

              <div className="absolute top-4 right-4 flex gap-2">
                <span className={`${classConfig.badge} px-4 py-2 rounded-full text-sm font-semibold ${classConfig.text}`}>
                  {room.class.charAt(0).toUpperCase() + room.class.slice(1)} Class
                </span>
              </div>
            </div>

            <div className="p-6">
              <h1 className="font-display text-3xl font-bold text-ksg-brown mb-2">
                Room {room.room_number}
              </h1>

              <div className="grid grid-cols-3 gap-4 mb-6 pt-4 border-t border-[#ede4d0]">
                <div>
                  <p className="text-xs text-ksg-brown/50 uppercase tracking-widest mb-1">
                    Capacity
                  </p>
                  <div className="flex items-center gap-1.5">
                    <Users size={18} className="text-ksg-brown" />
                    <span className="text-lg font-bold text-ksg-brown">
                      {room.capacity}
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-ksg-brown/50 uppercase tracking-widest mb-1">
                    Price / Night
                  </p>
                  <div className="flex items-center gap-1.5">
                    <DollarSign size={18} className="text-ksg-lime-dk" />
                    <span className="text-lg font-bold text-ksg-lime-dk">
                      KES {room.price?.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-ksg-brown/50 uppercase tracking-widest mb-1">
                    Status
                  </p>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold
                    ${room.status === 'available' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {room.status.charAt(0).toUpperCase() + room.status.slice(1)}
                  </span>
                </div>
              </div>

              {room.amenities && room.amenities.length > 0 && (
                <div>
                  <h3 className="font-display text-lg font-semibold text-ksg-brown mb-3">
                    Amenities
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {room.amenities.map((amenity, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 px-3 py-2 bg-ksg-brown-lt rounded-lg"
                      >
                        <span className="w-2 h-2 bg-ksg-brown rounded-full" />
                        <span className="text-sm text-ksg-brown">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {room.description && (
                <div className="mt-6 pt-6 border-t border-[#ede4d0]">
                  <h3 className="font-display text-lg font-semibold text-ksg-brown mb-2">
                    Description
                  </h3>
                  <p className="text-ksg-brown/70">
                    {room.description}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          {room.status !== 'available' && (
            <Alert type="warning" className="mb-6">
              This room is currently {room.status}. You may not be able to book it.
            </Alert>
          )}

          <BookingForm
            room={room}
            onSubmit={handleBooking}
            isLoading={bookingMutation.isPending}
            error={bookingMutation.error}
          />
        </div>
      </div>
    </div>
  )
}
