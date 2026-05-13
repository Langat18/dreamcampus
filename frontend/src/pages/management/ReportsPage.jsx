import { PageHeader } from '@/components/shared/UI.jsx'

export function ReportsPage() {
  return (
    <div>
      <PageHeader title="Reports" subtitle="Download and analyse activity across all campuses" />
      <div className="bg-white rounded-2xl border border-[#e8dfc8] p-10 text-center">
        <p className="text-ksg-brown/40 text-sm">
          Detailed reporting charts and export tools coming in the next phase.
        </p>
      </div>
    </div>
  )
}

export default ReportsPage
