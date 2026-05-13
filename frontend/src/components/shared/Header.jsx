import { useState }           from 'react'
import { Link }               from 'react-router-dom'
import { LogOut, Menu, X, Bell } from 'lucide-react'
import { useAuthStore }       from '@/store/authStore.js'
import { useAuth }            from '@/hooks/index.js'

export default function Header({ variant = 'public' }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, isLoggedIn }        = useAuthStore()
  const { logout }                  = useAuth()

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-[#ede4d0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="w-9 h-9 bg-ksg-brown rounded-lg flex items-center justify-center
                            font-display text-ksg-lime font-bold text-sm select-none">
              KSG
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-ksg-brown leading-tight">
                Kenya School of Government
              </p>
              <p className="text-[10px] text-ksg-brown/50 tracking-widest uppercase">
                Empowering the Public Service
              </p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            {variant === 'public' && !isLoggedIn && (
              <>
                <Link
                  to="/"
                  className="text-sm text-ksg-brown/70 hover:text-ksg-brown px-3 py-2
                             rounded-lg hover:bg-ksg-brown-lt transition-colors"
                >
                  Home
                </Link>
                <Link
                  to="/auth/login"
                  className="text-sm font-medium text-white bg-ksg-brown hover:bg-ksg-brown-dk
                             px-5 py-2 rounded-full transition-colors shadow-ksg-sm"
                >
                  Sign In
                </Link>
              </>
            )}

            {isLoggedIn && user && (
              <>
                <button className="relative p-2 text-ksg-brown/60 hover:text-ksg-brown
                                   hover:bg-ksg-brown-lt rounded-lg transition-colors">
                  <Bell size={18} />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-ksg-lime
                                   rounded-full border-2 border-white" />
                </button>

                <div className="flex items-center gap-2 bg-ksg-brown-lt border
                                border-[#ddd4bc] rounded-full px-3 py-1.5">
                  <div className="w-6 h-6 rounded-full bg-ksg-brown flex items-center
                                  justify-center text-ksg-lime text-[10px] font-bold">
                    {user.first_name?.[0]}{user.last_name?.[0]}
                  </div>
                  <span className="text-xs font-medium text-ksg-brown">
                    {user.first_name}
                  </span>
                  {user.department && (
                    <span className="text-[10px] text-ksg-brown/50 hidden lg:block">
                      · {user.department.name}
                    </span>
                  )}
                </div>

                <button
                  onClick={logout}
                  className="flex items-center gap-1.5 text-sm text-ksg-brown/60
                             hover:text-ksg-brown hover:bg-ksg-brown-lt px-3 py-2
                             rounded-lg transition-colors"
                >
                  <LogOut size={15} />
                  <span className="hidden lg:inline">Sign out</span>
                </button>
              </>
            )}
          </nav>

          <button
            className="md:hidden p-2 text-ksg-brown/70 hover:text-ksg-brown
                       hover:bg-ksg-brown-lt rounded-lg transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#ede4d0] bg-white px-4 py-3 space-y-1">
          {isLoggedIn && user ? (
            <>
              <div className="flex items-center gap-3 px-3 py-2 mb-2">
                <div className="w-9 h-9 rounded-full bg-ksg-brown flex items-center
                                justify-center text-ksg-lime font-bold text-sm">
                  {user.first_name?.[0]}{user.last_name?.[0]}
                </div>
                <div>
                  <p className="text-sm font-medium text-ksg-brown">
                    {user.first_name} {user.last_name}
                  </p>
                  <p className="text-xs text-ksg-brown/50">{user.email}</p>
                </div>
              </div>
              <button
                onClick={() => { logout(); setMobileOpen(false) }}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm
                           text-ksg-brown/70 hover:bg-ksg-brown-lt rounded-lg transition-colors"
              >
                <LogOut size={15} /> Sign out
              </button>
            </>
          ) : (
            <Link
              to="/auth/login"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center text-sm font-medium text-white
                         bg-ksg-brown hover:bg-ksg-brown-dk px-4 py-3 rounded-xl transition-colors"
            >
              Sign In
            </Link>
          )}
        </div>
      )}
    </header>
  )
}
