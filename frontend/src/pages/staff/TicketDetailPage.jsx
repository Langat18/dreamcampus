import { useState }             from 'react'
import { useParams, Link }      from 'react-router-dom'
import { useForm }              from 'react-hook-form'
import { ArrowLeft, Send }      from 'lucide-react'
import { useTicket, useTickets } from '@/hooks/index.js'
import { useRealtimeTicket }    from '@/hooks/index.js'
import {
  PageLoader, StatusBadge, PriorityBadge,
  FloatingSelect, Spinner,
} from '@/components/shared/UI.jsx'
import { formatDateTime, timeAgo, TICKET_PRIORITIES } from '@/utils/index.js'

export default function TicketDetailPage() {
  const { id }                         = useParams()
  const { data: ticket, isLoading }    = useTicket(Number(id))
  const { updateStatus, addComment, isCreating } = useTickets()

  useRealtimeTicket(Number(id))

  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  function onComment({ body }) {
    addComment(
      { id: Number(id), body },
      { onSuccess: () => reset() }
    )
  }

  if (isLoading) return <PageLoader />
  if (!ticket)   return <p className="p-8 text-ksg-brown/50">Ticket not found.</p>

  return (
    <div className="max-w-3xl">
      <Link
        to="/staff/tickets"
        className="flex items-center gap-2 text-sm text-ksg-brown/50
                   hover:text-ksg-brown mb-6 transition-colors"
      >
        <ArrowLeft size={14} /> Back to tickets
      </Link>

      {/* Header card */}
      <div className="bg-ksg-brown rounded-2xl p-6 mb-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <p className="text-xs text-white/40 font-mono mb-1">{ticket.reference}</p>
            <h1 className="font-display text-2xl text-white font-bold">{ticket.title}</h1>
          </div>
          <StatusBadge status={ticket.status} />
        </div>
        <div className="flex gap-3 flex-wrap">
          <PriorityBadge priority={ticket.priority} />
          <span className="text-xs text-white/50">{ticket.service?.name}</span>
          <span className="text-xs text-white/50">·</span>
          <span className="text-xs text-white/50">{ticket.campus?.name}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white rounded-2xl border border-[#e8dfc8] p-5">
            <p className="text-xs font-semibold text-ksg-brown/50 uppercase
                          tracking-wider mb-3">Description</p>
            <p className="text-sm text-ksg-brown/70 leading-relaxed">
              {ticket.description}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-[#e8dfc8] p-5">
            <p className="text-xs font-semibold text-ksg-brown/50 uppercase
                          tracking-wider mb-4">
              Updates ({ticket.comments?.length ?? 0})
            </p>

            {ticket.comments?.length > 0 ? (
              <div className="space-y-3 mb-5">
                {ticket.comments.map((c) => (
                  <div key={c.id} className="bg-ksg-brown-lt rounded-xl px-4 py-3">
                    <p className="text-sm text-ksg-brown/80">{c.body}</p>
                    <p className="text-[11px] text-ksg-brown/40 mt-1">
                      {c.user?.full_name} · {timeAgo(c.created_at)}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-ksg-brown/30 mb-4">No updates yet.</p>
            )}

            <form onSubmit={handleSubmit(onComment)} className="flex gap-3">
              <input
                placeholder="Add an update…"
                className="flex-1 px-4 py-2.5 text-sm border border-[#ddd4bc]
                           rounded-xl bg-ksg-brown-lt text-ksg-brown outline-none
                           focus:border-ksg-brown transition-colors"
                {...register('body', { required: true })}
              />
              <button
                type="submit"
                disabled={isCreating}
                className="btn-ksg w-auto px-4 py-2.5"
              >
                {isCreating ? <Spinner size={15} className="text-white" /> : <Send size={15} />}
              </button>
            </form>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-[#e8dfc8] p-5">
            <p className="text-xs font-semibold text-ksg-brown/50 uppercase
                          tracking-wider mb-3">Update status</p>
            <select
              defaultValue={ticket.status}
              onChange={(e) => updateStatus({ id: ticket.id, status: e.target.value })}
              className="w-full px-3 py-2.5 text-sm border border-[#ddd4bc] rounded-xl
                         bg-ksg-brown-lt text-ksg-brown outline-none
                         focus:border-ksg-brown transition-colors appearance-none"
            >
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </div>

          <div className="bg-white rounded-2xl border border-[#e8dfc8] p-5 space-y-3">
            <p className="text-xs font-semibold text-ksg-brown/50 uppercase tracking-wider">
              Details
            </p>
            <Detail label="Raised by"   value={ticket.raised_by?.full_name} />
            <Detail label="Assigned to" value={ticket.assigned_to?.full_name ?? 'Unassigned'} />
            <Detail label="Department"  value={ticket.department?.name} />
            <Detail label="Created"     value={formatDateTime(ticket.created_at)} />
            {ticket.resolved_at && (
              <Detail label="Resolved" value={formatDateTime(ticket.resolved_at)} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function Detail({ label, value }) {
  return (
    <div>
      <p className="text-[10px] text-ksg-brown/40 uppercase tracking-wider mb-0.5">
        {label}
      </p>
      <p className="text-sm text-ksg-brown">{value ?? '—'}</p>
    </div>
  )
}
