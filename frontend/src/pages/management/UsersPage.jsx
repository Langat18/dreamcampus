import { PageHeader } from '@/components/shared/UI.jsx'

export default function UsersPage() {
  return (
    <div>
      <PageHeader title="Users" subtitle="Manage staff accounts across all campuses" />
      <div className="bg-white rounded-2xl border border-[#e8dfc8] p-10 text-center">
        <p className="text-ksg-brown/40 text-sm">
          User management table coming in the next phase.
        </p>
      </div>
    </div>
  )
}
