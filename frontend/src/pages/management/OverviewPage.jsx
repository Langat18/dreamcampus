import { useQuery }              from '@tanstack/react-query'
import { Link }                  from 'react-router-dom'
import { BarChart3, TrendingUp } from 'lucide-react'
import { getCampusSummaries }    from '@/api/reports.api.js'
import {
  PageHeader, MetricCard, PageLoader, EmptyState,
} from '@/components/shared/UI.jsx'

export default function OverviewPage() {
  const { data: summaries, isLoading } = useQuery({
    queryKey: ['reports', 'campuses'],
    queryFn:  getCampusSummaries,
    staleTime: 60_000,
  })

  const totalTickets  = summaries?.reduce((s, c) => s + c.total_tickets,  0) ?? 0
  const totalOpen     = summaries?.reduce((s, c) => s + c.open_tickets,   0) ?? 0
  const totalResolved = summaries?.reduce((s, c) => s + c.resolved_today, 0) ?? 0
  const avgResolution = summaries?.length
    ? (summaries.reduce((s, c) => s + c.avg_resolution, 0) / summaries.length).toFixed(1)
    : '—'

  return (
    <div>
      <PageHeader
        title="Management overview"
        subtitle="Cross-campus snapshot · All campuses"
        action={
          <Link
            to="/management/reports"
            className="btn-ksg w-auto px-5 py-2.5 text-sm flex items-center gap-2"
          >
            <BarChart3 size={15} /> Full reports
          </Link>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <MetricCard label="Total tickets"   value={totalTickets}        sub="all campuses" accent />
        <MetricCard label="Open"            value={totalOpen}           sub="awaiting action" />
        <MetricCard label="Resolved today"  value={totalResolved}       sub="all campuses" />
        <MetricCard label="Avg. resolution" value={`${avgResolution}h`} sub="average hours" />
      </div>

      <h2 className="font-display text-xl font-semibold text-ksg-brown mb-4">
        Campus breakdown
      </h2>

      {isLoading ? (
        <PageLoader />
      ) : !summaries?.length ? (
        <EmptyState
          icon={<TrendingUp size={24} />}
          title="No data yet"
          description="Campus summaries will appear once tickets start coming in."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {summaries.map((summary) => (
            <Link
              key={summary.campus.id}
              to={`/management/campus/${summary.campus.id}`}
              className="bg-white border border-[#e8dfc8] rounded-2xl p-6
                         hover:shadow-ksg-md hover:border-ksg-brown transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-ksg-brown group-hover:text-ksg-brown-dk">
                    {summary.campus.name}
                  </h3>
                  {summary.campus.is_hq && (
                    <span className="text-[10px] bg-ksg-lime/20 text-ksg-lime-dk
                                     px-2 py-0.5 rounded-full font-medium">
                      Headquarters
                    </span>
                  )}
                </div>
                <span className="font-display text-3xl font-bold text-ksg-brown">
                  {summary.total_tickets}
                </span>
              </div>

              <div className="space-y-2">
                <Row label="Open"           value={summary.open_tickets} />
                <div className="h-1.5 bg-ksg-brown-lt rounded-full overflow-hidden">
                  <div
                    className="h-full bg-ksg-brown rounded-full transition-all"
                    style={{
                      width: summary.total_tickets
                        ? `${Math.round((summary.open_tickets / summary.total_tickets) * 100)}%`
                        : '0%',
                    }}
                  />
                </div>
                <Row label="Resolved today" value={summary.resolved_today} color="text-green-600" />
                <Row label="Avg. resolution" value={`${summary.avg_resolution}h`} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

function Row({ label, value, color = 'text-ksg-brown' }) {
  return (
    <div className="flex justify-between text-xs">
      <span className="text-ksg-brown/50">{label}</span>
      <span className={`font-medium ${color}`}>{value}</span>
    </div>
  )
}
