import { useAuthStore } from '@/store/authStore.js'
import { PageHeader }   from '@/components/shared/UI.jsx'
import { MapPin, Mail, Building2 } from 'lucide-react'

export default function ProfilePage() {
  const { user } = useAuthStore()

  if (!user) return null

  return (
    <div className="max-w-xl">
      <PageHeader title="My profile" subtitle="Your KSG account details" />

      <div className="bg-white rounded-2xl border border-[#e8dfc8] overflow-hidden">
        <div className="bg-ksg-brown h-24 relative">
          <div className="absolute -bottom-8 left-6 w-16 h-16 rounded-full bg-ksg-lime
                          flex items-center justify-center font-display text-ksg-brown
                          text-2xl font-bold border-4 border-white shadow-ksg-sm">
            {user.first_name?.[0]}{user.last_name?.[0]}
          </div>
        </div>

        <div className="pt-12 px-6 pb-6">
          <h2 className="font-display text-xl font-bold text-ksg-brown mb-0.5">
            {user.first_name} {user.last_name}
          </h2>
          <p className="text-sm text-ksg-brown/50 capitalize mb-5">{user.role}</p>

          <div className="space-y-3">
            <InfoRow icon={<Mail size={15} />}     label="Email"      value={user.email} />
            <InfoRow icon={<Building2 size={15} />} label="Department" value={user.department?.name} />
            {user.section && (
              <InfoRow icon={<Building2 size={15} />} label="Section" value={user.section.name} />
            )}
            <InfoRow icon={<MapPin size={15} />}   label="Campus"     value={user.campus?.name} />
          </div>
        </div>
      </div>
    </div>
  )
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-[#f0ead8] last:border-0">
      <span className="text-ksg-brown/40 flex-shrink-0">{icon}</span>
      <span className="text-xs text-ksg-brown/50 w-24 flex-shrink-0">{label}</span>
      <span className="text-sm text-ksg-brown">{value ?? '—'}</span>
    </div>
  )
}
