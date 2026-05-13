import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Calendar, Users, AlertCircle } from 'lucide-react'
import { FloatingInput, Spinner, Alert } from '@/components/shared/UI.jsx'

export default function BookingForm({ room, onSubmit, isLoading, error }) {
  const [checkInDate, setCheckInDate] = useState('')
  const [checkOutDate, setCheckOutDate] = useState('')
  const [guestCount, setGuestCount] = useState(1)

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      special_requests: '',
    },
  })

  const nights = checkInDate && checkOutDate 
    ? Math.ceil((new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24))
    : 0

  const totalPrice = nights * (room?.price ?? 0)

  const handleBooking = (formData) => {
    if (!checkInDate || !checkOutDate) {
      return
    }
    if (nights < 1) {
      return
    }
    if (guestCount > (room?.capacity ?? 1)) {
      return
    }

    onSubmit({
      ...formData,
      check_in: checkInDate,
      check_out: checkOutDate,
      guest_count: guestCount,
      total_price: totalPrice,
      room_id: room.id,
    })
  }

  const isFormValid = checkInDate && checkOutDate && nights >= 1 && guestCount > 0

  return (
    <form onSubmit={handleSubmit(handleBooking)} className="bg-white rounded-2xl border border-[#e8dfc8] p-6">
      <h2 className="font-display text-xl font-semibold text-ksg-brown mb-5">
        Booking Details
      </h2>

      {error && (
        <Alert type="error" className="mb-5">
          {error.message || 'Failed to book room. Please try again.'}
        </Alert>
      )}

      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-ksg-brown mb-2">
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                Check-in Date
              </div>
            </label>
            <input
              type="date"
              value={checkInDate}
              onChange={(e) => setCheckInDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-2.5 border border-[#e8dfc8] rounded-lg
                         focus:outline-none focus:ring-2 focus:ring-ksg-brown focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-ksg-brown mb-2">
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                Check-out Date
              </div>
            </label>
            <input
              type="date"
              value={checkOutDate}
              onChange={(e) => setCheckOutDate(e.target.value)}
              min={checkInDate || new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-2.5 border border-[#e8dfc8] rounded-lg
                         focus:outline-none focus:ring-2 focus:ring-ksg-brown focus:border-transparent"
              required
            />
          </div>
        </div>

        {checkInDate && checkOutDate && nights < 1 && (
          <Alert type="error">
            <div className="flex items-center gap-2">
              <AlertCircle size={16} />
              Check-out date must be after check-in date
            </div>
          </Alert>
        )}

        <div>
          <label className="block text-sm font-medium text-ksg-brown mb-2">
            <div className="flex items-center gap-2">
              <Users size={16} />
              Number of Guests
            </div>
          </label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setGuestCount(Math.max(1, guestCount - 1))}
              className="px-4 py-2.5 bg-ksg-brown-lt text-ksg-brown rounded-lg
                         hover:bg-ksg-brown-lt/70 transition-colors font-semibold"
            >
              −
            </button>
            <span className="text-2xl font-bold text-ksg-brown min-w-[3rem] text-center">
              {guestCount}
            </span>
            <button
              type="button"
              onClick={() => setGuestCount(Math.min(room?.capacity ?? 4, guestCount + 1))}
              className="px-4 py-2.5 bg-ksg-brown-lt text-ksg-brown rounded-lg
                         hover:bg-ksg-brown-lt/70 transition-colors font-semibold"
            >
              +
            </button>
          </div>
          {guestCount > (room?.capacity ?? 1) && (
            <p className="text-xs text-red-600 mt-2">
              Exceeds room capacity of {room?.capacity}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-ksg-brown mb-2">
            Special Requests (Optional)
          </label>
          <textarea
            {...register('special_requests')}
            placeholder="e.g., Late check-in, high floor preference..."
            rows={3}
            className="w-full px-4 py-2.5 border border-[#e8dfc8] rounded-lg
                       focus:outline-none focus:ring-2 focus:ring-ksg-brown focus:border-transparent
                       resize-none"
          />
        </div>

        <div className="pt-4 border-t border-[#ede4d0]">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-xs text-ksg-brown/50 uppercase tracking-widest mb-1">
                Duration
              </p>
              <p className="text-lg font-bold text-ksg-brown">
                {nights} {nights === 1 ? 'night' : 'nights'}
              </p>
            </div>
            <div>
              <p className="text-xs text-ksg-brown/50 uppercase tracking-widest mb-1">
                Price per Night
              </p>
              <p className="text-lg font-bold text-ksg-lime-dk">
                KES {room?.price?.toLocaleString() ?? 0}
              </p>
            </div>
          </div>

          <div className="bg-ksg-brown-lt rounded-lg p-4 mb-5">
            <p className="text-xs text-ksg-brown/50 uppercase tracking-widest mb-1">
              Total Price
            </p>
            <p className="font-display text-3xl font-bold text-ksg-brown">
              KES {totalPrice.toLocaleString()}
            </p>
            <p className="text-xs text-ksg-brown/60 mt-1">
              {nights} nights × KES {room?.price?.toLocaleString() ?? 0}
            </p>
          </div>

          <button
            type="submit"
            disabled={!isFormValid || isLoading}
            className="w-full btn-ksg disabled:opacity-50 disabled:cursor-not-allowed
                       flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Spinner size={16} className="text-white" />
                Processing...
              </>
            ) : (
              'Confirm Booking'
            )}
          </button>
        </div>
      </div>
    </form>
  )
}
