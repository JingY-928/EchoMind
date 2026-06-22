import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PageCard } from '../components/PageCard'
import { ToyPet } from '../components/ToyPet'
import { ApiError } from '../lib/api'
import { login, register } from '../lib/auth'

type AuthPageProps = {
  mode: 'login' | 'register'
}

function summarizeResponse(text: string) {
  return text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 220)
}

function formatAuthError(error: unknown) {
  if (error instanceof ApiError) {
    const responseSummary = summarizeResponse(error.responseText)
    return responseSummary
      ? `${error.message} Response: ${responseSummary}`
      : `${error.message} Response body was empty.`
  }

  return error instanceof Error ? error.message : 'Something went wrong.'
}

export function AuthPage({ mode }: AuthPageProps) {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isLogin = mode === 'login'

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      if (isLogin) {
        await login(username, password)
      } else {
        await register(username, password)
      }
      navigate('/me')
    } catch (authError) {
      setError(formatAuthError(authError))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-5">
      <section className="relative overflow-hidden rounded-[32px] bg-[#a9c7d8] p-5 shadow-[0_24px_70px_rgba(34,37,46,.13)]">
        <div className="relative z-10 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#22252e]/64">
              {isLogin ? 'welcome back' : 'join the shelf'}
            </p>
            <h2 className="brand-display mt-2 text-5xl font-black leading-none text-[#22252e]">
              {isLogin ? 'Sign in softly.' : 'Create your EchoMind.'}
            </h2>
          </div>
          <ToyPet size="sm" mood={isLogin ? 'soft' : 'curious'} />
        </div>
      </section>

      <PageCard className="bg-[#fffaf1]/82">
        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm font-black uppercase tracking-[0.14em] text-[#706c66]">
              Username
            </span>
            <input
              className="mt-2 min-h-14 w-full rounded-[24px] border border-[#22252e]/10 bg-[#f1eee7] px-4 text-base font-bold text-[#22252e] outline-none"
              maxLength={24}
              minLength={3}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="tiny_mood"
              required
              value={username}
            />
          </label>

          <label className="block">
            <span className="text-sm font-black uppercase tracking-[0.14em] text-[#706c66]">
              Password
            </span>
            <input
              className="mt-2 min-h-14 w-full rounded-[24px] border border-[#22252e]/10 bg-[#f1eee7] px-4 text-base font-bold text-[#22252e] outline-none"
              minLength={6}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="at least 6 characters"
              required
              type="password"
              value={password}
            />
          </label>

          {error ? (
            <p className="rounded-[20px] bg-[#f28a5d]/20 px-4 py-3 text-sm font-bold text-[#22252e]">
              {error}
            </p>
          ) : null}

          <button
            className="soft-button w-full bg-[#22252e] text-[#fffaf1]"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? 'Please wait...' : isLogin ? 'Log in' : 'Create account'}
          </button>
        </form>

        <p className="mt-5 text-center text-sm font-bold text-[#706c66]">
          {isLogin ? 'New here?' : 'Already have an account?'}{' '}
          <Link className="text-[#22252e] underline decoration-[#f28a5d] decoration-2" to={isLogin ? '/register' : '/login'}>
            {isLogin ? 'Create an account' : 'Log in'}
          </Link>
        </p>
      </PageCard>
    </div>
  )
}
