import { useState }    from 'react'
import { useForm }     from 'react-hook-form'
import { ArrowRight, Eye, EyeOff, X, MessageSquare, CheckCircle } from 'lucide-react'
import { useAuth }      from '@/hooks/index.js'
import { useAuthStore } from '@/store/authStore.js'
import {
  FloatingInput, FloatingSelect,
  Spinner, Alert,
} from '@/components/shared/UI.jsx'
import { CAMPUSES, DEPARTMENTS } from '@/utils/index.js'
import { submitFeedback } from '@/api/feedback.api.js'

export default function HomePage() {
  const { isLoggedIn } = useAuthStore()
  const [drawer, setDrawer] = useState(null)

  function openDrawer(type) { setDrawer(type) }
  function closeDrawer()    { setDrawer(null) }

  return (
    <>
      <div className="min-h-screen flex flex-col bg-ksg-gradient">

        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-[#ede4d0]">
          <div className="w-full px-8 h-20 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src="/ksglogo.png" alt="Kenya School of Government" className="h-14 w-14 flex-shrink-0" />
              <div className="hidden sm:flex flex-col">
                <p className="text-base font-semibold text-ksg-brown leading-tight">
                  Kenya School of Government
                </p>
                <p className="text-xs text-ksg-brown/40 tracking-widest uppercase">
                  Empowering the Public Service
                </p>
              </div>
            </div>
            <span className="text-[11px] text-ksg-brown/40 hidden md:block border
                             border-[#ddd4bc] rounded-full px-3 py-1">
              Integrated Service Management System
            </span>
          </div>
        </header>

        <div className="flex-shrink-0">
          <div className="bg-ksg-brown px-10 py-32 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full
                            border-[40px] border-ksg-lime/10 pointer-events-none z-0" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full
                            border-[28px] border-white/5 pointer-events-none z-0" />
            <div className="relative z-10 flex flex-col items-center justify-center text-center">
              <h1 className="font-display text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6">
                Where Public Service<br />
                <span className="text-ksg-lime">Meets Excellence.</span>
              </h1>
              <div className="w-16 h-1 bg-ksg-lime rounded-full mb-6 opacity-80" />
              <p className="text-lg text-white/70 leading-relaxed max-w-2xl">
                Your gateway to world-class government training, campus services
                and professional development across five campuses, one seamless experience.
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 w-full px-6 py-2 flex flex-col justify-end">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <PortalCard
              title="Anonymous Feedback"
              desc="Have a complaint, suggestion, or compliment? Submit anonymously — no account needed, no personal data collected."
              cta="Submit feedback"
              onClick={() => openDrawer('feedback')}
              icon={
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-3 3v-3z" />
              }
            />
            <PortalCard
              title="Staff Portal"
              desc="KSG staff? Sign in with your organisational email to access your department dashboard and manage requests."
              cta="Staff sign in"
              onClick={() => openDrawer('staff')}
              icon={
                <>
                  <rect x="3" y="7" width="18" height="14" rx="2" strokeWidth={1.5}
                    strokeLinecap="round" fill="none" />
                  <path strokeLinecap="round" strokeWidth={1.5} d="M8 7V5a4 4 0 018 0v2" />
                  <circle cx="12" cy="13" r="2" fill="#7F622C" stroke="none" />
                  <path strokeLinecap="round" strokeWidth={1.5} d="M12 15v3" />
                </>
              }
            />
          </div>
        </div>

        <footer className="text-center py-5 text-xs text-ksg-brown/30 border-t border-[#ede4d0]">
          © {new Date().getFullYear()} Kenya School of Government · All rights reserved
        </footer>
      </div>

      {drawer && (
        <DrawerOverlay onClose={closeDrawer}>
          {drawer === 'feedback'
            ? <FeedbackPanel onClose={closeDrawer} />
            : <StaffPanel onClose={closeDrawer} />
          }
        </DrawerOverlay>
      )}
    </>
  )
}

function PortalCard({ title, desc, cta, onClick, icon }) {
  return (
    <button
      onClick={onClick}
      className="text-left bg-white/75 backdrop-blur border border-[rgba(203,211,0,0.3)]
                 rounded-2xl p-7 hover:border-ksg-brown hover:shadow-ksg-md
                 hover:-translate-y-1 transition-all group relative overflow-hidden w-full"
    >
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-ksg-lime scale-y-0
                      group-hover:scale-y-100 origin-bottom transition-transform rounded-l-2xl" />
      <div className="w-11 h-11 rounded-[14px] bg-ksg-brown-lt flex items-center
                      justify-center mb-4 group-hover:bg-ksg-lime/20 transition-colors">
        <svg viewBox="0 0 24 24" fill="none" stroke="#7F622C" className="w-5 h-5">{icon}</svg>
      </div>
      <h3 className="font-display text-xl font-semibold text-ksg-brown mb-2">{title}</h3>
      <p className="text-sm text-ksg-brown/50 leading-relaxed mb-5">{desc}</p>
      <span className="text-sm font-semibold text-ksg-brown flex items-center gap-1.5">
        {cta}
        <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
      </span>
    </button>
  )
}

function DrawerOverlay({ children, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-[22px] w-full max-w-[940px]
                      max-h-[90vh] overflow-y-auto shadow-ksg-lg flex flex-col">
        {children}
      </div>
    </div>
  )
}

function DrawerHeader({ title, subtitle, onClose }) {
  return (
    <div className="sticky top-0 z-10 flex items-center justify-between px-8 py-5
                    bg-ksg-brown rounded-t-[22px] flex-shrink-0">
      <div>
        <h2 className="font-display text-xl text-white font-semibold">{title}</h2>
        {subtitle && <p className="text-xs text-white/50 mt-0.5">{subtitle}</p>}
      </div>
      <button
        onClick={onClose}
        className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center
                   text-white hover:bg-white/25 transition-colors"
      >
        <X size={16} />
      </button>
    </div>
  )
}

const STAR_LABELS = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent']

function StarRating({ rating, onChange }) {
  const [hovered, setHovered] = useState(0)

  return (
    <div className="mb-4">
      <label className="block text-xs font-medium text-ksg-brown/60 mb-2">
        Rating <span className="text-ksg-brown/30">(optional)</span>
      </label>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(rating === star ? 0 : star)}
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            aria-label={`Rate ${star} out of 5`}
            className="text-2xl leading-none transition-transform hover:scale-110 focus:outline-none"
          >
            <span style={{
              color: star <= (hovered || rating) ? '#CBD300' : '#d6ccb4',
              transition: 'color 0.15s',
            }}>
              ★
            </span>
          </button>
        ))}
        {rating > 0 && (
          <>
            <span className="ml-2 text-xs text-ksg-brown/50 font-medium">
              {STAR_LABELS[rating]}
            </span>
            <button
              type="button"
              onClick={() => onChange(0)}
              className="ml-2 text-xs text-ksg-brown/30 hover:text-ksg-brown/60 underline"
            >
              Clear
            </button>
          </>
        )}
      </div>
    </div>
  )
}

function FeedbackPanel({ onClose }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)
  const [submitted, setSubmitted]     = useState(false)
  const [rating, setRating]           = useState(0)

  async function onSubmit(data) {
    setSubmitting(true)
    setSubmitError(null)
    try {
      const form = new FormData()
      form.append('subject',  data.subject)
      form.append('category', data.category)
      form.append('message',  data.message)
      if (data.campus_id)       form.append('campus_id', data.campus_id)
      if (rating > 0)           form.append('rating',    rating)
      if (data.attachment?.[0]) form.append('attachment', data.attachment[0])
      await submitFeedback(form)
      setSubmitted(true)
      reset()
      setRating(0)
    } catch {
      setSubmitError('Failed to submit. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <DrawerHeader title="Anonymous Feedback" subtitle="No personal data collected" onClose={onClose} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-7">

        <div className="bg-ksg-brown-lt rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-xl bg-ksg-brown/10 flex items-center justify-center mb-4">
              <MessageSquare size={20} className="text-ksg-brown" />
            </div>
            <h3 className="font-display text-lg font-semibold text-ksg-brown mb-2">
              Your voice matters.
            </h3>
            <p className="text-sm text-ksg-brown/50 leading-relaxed">
              Share a complaint, suggestion, or compliment about any KSG service.
              Your submission is completely anonymous; we collect no names, emails,
              or identifying information.
            </p>
          </div>
          <div className="mt-6 border border-[#e0d4ba] rounded-xl bg-white p-4 space-y-2">
            {['Complaint', 'Suggestion', 'Compliment'].map((c) => (
              <div key={c} className="flex items-center gap-2 text-sm text-ksg-brown/60">
                <span className="w-2 h-2 rounded-full bg-ksg-lime flex-shrink-0" />
                {c}
              </div>
            ))}
          </div>
        </div>

        <div>
          {submitted ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 py-10 text-center">
              <CheckCircle size={44} className="text-ksg-lime" />
              <h4 className="font-display text-lg font-semibold text-ksg-brown">
                Feedback submitted
              </h4>
              <p className="text-sm text-ksg-brown/50 max-w-xs">
                Thank you. Your message has been delivered anonymously to the KSG team.
              </p>
              <button onClick={() => setSubmitted(false)} className="btn-ksg mt-2">
                Submit another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              {submitError && <Alert type="error">{submitError}</Alert>}

              <FloatingSelect
                label="Category"
                error={errors.category?.message}
                {...register('category', { required: 'Select a category' })}
              >
                <option value="">Select category…</option>
                <option value="complaint">Complaint</option>
                <option value="suggestion">Suggestion</option>
                <option value="compliment">Compliment</option>
              </FloatingSelect>

              <FloatingSelect
                label="Campus (optional)"
                error={errors.campus_id?.message}
                {...register('campus_id')}
              >
                <option value="">Select campus…</option>
                {CAMPUSES.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </FloatingSelect>

              <FloatingInput
                label="Subject"
                error={errors.subject?.message}
                {...register('subject', {
                  required: 'Required',
                  maxLength: { value: 150, message: 'Max 150 characters' },
                })}
              />

              <FloatingInput
                label="Message"
                as="textarea"
                rows={4}
                error={errors.message?.message}
                {...register('message', {
                  required: 'Required',
                  maxLength: { value: 3000, message: 'Max 3000 characters' },
                })}
              />

              <StarRating rating={rating} onChange={setRating} />

              <div className="mb-4">
                <label className="block text-xs font-medium text-ksg-brown/60 mb-1">
                  Attachment{' '}
                  <span className="text-ksg-brown/30">(optional · PDF, image, DOCX · max 5 MB)</span>
                </label>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.docx"
                  className="block w-full text-sm text-ksg-brown/60
                             file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0
                             file:text-xs file:font-medium file:bg-ksg-brown-lt file:text-ksg-brown
                             hover:file:bg-ksg-lime/20 cursor-pointer"
                  {...register('attachment')}
                />
              </div>

              <button type="submit" disabled={submitting} className="btn-ksg mt-1">
                {submitting
                  ? <><Spinner size={16} className="text-white" /> Sending…</>
                  : <>Submit anonymously <ArrowRight size={15} /></>}
              </button>
            </form>
          )}
        </div>
      </div>
    </>
  )
}

function StaffPanel({ onClose }) {
  const [mode, setMode] = useState('login')

  return (
    <>
      <DrawerHeader title="Staff Portal" subtitle="Access your department dashboard" onClose={onClose} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-7">
        <div className="rounded-2xl overflow-hidden">
          <div className="bg-ksg-brown p-6">
            <h3 className="font-display text-xl text-white font-semibold mb-3">
              Built for the people who serve Kenya.
            </h3>
            <blockquote className="text-sm text-white/70 leading-relaxed italic
                                   border-l-[3px] border-ksg-lime pl-4 mb-4">
              &ldquo;Every request finds its desk. Every issue finds its owner.
              Every campus, connected.&rdquo;
            </blockquote>
            <p className="text-xs text-white/50 leading-relaxed">
              Sign in with your KSG organisational email. Your department determines
              your dashboard — automatically.
            </p>
          </div>
          <div className="bg-ksg-lime px-5 py-4 flex items-center gap-3">
            <div className="text-ksg-brown-dk text-xl">🔐</div>
            <div>
              <p className="text-xs font-semibold text-ksg-brown-dk">Secure department-level access</p>
              <p className="text-[11px] text-ksg-brown/70">Tickets route only to the right desk</p>
            </div>
          </div>
        </div>

        <div>
          <div className="flex bg-ksg-brown-lt rounded-xl p-1 mb-5">
            {['login', 'register'].map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 py-2 text-xs font-medium rounded-lg transition-all ${
                  mode === m
                    ? 'bg-white text-ksg-brown shadow-ksg-sm'
                    : 'text-ksg-brown/50 hover:text-ksg-brown'
                }`}
              >
                {m === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>
          {mode === 'login' ? <StaffLoginForm /> : <StaffRegisterForm />}
        </div>
      </div>
    </>
  )
}

function StaffLoginForm() {
  const [showPw, setShowPw]                               = useState(false)
  const { login, isLoggingIn, loginError }                = useAuth()
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = (data) => {
    login({ email: data.email, password: data.password })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {loginError && <Alert type="error">Invalid credentials. Please try again.</Alert>}
      <FloatingInput
        label="Organisational email (e.g. jane@ksg.ac.ke)"
        type="email"
        error={errors.email?.message}
        {...register('email', { required: 'Required' })}
      />
      <div className="relative">
        <FloatingInput
          label="Password"
          type={showPw ? 'text' : 'password'}
          error={errors.password?.message}
          {...register('password', { required: 'Required' })}
        />
        <button
          type="button"
          onClick={() => setShowPw(!showPw)}
          className="absolute right-4 top-[18px] text-ksg-brown/40 hover:text-ksg-brown"
        >
          {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
      <button type="submit" disabled={isLoggingIn} className="btn-ksg mt-2">
        {isLoggingIn
          ? <><Spinner size={16} className="text-white" /> Signing in…</>
          : <>Sign In <ArrowRight size={15} /></>}
      </button>
    </form>
  )
}

function StaffRegisterForm() {
  const { registerStaff, isRegisteringStaff, registerStaffError } = useAuth()
  const { register, handleSubmit, formState: { errors } }         = useForm()
  const [selectedDept, setSelectedDept]                           = useState(null)

  const dept = DEPARTMENTS.find((d) => d.id === Number(selectedDept))

  return (
    <form
      onSubmit={handleSubmit(registerStaff)}
      noValidate
      className="max-h-[50vh] overflow-y-auto pr-1"
    >
      {registerStaffError && <Alert type="error">Registration failed. Please try again.</Alert>}
      <div className="grid grid-cols-2 gap-3">
        <FloatingInput label="First name" error={errors.first_name?.message}
          {...register('first_name', { required: 'Required' })} />
        <FloatingInput label="Last name" error={errors.last_name?.message}
          {...register('last_name', { required: 'Required' })} />
      </div>
      <FloatingInput label="Organisational email" type="email" error={errors.email?.message}
        {...register('email', { required: 'Required' })} />
      <FloatingSelect label="Campus" error={errors.campus_id?.message}
        {...register('campus_id', { required: 'Required' })}>
        <option value="">Select campus…</option>
        {CAMPUSES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
      </FloatingSelect>
      <FloatingSelect
        label="Department"
        error={errors.department_id?.message}
        {...register('department_id', {
          required: 'Required',
          onChange: (e) => setSelectedDept(e.target.value),
        })}
      >
        <option value="">Select department…</option>
        {DEPARTMENTS.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
      </FloatingSelect>
      {dept?.sections?.length > 0 && (
        <FloatingSelect label="Section" {...register('section_id')}>
          <option value="">Select section… (optional)</option>
          {dept.sections.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </FloatingSelect>
      )}
      <div className="grid grid-cols-2 gap-3">
        <FloatingInput label="Password" type="password" error={errors.password?.message}
          {...register('password', { required: 'Required', minLength: { value: 8, message: 'Min 8 characters' } })} />
        <FloatingInput label="Confirm password" type="password" error={errors.password_confirmation?.message}
          {...register('password_confirmation', { required: 'Required' })} />
      </div>
      <p className="text-[11px] text-ksg-brown/40 -mt-2 mb-3 pl-1">
        Min. 8 characters · include a number and a symbol
      </p>
      <button type="submit" disabled={isRegisteringStaff} className="btn-ksg">
        {isRegisteringStaff
          ? <><Spinner size={16} className="text-white" /> Creating account…</>
          : <>Create Staff Account <ArrowRight size={15} /></>}
      </button>
    </form>
  )
}