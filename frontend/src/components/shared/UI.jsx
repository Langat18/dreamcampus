import { forwardRef }             from 'react'
import { Loader2 }               from 'lucide-react'
import { cn, getStatusColor, getPriorityColor } from '@/utils/index.js'

export function StatusBadge({ status, className }) {
  return (
    <span className={cn(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px]',
      'font-medium border capitalize',
      getStatusColor(status),
      className
    )}>
      {status.replace('_', ' ')}
    </span>
  )
}

export function PriorityBadge({ priority, className }) {
  return (
    <span className={cn(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px]',
      'font-medium capitalize',
      getPriorityColor(priority),
      className
    )}>
      {priority}
    </span>
  )
}

export const FloatingInput = forwardRef(function FloatingInput(
  { label, error, wrapClass, ...props }, ref
) {
  return (
    <div className={cn('fl-group', wrapClass)}>
      <input ref={ref} placeholder=" " {...props} />
      <label>{label}</label>
      {error && <p className="fl-error">{error}</p>}
    </div>
  )
})

export const FloatingSelect = forwardRef(function FloatingSelect(
  { label, error, wrapClass, children, ...props }, ref
) {
  return (
    <div className={cn('fl-group filled', wrapClass)}>
      <select ref={ref} {...props}>
        {children}
      </select>
      <label>{label}</label>
      {error && <p className="fl-error">{error}</p>}
    </div>
  )
})

export const FloatingTextarea = forwardRef(function FloatingTextarea(
  { label, error, wrapClass, rows = 4, ...props }, ref
) {
  return (
    <div className={cn('fl-group', wrapClass)}>
      <textarea ref={ref} placeholder=" " rows={rows} {...props} />
      <label>{label}</label>
      {error && <p className="fl-error">{error}</p>}
    </div>
  )
})

export function Spinner({ size = 20, className }) {
  return (
    <Loader2
      size={size}
      className={cn('animate-spin text-ksg-brown', className)}
    />
  )
}

export function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <Spinner size={32} />
    </div>
  )
}

export function EmptyState({ title, description, action, icon }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {icon && (
        <div className="w-14 h-14 rounded-2xl bg-ksg-brown-lt flex items-center
                        justify-center mb-4 text-ksg-brown/40">
          {icon}
        </div>
      )}
      <h3 className="text-base font-semibold text-ksg-brown mb-2">{title}</h3>
      <p className="text-sm text-ksg-brown/50 max-w-sm leading-relaxed mb-6">
        {description}
      </p>
      {action}
    </div>
  )
}

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-start justify-between mb-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-ksg-brown">{title}</h1>
        {subtitle && (
          <p className="text-sm text-ksg-brown/50 mt-1">{subtitle}</p>
        )}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}

export function MetricCard({ label, value, sub, accent = false }) {
  return (
    <div className={cn(
      'rounded-2xl p-5 border',
      accent
        ? 'bg-ksg-brown border-ksg-brown'
        : 'bg-white border-[#e8dfc8]'
    )}>
      <p className={cn(
        'text-xs font-medium uppercase tracking-wider mb-1',
        accent ? 'text-white/60' : 'text-ksg-brown/50'
      )}>
        {label}
      </p>
      <p className={cn(
        'font-display text-3xl font-bold',
        accent ? 'text-ksg-lime' : 'text-ksg-brown'
      )}>
        {value}
      </p>
      {sub && (
        <p className={cn('text-xs mt-1', accent ? 'text-white/50' : 'text-ksg-brown/40')}>
          {sub}
        </p>
      )}
    </div>
  )
}

export function Alert({ type = 'error', children }) {
  const styles = {
    error:   'bg-red-50 border-red-200 text-red-600',
    warning: 'bg-amber-50 border-amber-200 text-amber-700',
    success: 'bg-green-50 border-green-200 text-green-700',
    info:    'bg-blue-50 border-blue-200 text-blue-700',
  }
  return (
    <div className={cn(
      'rounded-xl border px-4 py-3 text-sm mb-5',
      styles[type]
    )}>
      {children}
    </div>
  )
}
