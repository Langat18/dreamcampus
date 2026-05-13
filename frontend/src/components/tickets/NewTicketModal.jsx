import { useForm }          from 'react-hook-form'
import { X, ArrowRight }   from 'lucide-react'
import { useTickets }      from '@/hooks/index.js'
import { useAuthStore }    from '@/store/authStore.js'
import {
  FloatingInput, FloatingSelect,
  FloatingTextarea, Spinner,
} from '@/components/shared/UI.jsx'
import { CAMPUSES, TICKET_PRIORITIES, SERVICES } from '@/utils/index.js'

export default function NewTicketModal({ onClose }) {
  const { campusId }                    = useAuthStore()
  const { createTicket, isCreating }    = useTickets()

  const {
    register, handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      campus_id: campusId ?? '',
      priority:  'normal',
    },
  })

  function onSubmit(data) {
    createTicket(data, { onSuccess: onClose })
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-ksg-lg
                      max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-7 py-5 border-b
                        border-[#ede4d0] sticky top-0 bg-white rounded-t-3xl z-10">
          <div>
            <h2 className="font-display text-xl font-bold text-ksg-brown">Raise a ticket</h2>
            <p className="text-xs text-ksg-brown/50 mt-0.5">
              Routed automatically to the relevant department
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-ksg-brown-lt flex items-center
                       justify-center text-ksg-brown/60 hover:text-ksg-brown transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="p-7 space-y-1">

          <FloatingInput
            label="Ticket title"
            error={errors.title?.message}
            {...register('title', {
              required: 'Title is required',
              minLength: { value: 5, message: 'At least 5 characters' },
            })}
          />

          <FloatingTextarea
            label="Description"
            rows={4}
            error={errors.description?.message}
            {...register('description', {
              required: 'Description is required',
              minLength: { value: 20, message: 'At least 20 characters' },
            })}
          />

          <FloatingSelect
            label="Service"
            error={errors.service_id?.message}
            {...register('service_id', { required: 'Select a service' })}
          >
            <option value="">Select service…</option>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </FloatingSelect>

          <div className="grid grid-cols-2 gap-3">
            <FloatingSelect
              label="Campus"
              error={errors.campus_id?.message}
              {...register('campus_id', { required: 'Select a campus' })}
            >
              <option value="">Select campus…</option>
              {CAMPUSES.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </FloatingSelect>

            <FloatingSelect
              label="Priority"
              {...register('priority')}
            >
              {TICKET_PRIORITIES.map((p) => (
                <option key={p} value={p} className="capitalize">{p}</option>
              ))}
            </FloatingSelect>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isCreating}
              className="btn-ksg"
            >
              {isCreating
                ? <><Spinner size={16} className="text-white" /> Submitting…</>
                : <>Submit ticket <ArrowRight size={16} /></>
              }
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
