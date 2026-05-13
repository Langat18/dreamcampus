import { Link } from 'react-router-dom'
import { Check, X, Clock, Users } from 'lucide-react'

const ROOM_CLASS_COLORS = {
  standard:  { bg: 'bg-blue-50',   text: 'text-blue-700',   badge: 'bg-blue-100' },
  deluxe:    { bg: 'bg-purple-50', text: 'text-purple-700', badge: 'bg-purple-100' },
  executive: { bg: 'bg-amber-50',  text: 'text-amber-700',  badge: 'bg-amber-100' },
}

const STATUS_CONFIG = {
  available: { icon: Check, label: 'Available',  color: 'text-green-600', bgColor: 'bg-green-50' },
  booked:    { icon: X,     label: 'Booked',     color: 'text-red-600',   bgColor: 'bg-red-50' },
  occupied:  { icon: Clock, label: 'Occupied',   color: 'text-amber-600', bgColor: 'bg-amber-50' },
}

export default function RoomCard({ room, hostelId }) {
  const classConfig = ROOM_CLASS_COLORS[room.class] || ROOM_CLASS_COLORS.standard
  const statusConfig = STATUS_CONFIG[room.status] || STATUS_CONFIG.available
  const StatusIcon = statusConfig.icon

  const isAvailable = room.status === 'available'

  return (
    <Link
      to={isAvailable ? `/guest/accommodation/${hostelId}/rooms/${room.id}` : '#'}
      className={`block bg-white rounded-2xl border border-[#e8dfc8] overflow-hidden
                   transition-all ${isAvailable ? 'hover:shadow-ksg-md cursor-pointer' : 'opacity-60 cursor-not-allowed'}`}
    >
      <div className={`${classConfig.bg} p-4 border-b border-[#ede4d0]`}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className={`text-xs font-semibold uppercase tracking-widest ${classConfig.text} mb-1`}>
              {room.class} Class
            </p>
            <h3 className={`font-display text-xl font-bold ${classConfig.text}`}>
              Room {room.room_number}
            </h3>
          </div>
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full ${statusConfig.bgColor}`}>
            <StatusIcon size={14} className={statusConfig.color} />
            <span className={`text-xs font-semibold ${statusConfig.color}`}>
              {statusConfig.label}
            </span>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-xs text-ksg-brown/50 uppercase tracking-widest mb-1">
              Capacity
            </p>
            <div className="flex items-center gap-2">
              <Users size={16} className="text-ksg-brown/60" />
              <span className="font-semibold text-ksg-brown">{room.capacity} Guests</span>
            </div>
          </div>

          <div>
            <p className="text-xs text-ksg-brown/50 uppercase tracking-widest mb-1">
              Price / Night
            </p>
            <p className="font-display text-lg font-bold text-ksg-lime-dk">
              KES {room.price?.toLocaleString() ?? 'N/A'}
            </p>
          </div>
        </div>

        {room.amenities && room.amenities.length > 0 && (
          <div className="pt-3 border-t border-[#ede4d0]">
            <p className="text-xs text-ksg-brown/50 uppercase tracking-widest mb-2">
              Amenities
            </p>
            <div className="flex flex-wrap gap-1.5">
              {room.amenities.slice(0, 3).map((amenity, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-ksg-brown-lt text-ksg-brown px-2 py-1 rounded-full"
                >
                  {amenity}
                </span>
              ))}
              {room.amenities.length > 3 && (
                <span className="text-xs bg-ksg-brown-lt text-ksg-brown/50 px-2 py-1 rounded-full">
                  +{room.amenities.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {isAvailable && (
        <div className="px-4 py-3 bg-ksg-brown-lt border-t border-[#ede4d0] text-center">
          <p className="text-sm font-semibold text-ksg-brown">View Details & Book</p>
        </div>
      )}
    </Link>
  )
}
