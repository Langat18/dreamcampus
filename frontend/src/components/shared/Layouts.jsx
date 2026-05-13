import { Outlet } from 'react-router-dom'
import Header  from './Header.jsx'
import Sidebar from './Sidebar.jsx'

export function GuestLayout() {
  return (
    <div className="min-h-screen bg-ksg-gradient">
      <Header variant="public" />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <Outlet />
      </main>
    </div>
  )
}

export function StaffLayout() {
  return (
    <div className="flex min-h-screen bg-[#faf8f4]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header variant="staff" />
        <main className="flex-1 p-6 lg:p-8 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export function ManagementLayout() {
  return (
    <div className="flex min-h-screen bg-[#faf8f4]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header variant="management" />
        <main className="flex-1 p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
