import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Zap } from 'lucide-react'
import { useAccommodationHostel, useHostelRooms } from '@/hooks/index.js'
import {
  PageHeader, PageLoader, EmptyState, Alert,
} from '@/components/shared/UI.jsx'
import RoomCard from '@/components/accommodation/RoomCard.jsx'
import RoomFilter from '@/components/accommodation/RoomFilter.jsx'

export default function HostelDetailPage() {
  const { hostelId } = useParams()
  const [filters, setFilters] = useState({
    class: 'all',
    status: 'all',
    priceRange: 'all',
  })

  const { data: hostel, isLoading: hostelLoading } = useAccommodationHostel(hostelId)
  const { data: rooms, isLoading: roomsLoading } = useHostelRooms(hostelId, filters)

  const isLoading = hostelLoading || roomsLoading

  const filteredRooms = (rooms || []).filter((room) => {
    if (filters.class !== 'all' && room.class !== filters.class) return false
    if (filters.status !== 'all' && room.status !== filters.status) return false
    if (filters.priceRange !== 'all') {
      const [min, max] = filters.priceRange.split('-').map(v => v === '' ? Infinity : parseInt(v))
      if (room.price < min || (max && room.price > max)) return false
    }
    return true
  })

  return (
    <div>
      <Link
        to="/guest/accommodation"
        className="inline-flex items-center gap-2 text-sm text-ksg-brown/50
                   hover:text-ksg-brown mb-6 transition-colors"
      >
        <ArrowLeft size={14} /> Back to hostels
      </Link>

      {hostelLoading ? (
        <PageLoader />
      ) : !hostel ? (
        <Alert type="error">
          Hostel not found.
        </Alert>
      ) : (
        <>
          <div className="bg-white rounded-2xl border border-[#e8dfc8] overflow-hidden mb-8">
            <div className="h-56 bg-gradient-to-br from-ksg-brown to-ksg-brown-lt
                            flex items-center justify-center text-white/30 relative">
              {hostel.image && (
                <img
                  src={hostel.image}
                  alt={hostel.name}
                  className="w-full h-full object-cover"
                />
              )}
              {!hostel.image && <Zap size={64} />}

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h1 className="font-display text-3xl font-bold mb-2">
                  {hostel.name}
                </h1>
                <p className="text-sm text-white/80">
                  {hostel.location}
                </p>
              </div>
            </div>

            {hostel.description && (
              <div className="p-6 border-t border-[#ede4d0]">
                <p className="text-ksg-brown">
                  {hostel.description}
                </p>
              </div>
            )}
          </div>

          <PageHeader
            title="Available Rooms"
            subtitle={`${filteredRooms.length} room${filteredRooms.length !== 1 ? 's' : ''} found`}
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1">
              <RoomFilter filters={filters} onChange={setFilters} />
            </div>

            <div className="lg:col-span-3">
              {roomsLoading ? (
                <PageLoader />
              ) : !filteredRooms || filteredRooms.length === 0 ? (
                <EmptyState
                  icon={<Zap size={24} />}
                  title="No rooms available"
                  description="Try adjusting your filters to see more options."
                />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredRooms.map((room) => (
                    <RoomCard
                      key={room.id}
                      room={room}
                      hostelId={hostelId}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
