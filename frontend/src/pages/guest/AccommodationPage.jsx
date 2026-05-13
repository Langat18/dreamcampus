import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, Building2 } from 'lucide-react'
import { useAccommodationHostels } from '@/hooks/index.js'
import {
  PageHeader, PageLoader, EmptyState, Alert,
} from '@/components/shared/UI.jsx'
import HostelCard from '@/components/accommodation/HostelCard.jsx'

export default function AccommodationPage() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const { data: hostels, isLoading, isError } = useAccommodationHostels()

  const filteredHostels = (hostels || []).filter((hostel) =>
    hostel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hostel.location?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div>
      <PageHeader
        title="Accommodation Services"
        subtitle="Book your stay at any of our hostels across all campuses"
        action={
          <Link
            to="/guest/bookings"
            className="btn-ksg w-auto px-5 py-2.5 text-sm"
          >
            My Bookings
          </Link>
        }
      />

      <div className="bg-white rounded-2xl border border-[#e8dfc8] p-6 mb-8">
        <div className="flex items-center gap-3">
          <Search size={18} className="text-ksg-brown/40" />
          <input
            type="text"
            placeholder="Search hostels by name or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 bg-transparent text-ksg-brown placeholder-ksg-brown/40
                       outline-none text-sm"
          />
        </div>
      </div>

      {isError && (
        <Alert type="error" className="mb-6">
          Failed to load accommodations. Please try again.
        </Alert>
      )}

      {isLoading ? (
        <PageLoader />
      ) : !filteredHostels || filteredHostels.length === 0 ? (
        <EmptyState
          icon={<Building2 size={24} />}
          title={searchTerm ? 'No hostels found' : 'No accommodations available'}
          description={
            searchTerm
              ? `No results for "${searchTerm}". Try a different search.`
              : 'Accommodation services will be available soon.'
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHostels.map((hostel) => (
            <HostelCard key={hostel.id} hostel={hostel} />
          ))}
        </div>
      )}
    </div>
  )
}
