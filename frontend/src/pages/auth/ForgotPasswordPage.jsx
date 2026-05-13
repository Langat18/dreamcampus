import { useState }           from 'react'
import { Link }               from 'react-router-dom'
import { useForm }            from 'react-hook-form'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useMutation }        from '@tanstack/react-query'
import { forgotPassword }     from '@/api/auth.api.js'
import { FloatingInput, Spinner, Alert } from '@/components/shared/UI.jsx'

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false)

  const { mutate, isPending, isError } = useMutation({
    mutationFn: ({ email }) => forgotPassword(email),
    onSuccess:  () => setSent(true),
  })

  const { register, handleSubmit, formState: { errors } } = useForm()

  return (
    <div className="min-h-screen bg-ksg-gradient flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 bg-ksg-brown rounded-2xl flex items-center justify-center
                          font-display text-ksg-lime text-2xl font-bold shadow-ksg-md mb-4">
            KSG
          </div>
          <h1 className="font-display text-3xl font-bold text-ksg-brown">Reset password</h1>
          <p className="text-sm text-ksg-brown/50 mt-1">
            We&apos;ll send a reset link to your email
          </p>
        </div>

        <div className="bg-white/85 backdrop-blur-sm rounded-3xl border border-[#e8dfc8]
                        shadow-ksg-md p-8">
          {sent ? (
            <div className="text-center py-4">
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center
                              justify-center mx-auto mb-4 text-green-600 text-xl font-bold">
                ✓
              </div>
              <h3 className="font-semibold text-ksg-brown mb-2">Check your inbox</h3>
              <p className="text-sm text-ksg-brown/50 leading-relaxed">
                If that email exists in our system, a reset link has been sent.
              </p>
              <Link
                to="/auth/login"
                className="inline-flex items-center gap-2 mt-6 text-sm
                           font-medium text-ksg-brown hover:underline"
              >
                <ArrowLeft size={14} /> Back to sign in
              </Link>
            </div>
          ) : (
            <>
              {isError && (
                <Alert type="error">Something went wrong. Please try again.</Alert>
              )}
              <form onSubmit={handleSubmit(mutate)} noValidate>
                <FloatingInput
                  label="Your email address"
                  type="email"
                  error={errors.email?.message}
                  {...register('email', {
                    required: 'Email is required',
                    pattern: { value: /\S+@\S+\.\S+/, message: 'Enter a valid email' },
                  })}
                />
                <button
                  type="submit"
                  disabled={isPending}
                  className="btn-ksg mt-4"
                >
                  {isPending
                    ? <><Spinner size={16} className="text-white" /> Sending…</>
                    : <>Send reset link <ArrowRight size={16} /></>
                  }
                </button>
              </form>
              <Link
                to="/auth/login"
                className="flex items-center justify-center gap-1.5 mt-5 text-sm
                           text-ksg-brown/50 hover:text-ksg-brown transition-colors"
              >
                <ArrowLeft size={14} /> Back to sign in
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
