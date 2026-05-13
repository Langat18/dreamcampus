import { Link }          from 'react-router-dom'
import { useAuthStore } from '@/store/authStore.js'
import { getRoleDashboard } from '@/utils/index.js'

export default function ForbiddenPage() {
  const { role } = useAuthStore()
  const home      = role ? getRoleDashboard(role) : '/'

  return (
    <div className="min-h-screen bg-ksg-gradient flex items-center justify-center px-4">
      <div className="text-center">
        <div className="font-display text-[120px] font-black text-ksg-brown/10
                        leading-none select-none">
          403
        </div>
        <h1 className="font-display text-2xl font-bold text-ksg-brown -mt-4 mb-3">
          Access denied
        </h1>
        <p className="text-sm text-ksg-brown/50 mb-8 max-w-xs mx-auto">
          You don&apos;t have permission to view this page. Contact your system administrator
          if you think this is a mistake.
        </p>
        <Link to={home} className="btn-ksg w-auto px-8 inline-flex">
          Back to my dashboard
        </Link>
      </div>
    </div>
  )
}
