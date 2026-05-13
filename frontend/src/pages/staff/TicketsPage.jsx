import { useState }        from 'react'
import { Link }            from 'react-router-dom'
import { Plus, Ticket }    from 'lucide-react'
import { useTickets }      from '@/hooks/index.js'
import {
  PageHeader, StatusBadge, PriorityBadge,
  EmptyState, PageLoader,
} from '@/components/shared/UI.jsx'
import { timeAgo, getPriorityDot } from '@/utils/index.js'
import NewTicketModal from '@/components/tickets/NewTicketModal.jsx'

export default function TicketsPage() {
  const [showNew, setShowNew] = useState(false)
  const { tickets, isLoading } = useTickets()

  return (
    <div>
      <PageHeader
        title="All Tickets"
        subtitle="Every ticket assigned to your department"
        action={
          <button
            onClick={() => setShowNew(true)}
            className="btn-ksg w-auto px-5 py-2.5 text-sm flex items-center gap-2"
          >
            <Plus size={16} /> New Ticket
          </button>
        }
      />

      <div className="bg-white rounded-2xl border border-[#e8dfc8]">
        {isLoading ? (
          <PageLoader />
        ) : tickets.length === 0 ? (
          <EmptyState
            icon={<Ticket size={24} />}
            title="No tickets yet"
            description="Tickets raised for your department will appear here."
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
                  <p className="text-sm font-medium text-ksg-brown truncate">
                    {ticket.title}
                  </p>
                  <p className="text-xs text-ksg-brown/40 mt-0.5">
                    {ticket.service?.name} · {ticket.campus?.name}
                  </p>
                </div>
                <p className="text-xs text-ksg-brown/40 flex-shrink-0">
                  {timeAgo(ticket.created_at)}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>

      {showNew && <NewTicketModal onClose={() => setShowNew(false)} />}
    </div>
  )
}
