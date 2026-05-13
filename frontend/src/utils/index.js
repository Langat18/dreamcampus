import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, formatDistanceToNow, parseISO } from 'date-fns'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatDate(date) {
  return format(parseISO(date), 'dd MMM yyyy')
}

export function formatDateTime(date) {
  return format(parseISO(date), 'dd MMM yyyy, HH:mm')
}

export function timeAgo(date) {
  return formatDistanceToNow(parseISO(date), { addSuffix: true })
}

export function getRoleDashboard(role) {
  const map = {
    super_admin:  '/management/overview',
    campus_admin: '/management/overview',
    dept_head:    '/staff/dashboard',
    staff:        '/staff/dashboard',
  }
  return map[role] ?? '/staff/dashboard'
}

export function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'morning'
  if (h < 17) return 'afternoon'
  return 'evening'
}

export function getStatusLabel(status) {
  const map = {
    open:        'Open',
    in_progress: 'In Progress',
    resolved:    'Resolved',
    closed:      'Closed',
  }
  return map[status] ?? status
}

export function getStatusColor(status) {
  const map = {
    open:        'bg-blue-50 text-blue-700 border-blue-200',
    in_progress: 'bg-amber-50 text-amber-700 border-amber-200',
    resolved:    'bg-green-50 text-green-700 border-green-200',
    closed:      'bg-gray-100 text-gray-600 border-gray-200',
  }
  return map[status] ?? 'bg-gray-100 text-gray-600'
}

export function getPriorityColor(priority) {
  const map = {
    low:    'bg-gray-100 text-gray-600',
    normal: 'bg-blue-50 text-blue-700',
    high:   'bg-orange-50 text-orange-700',
    urgent: 'bg-red-50 text-red-700',
  }
  return map[priority] ?? 'bg-gray-100 text-gray-600'
}

export function getPriorityDot(priority) {
  const map = {
    urgent: 'bg-red-500',
    high:   'bg-orange-400',
    normal: 'bg-blue-400',
    low:    'bg-gray-300',
  }
  return map[priority] ?? 'bg-gray-300'
}

export const CAMPUSES = [
  { id: 'nairobi',  name: 'Nairobi (Headquarters)', is_hq: true  },
  { id: 'mombasa',  name: 'Mombasa Campus',          is_hq: false },
  { id: 'embu',     name: 'Embu Campus',             is_hq: false },
  { id: 'matuga',   name: 'Matuga Campus',           is_hq: false },
  { id: 'baringo',  name: 'Baringo Campus',          is_hq: false },
]

export const DEPARTMENTS = [
  { id: 1, name: 'ICT Department',                    slug: 'ict',         sections: [] },
  { id: 2, name: 'Hospitality Department',            slug: 'hospitality', sections: [{ id: 1, name: 'Housekeeping' }, { id: 2, name: 'Customer Service' }, { id: 3, name: 'Catering' }] },
  { id: 3, name: 'Research & Consultancy',            slug: 'research',    sections: [] },
  { id: 4, name: 'Training & Business Development',   slug: 'training',    sections: [{ id: 4, name: 'Library' }, { id: 5, name: 'Admissions' }, { id: 6, name: 'Training' }, { id: 7, name: 'Examinations' }] },
  { id: 5, name: 'Finance & Accounting',              slug: 'finance',     sections: [] },
  { id: 6, name: 'Administration & Support Services', slug: 'admin',       sections: [{ id: 8, name: 'Maintenance' }, { id: 9, name: 'Security' }, { id: 10, name: 'Corporate Communication' }] },
]

export const TICKET_PRIORITIES = ['low', 'normal', 'high', 'urgent']

export const SERVICES = [
  { id: 1, name: 'Training & Courses',     dept_slug: 'training',    tag: 'Enrolment' },
  { id: 2, name: 'Accommodation',          dept_slug: 'hospitality', tag: 'Booking'   },
  { id: 3, name: 'Conference & Events',    dept_slug: 'admin',       tag: 'Rooms'     },
  { id: 5, name: 'Research & Consultancy', dept_slug: 'research',    tag: 'Advisory'  },
  { id: 6, name: 'ICT Support',            dept_slug: 'ict',         tag: 'Support'   },
]