import { useParams, Link } from 'react-router-dom'
import { ArrowLeft }       from 'lucide-react'
import { PageHeader }      from '@/components/shared/UI.jsx'

export default function CampusDetailPage() {
  const { id } = useParams()
  return (
    <div>
      <Link
        to="/management/overview"
        className="flex items-center gap-2 text-sm text-ksg-brown/50
                   hover:text-ksg-brown mb-6 transition-colors"
      >
        <ArrowLeft size={14} /> Back to overview
      </Link>
      <PageHeader title={`Campus: ${id}`} subtitle="Detailed campus activity" />
      <div className="bg-white rounded-2xl border border-[#e8dfc8] p-10 text-center">
        <p className="text-ksg-brown/40 text-sm">
          Per-campus drill-down coming in the next phase.
        </p>
      </div>
    </div>
  )
}
