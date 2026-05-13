import { createBrowserRouter, Navigate } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute.jsx'

import { StaffLayout, ManagementLayout } from '@/components/shared/Layouts.jsx'

import LoginPage          from '@/pages/auth/LoginPage.jsx'
import ForgotPasswordPage from '@/pages/auth/ForgotPasswordPage.jsx'

import HomePage        from '@/pages/guest/HomePage.jsx'
import TrackTicketPage from '@/pages/guest/TrackTicketPage.jsx'

import DashboardPage    from '@/pages/staff/DashboardPage.jsx'
import TicketsPage      from '@/pages/staff/TicketsPage.jsx'
import TicketDetailPage from '@/pages/staff/TicketDetailPage.jsx'
import ProfilePage      from '@/pages/staff/ProfilePage.jsx'

import OverviewPage     from '@/pages/management/OverviewPage.jsx'
import ReportsPage      from '@/pages/management/ReportsPage.jsx'
import CampusDetailPage from '@/pages/management/CampusDetailPage.jsx'
import UsersPage        from '@/pages/management/UsersPage.jsx'

import NotFoundPage  from '@/pages/NotFoundPage.jsx'
import ForbiddenPage from '@/pages/ForbiddenPage.jsx'

export const router = createBrowserRouter([

  { path: '/', element: <HomePage /> },

  {
    path: '/auth',
    children: [
      { path: 'login',           element: <LoginPage /> },
      { path: 'forgot-password', element: <ForgotPasswordPage /> },
      { index: true,             element: <Navigate to="login" replace /> },
    ],
  },

  {
    path: '/guest',
    children: [
      { path: 'track', element: <TrackTicketPage /> },
      { index: true,   element: <Navigate to="track" replace /> },
    ],
  },

  {
    path: '/staff',
    element: (
      <ProtectedRoute allowedRoles={['staff', 'dept_head', 'campus_admin', 'super_admin']}>
        <StaffLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: 'dashboard',   element: <DashboardPage /> },
      { path: 'tickets',     element: <TicketsPage /> },
      { path: 'tickets/:id', element: <TicketDetailPage /> },
      { path: 'profile',     element: <ProfilePage /> },
      { index: true,         element: <Navigate to="dashboard" replace /> },
    ],
  },

  {
    path: '/management',
    element: (
      <ProtectedRoute allowedRoles={['campus_admin', 'super_admin']}>
        <ManagementLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: 'overview',   element: <OverviewPage /> },
      { path: 'reports',    element: <ReportsPage /> },
      { path: 'campus/:id', element: <CampusDetailPage /> },
      { path: 'users',      element: <UsersPage /> },
      { index: true,        element: <Navigate to="overview" replace /> },
    ],
  },

  { path: '/403', element: <ForbiddenPage /> },
  { path: '*',    element: <NotFoundPage /> },
])