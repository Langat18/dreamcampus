import { Filter } from 'lucide-react'
import { FloatingSelect } from '@/components/shared/UI.jsx'

const ROOM_CLASSES = [
  { value: 'all',       label: 'All Classes' },
  { value: 'standard',  label: 'Standard' },
  { value: 'deluxe',    label: 'Deluxe' },
  { value: 'executive', label: 'Executive' },
]

const STATUS_OPTIONS = [
  { value: 'all',       label: 'All Status' },
  { value: 'available', label: 'Available Only' },
  { value: 'booked',    label: 'Booked' },
  { value: 'occupied',  label: 'Occupied' },
]

const PRICE_RANGES = [
  { value: 'all',       label: 'Any Price' },
  { value: '0-5000',    label: 'Up to 5,000' },
  { value: '5000-15000', label: '5,000 - 15,000' },
  { value: '15000-',    label: '15,000+' },
]

export default function RoomFilter({ filters, onChange }) {
  const handleChange = (field, value) => {
    onChange({ ...filters, [field]: value })
  }

  return (
    <div className="bg-white rounded-2xl border border-[#e8dfc8] p-6">
      <div className="flex items-center gap-2 mb-5">
        <Filter size={18} className="text-ksg-brown" />
        <h3 className="font-display text-lg font-semibold text-ksg-brown">Filter Rooms</h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-ksg-brown mb-2">
            Room Class
          </label>
          <div className="grid grid-cols-2 gap-2">
            {ROOM_CLASSES.map((cls) => (
              <button
                key={cls.value}
                onClick={() => handleChange('class', cls.value)}
                className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  filters.class === cls.value
                    ? 'bg-ksg-brown text-white'
                    : 'bg-ksg-brown-lt text-ksg-brown hover:bg-ksg-brown-lt/70'
                }`}
              >
                {cls.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-ksg-brown mb-2">
            Availability
          </label>
          <div className="grid grid-cols-2 gap-2">
            {STATUS_OPTIONS.map((status) => (
              <button
                key={status.value}
                onClick={() => handleChange('status', status.value)}
                className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  filters.status === status.value
                    ? 'bg-ksg-lime text-ksg-brown'
                    : 'bg-ksg-brown-lt text-ksg-brown hover:bg-ksg-brown-lt/70'
                }`}
              >
                {status.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-ksg-brown mb-2">
            Price Range
          </label>
          <div className="grid grid-cols-2 gap-2">
            {PRICE_RANGES.map((range) => (
              <button
                key={range.value}
                onClick={() => handleChange('priceRange', range.value)}
                className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  filters.priceRange === range.value
                    ? 'bg-ksg-brown text-white'
                    : 'bg-ksg-brown-lt text-ksg-brown hover:bg-ksg-brown-lt/70'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => onChange({ class: 'all', status: 'all', priceRange: 'all' })}
          className="w-full mt-6 px-4 py-2.5 bg-ksg-brown-lt text-ksg-brown rounded-lg
                     text-sm font-medium hover:bg-ksg-brown-lt/70 transition-colors"
        >
          Reset Filters
        </button>
      </div>
    </div>
  )
}
