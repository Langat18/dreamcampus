import { useState }          from 'react'
import { Link }              from 'react-router-dom'
import { Ticket, Plus }      from 'lucide-react'
import { useAuthStore }      from '@/store/authStore.js'
import { useTickets }        from '@/hooks/index.js'
import { useRealtimeTickets } from '@/hooks/index.js'
import {
  PageHeader, MetricCard, StatusBadge, PriorityBadge,
  EmptyState, PageLoader,
} from '@/components/shared/UI.jsx'
import { timeAgo, getPriorityDot, getGreeting } from '@/utils/index.js'
import NewTicketModal from '@/components/tickets/NewTicketModal.jsx'

const STATUS_FILTERS = [
  { label: 'All',         value: 'all'         },
  { label: 'Open',        value: 'open'        },
  { label: 'In Progress', value: 'in_progress' },
  { label: 'Resolved',    value: 'resolved'    },
]

export default function DashboardPage() {
  const { user }                        = useAuthStore()
  const [filter, setFilter]             = useState('all')
  const [showNewTicket, setShowNewTicket] = useState(false)

  const { tickets, isLoading } = useTickets(
    filter === 'all' ? {} : { status: filter }
  )

  useRealtimeTickets()

  const open       = tickets.filter((t) => t.status === 'open').length
  const inProgress = tickets.filter((t) => t.status === 'in_progress').length
  const resolved   = tickets.filter((t) => t.status === 'resolved').length
  const urgent     = tickets.filter((t) => t.priority === 'urgent').length

  return (
    <div>
      <PageHeader
        title={`Good ${getGreeting()}, ${user?.first_name}`}
        subtitle={`${user?.department?.name} · ${user?.campus?.name}`}
        action={
          <button
            onClick={() => setShowNewTicket(true)}
            className="btn-ksg w-auto px-5 py-2.5 text-sm flex items-center gap-2"
          >
            <Plus size={16} /> New Ticket
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <MetricCard label="Open"           value={open}       sub="awaiting action"    accent />
        <MetricCard label="In progress"    value={inProgress} sub="being handled" />
        <MetricCard label="Resolved today" value={resolved}   sub="completed" />
        <MetricCard label="Urgent"         value={urgent}     sub="need immediate attention" />
      </div>

      <div className="bg-white rounded-2xl border border-[#e8dfc8]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#ede4d0]">
          <h2 className="font-display text-lg font-semibold text-ksg-brown">Tickets</h2>
          <div className="flex gap-1 bg-ksg-brown-lt rounded-xl p-1">
            {STATUS_FILTERS.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`text-xs px-3 py-1.5 rounded-lg transition-all ${
                  filter === f.value
                    ? 'bg-ksg-brown text-white font-medium shadow-sm'
                    : 'text-ksg-brown/60 hover:text-ksg-brown'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <PageLoader />
        ) : tickets.length === 0 ? (
          <EmptyState
            icon={<Ticket size={24} />}
            title="No tickets found"
            description="No tickets match this filter for your department."
          />
        ) : (
          <div className="divide-y divide-[#f0ead8]">
            {tickets.map((ticket) => (
              <Link
                key={ticket.id}
                to={`/staff/tickets/${ticket.id}`}
                className="flex items-center gap-4 px-6 py-4 hover:bg-ksg-brown-lt/50
                           transition-colors group"
              >
                <div className={`w-2 h-2 rounded-full flex-shrink-0
                                 ${getPriorityDot(ticket.priority)}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                    <span className="text-xs text-ksg-brown/40 font-mono">
                      {ticket.reference}
                    </span>
                    <StatusBadge   status={ticket.status} />
                    <PriorityBadge priority={ticket.priority} />
                  </div>
                  <p className="text-sm font-medium text-ksg-brown truncate
                                group-hover:text-ksg-brown-dk">
                    {ticket.title}
                  </p>
                  <p className="text-xs text-ksg-brown/40 mt-0.5">
                    {ticket.service?.name} · raised by {ticket.raised_by?.full_name}
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs text-ksg-brown/40">{timeAgo(ticket.created_at)}</p>
                  {ticket.assigned_to && (
                    <p className="text-[11px] text-ksg-brown/30 mt-0.5">
                      → {ticket.assigned_to.first_name}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {showNewTicket && (
        <NewTicketModal onClose={() => setShowNewTicket(false)} />
      )}
    </div>
  )
}
