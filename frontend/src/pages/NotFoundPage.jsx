import { Link }          from 'react-router-dom'
import { useAuthStore } from '@/store/authStore.js'
import { getRoleDashboard } from '@/utils/index.js'

export default function NotFoundPage() {
  const { role } = useAuthStore()
  const home      = role ? getRoleDashboard(role) : '/'

  return (
    <div className="min-h-screen bg-ksg-gradient flex items-center justify-center px-4">
      <div className="text-center">
        <div className="font-display text-[120px] font-black text-ksg-brown/10
                        leading-none select-none">
          404
        </div>
        <h1 className="font-display text-2xl font-bold text-ksg-brown -mt-4 mb-3">
          Page not found
        </h1>
        <p className="text-sm text-ksg-brown/50 mb-8 max-w-xs mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link to={home} className="btn-ksg w-auto px-8 inline-flex">
          Go home
        </Link>
      </div>
    </div>
  )
}
