import { useState }              from 'react'
import { useForm }               from 'react-hook-form'
import { useQuery }              from '@tanstack/react-query'
import { Search, Ticket }        from 'lucide-react'
import { getTicketByReference }  from '@/api/tickets.api.js'
import {
  FloatingInput, StatusBadge, PriorityBadge,
  PageHeader, EmptyState, Spinner, Alert,
} from '@/components/shared/UI.jsx'
import { formatDateTime, timeAgo } from '@/utils/index.js'

export default function TrackTicketPage() {
  const [reference, setReference] = useState('')
  const { register, handleSubmit, formState: { errors } } = useForm()

  const { data: ticket, isLoading, isError, isFetching } = useQuery({
    queryKey: ['track', reference],
    queryFn:  () => getTicketByReference(reference),
    enabled:  !!reference,
    retry:    false,
  })

  function onSearch({ ref }) {
    setReference(ref.trim().toUpperCase())
  }

  return (
    <div className="max-w-2xl mx-auto">
      <PageHeader
        title="Track your request"
        subtitle="Enter your ticket reference number to see the current status"
      />

      <form onSubmit={handleSubmit(onSearch)} className="flex gap-3 mb-8">
        <div className="flex-1">
          <FloatingInput
            label="Ticket reference (e.g. KSG-2025-00421)"
            error={errors.ref?.message}
            {...register('ref', { required: 'Enter your reference number' })}
          />
        </div>
        <button
          type="submit"
          className="btn-ksg w-auto px-6 flex-shrink-0 self-start mt-0"
          style={{ marginTop: 0, height: '52px' }}
        >
          {isFetching ? <Spinner size={16} className="text-white" /> : <Search size={18} />}
        </button>
      </form>

      {isError && (
        <Alert type="error">
          No ticket found with reference <strong>{reference}</strong>.
          Please check the reference and try again.
        </Alert>
      )}

      {ticket && (
        <div className="bg-white rounded-2xl border border-[#e8dfc8] overflow-hidden
                        shadow-ksg-sm">
          <div className="bg-ksg-brown px-6 py-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-white/50 font-mono mb-1">{ticket.reference}</p>
                <h2 className="font-display text-xl text-white font-semibold">
                  {ticket.title}
                </h2>
              </div>
              <StatusBadge status={ticket.status} />
            </div>
          </div>

          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Detail label="Service"     value={ticket.service?.name} />
              <Detail label="Campus"      value={ticket.campus?.name} />
              <Detail label="Department"  value={ticket.department?.name} />
              <Detail label="Priority"    value={<PriorityBadge priority={ticket.priority} />} />
              <Detail label="Raised"      value={formatDateTime(ticket.created_at)} />
              <Detail
                label="Last updated"
                value={timeAgo(ticket.updated_at)}
              />
            </div>

            {ticket.description && (
              <div className="pt-4 border-t border-[#f0ead8]">
                <p className="text-xs font-semibold text-ksg-brown/50 uppercase
                               tracking-wider mb-2">Description</p>
                <p className="text-sm text-ksg-brown/70 leading-relaxed">
                  {ticket.description}
                </p>
              </div>
            )}

            {ticket.comments?.length > 0 && (
              <div className="pt-4 border-t border-[#f0ead8]">
                <p className="text-xs font-semibold text-ksg-brown/50 uppercase
                               tracking-wider mb-3">Updates</p>
                <div className="space-y-3">
                  {ticket.comments.map((comment) => (
                    <div key={comment.id}
                      className="bg-ksg-brown-lt rounded-xl px-4 py-3">
                      <p className="text-sm text-ksg-brown/80">{comment.body}</p>
                      <p className="text-[11px] text-ksg-brown/40 mt-1">
                        {comment.user?.full_name} · {timeAgo(comment.created_at)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {!ticket && !isError && !isLoading && (
        <EmptyState
          icon={<Ticket size={24} />}
          title="No ticket loaded"
          description="Enter your reference number above to track your request status."
        />
      )}
    </div>
  )
}

function Detail({ label, value }) {
  return (
    <div>
      <p className="text-[11px] font-semibold text-ksg-brown/40 uppercase
                    tracking-wider mb-1">{label}</p>
      <div className="text-sm text-ksg-brown">{value ?? '—'}</div>
    </div>
  )
}
