import { useState }              from 'react'
import { Link, useLocation }     from 'react-router-dom'
import { useForm }               from 'react-hook-form'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'
import { useAuth }               from '@/hooks/index.js'
import { FloatingInput, Spinner, Alert } from '@/components/shared/UI.jsx'

export default function LoginPage() {
  const [showPw, setShowPw]  = useState(false)
  const location              = useLocation()
  const { login, isLoggingIn, loginError } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const from = location.state?.from?.pathname

  return (
    <div className="min-h-screen bg-ksg-gradient flex items-center justify-center px-4 py-12">
      <div className="fixed top-16 left-8 grid grid-cols-6 gap-2 opacity-25 pointer-events-none">
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} className="w-1.5 h-1.5 rounded-full bg-ksg-lime block" />
        ))}
      </div>
      <div className="fixed bottom-16 right-8 grid grid-cols-8 gap-2 opacity-20 pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <span key={i} className="w-1.5 h-1.5 rounded-full bg-ksg-lime block" />
        ))}
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 bg-ksg-brown rounded-2xl flex items-center justify-center
                          font-display text-ksg-lime text-2xl font-bold shadow-ksg-md mb-4">
            KSG
          </div>
          <h1 className="font-display text-3xl font-bold text-ksg-brown">Welcome back</h1>
          <p className="text-sm text-ksg-brown/50 mt-1">Sign in to your KSG account</p>
        </div>

        <div className="bg-white/85 backdrop-blur-sm rounded-3xl border border-[#e8dfc8]
                        shadow-ksg-md p-8">

          {from && (
            <Alert type="warning">Please sign in to continue.</Alert>
          )}

          {loginError && (
            <Alert type="error">Invalid email or password. Please try again.</Alert>
          )}

          <form onSubmit={handleSubmit(login)} noValidate className="space-y-1">

            <FloatingInput
              label="Organisational / personal email"
              type="email"
              autoComplete="email"
              error={errors.email?.message}
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /\S+@\S+\.\S+/, message: 'Enter a valid email' },
              })}
            />

            <div className="relative">
              <FloatingInput
                label="Password"
                type={showPw ? 'text' : 'password'}
                autoComplete="current-password"
                error={errors.password?.message}
                {...register('password', {
                  required: 'Password is required',
                  minLength: { value: 8, message: 'Minimum 8 characters' },
                })}
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-4 top-[18px] text-ksg-brown/40
                           hover:text-ksg-brown transition-colors"
              >
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <div className="flex justify-end pb-2">
              <Link
                to="/auth/forgot-password"
                className="text-xs text-ksg-brown/60 hover:text-ksg-brown transition-colors"
              >
                Forgot your password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="btn-ksg"
            >
              {isLoggingIn
                ? <><Spinner size={16} className="text-white" /> Signing in…</>
                : <>Sign In <ArrowRight size={16} /></>
              }
            </button>
          </form>

          <p className="text-center text-sm text-ksg-brown/50 mt-6">
            Don&apos;t have an account?{' '}
            <Link to="/" className="text-ksg-brown font-semibold hover:underline">
              Register on the homepage
            </Link>
          </p>
        </div>

        <p className="text-center text-xs text-ksg-brown/30 mt-6">
          © {new Date().getFullYear()} Kenya School of Government
        </p>
      </div>
    </div>
  )
}
