import { Link } from 'react-router-dom'
import { MapPin, Users, Zap } from 'lucide-react'
import { getPriorityColor } from '@/utils/index.js'

export default function HostelCard({ hostel }) {
  const getRoomStats = () => {
    if (!hostel.rooms) return { total: 0, available: 0 }
    const available = hostel.rooms.filter(r => r.status === 'available').length
    return { total: hostel.rooms.length, available }
  }

  const stats = getRoomStats()

  return (
    <Link
      to={`/guest/accommodation/${hostel.id}`}
      className="block bg-white rounded-2xl border border-[#e8dfc8] overflow-hidden
                 hover:shadow-ksg-md transition-all group"
    >
      <div className="relative h-40 bg-ksg-brown-lt overflow-hidden">
        {hostel.image && (
          <img
            src={hostel.image}
            alt={hostel.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
          />
        )}
        {!hostel.image && (
          <div className="w-full h-full bg-gradient-to-br from-ksg-brown to-ksg-brown-lt
                          flex items-center justify-center text-white/30">
            <Zap size={48} />
          </div>
        )}
        <div className="absolute top-3 right-3 bg-ksg-lime text-ksg-brown px-3 py-1 rounded-full
                        text-xs font-semibold shadow-sm">
          {stats.available}/{stats.total} Available
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-ksg-brown mb-1">
          {hostel.name}
        </h3>

        <div className="flex items-center gap-1.5 text-sm text-ksg-brown/60 mb-4">
          <MapPin size={16} className="flex-shrink-0" />
          <span className="truncate">{hostel.location}</span>
        </div>

        {hostel.description && (
          <p className="text-sm text-ksg-brown/50 mb-4 line-clamp-2">
            {hostel.description}
          </p>
        )}

        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#ede4d0]">
          <div>
            <p className="text-xs text-ksg-brown/50 uppercase tracking-widest mb-1">
              Total Rooms
            </p>
            <p className="text-lg font-bold text-ksg-brown">{stats.total}</p>
          </div>
          <div>
            <p className="text-xs text-ksg-brown/50 uppercase tracking-widest mb-1">
              Available
            </p>
            <p className="text-lg font-bold text-ksg-lime-dk">{stats.available}</p>
          </div>
        </div>
      </div>
    </Link>
  )
}
