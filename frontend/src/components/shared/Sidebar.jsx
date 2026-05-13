import { NavLink }         from 'react-router-dom'
import {
  LayoutDashboard, Ticket, User,
  BarChart3, MapPin, Users, ChevronRight,
} from 'lucide-react'
import { useAuthStore, useIsManagement } from '@/store/authStore.js'
import { cn } from '@/utils/index.js'

const staffLinks = [
  { label: 'Dashboard', to: '/staff/dashboard', icon: <LayoutDashboard size={18} /> },
  { label: 'Tickets',   to: '/staff/tickets',   icon: <Ticket          size={18} /> },
  { label: 'Profile',   to: '/staff/profile',   icon: <User            size={18} /> },
]

const mgmtLinks = [
  { label: 'Overview',  to: '/management/overview', icon: <BarChart3 size={18} /> },
  { label: 'Reports',   to: '/management/reports',  icon: <BarChart3 size={18} /> },
  { label: 'Campuses',  to: '/management/campus',   icon: <MapPin    size={18} /> },
  { label: 'Users',     to: '/management/users',    icon: <Users     size={18} /> },
]

export default function Sidebar() {
  const { user }     = useAuthStore()
  const isManagement = useIsManagement()

  return (
    <aside className="hidden lg:flex flex-col w-60 min-h-screen bg-white
                      border-r border-[#ede4d0] flex-shrink-0">
      <div className="p-5 border-b border-[#ede4d0]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-ksg-brown flex items-center
                          justify-center text-ksg-lime font-bold text-sm flex-shrink-0">
            {user?.first_name?.[0]}{user?.last_name?.[0]}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ksg-brown truncate">
              {user?.first_name} {user?.last_name}
            </p>
            <p className="text-[11px] text-ksg-brown/50 truncate">
              {user?.department?.name}
            </p>
          </div>
        </div>

        {user?.campus && (
          <div className="mt-3 flex items-center gap-1.5 bg-ksg-brown-lt
                          rounded-lg px-3 py-1.5">
            <MapPin size={11} className="text-ksg-brown/50 flex-shrink-0" />
            <span className="text-[11px] text-ksg-brown/70 truncate">
              {user.campus.name}
            </span>
            {user.campus.is_hq && (
              <span className="ml-auto text-[9px] bg-ksg-lime/20 text-ksg-lime-dk
                               px-1.5 py-0.5 rounded-full font-medium flex-shrink-0">
                HQ
              </span>
            )}
          </div>
        )}
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {isManagement && (
          <p className="text-[10px] font-semibold text-ksg-brown/40 uppercase
                        tracking-widest px-3 pt-2 pb-1">
            Staff
          </p>
        )}

        {staffLinks.map((link) => (
          <SidebarLink key={link.to} {...link} />
        ))}

        {isManagement && (
          <>
            <p className="text-[10px] font-semibold text-ksg-brown/40 uppercase
                          tracking-widest px-3 pt-4 pb-1">
              Management
            </p>
            {mgmtLinks.map((link) => (
              <SidebarLink key={link.to} {...link} />
            ))}
          </>
        )}
      </nav>

      <div className="p-4 border-t border-[#ede4d0]">
        <p className="text-[10px] text-ksg-brown/30 text-center">KSG IMS · v1.0.0</p>
      </div>
    </aside>
  )
}

function SidebarLink({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all group',
          isActive
            ? 'bg-ksg-brown text-white font-medium shadow-ksg-sm'
            : 'text-ksg-brown/70 hover:bg-ksg-brown-lt hover:text-ksg-brown'
        )
      }
    >
      <span className="flex-shrink-0">{icon}</span>
      <span className="flex-1">{label}</span>
      <ChevronRight
        size={14}
        className="opacity-0 group-hover:opacity-40 transition-opacity"
      />
    </NavLink>
  )
}
