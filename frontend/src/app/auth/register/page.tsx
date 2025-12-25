"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '@/contexts/auth-context';

export default function RegisterPage() {
  const router = useRouter();
  const { register, demoLogin } = useAuth();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await register({
        firstName,
        lastName,
        email,
        password,
        role: 'creator',
      });
      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#05060A] text-white">
      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-6 py-14">
        <div className="w-full max-w-md">
          <Link href="/" className="inline-flex items-center gap-3 text-sm text-white/70 hover:text-white">
            <span className="h-9 w-9 rounded-xl bg-white/10 ring-1 ring-white/15 grid place-items-center">
              <span className="h-4 w-4 rounded-md bg-gradient-to-br from-indigo-400 via-fuchsia-400 to-emerald-400" />
            </span>
            CreatorPay
          </Link>

          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur shadow-[0_40px_120px_rgba(0,0,0,0.6)]">
            <h1 className="text-2xl font-semibold">Create your account</h1>
            <p className="mt-2 text-sm text-white/70">Start selling with a premium storefront and checkout.</p>

            <form onSubmit={onSubmit} className="mt-6 grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">First name</span>
                  <input
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    autoComplete="given-name"
                    required
                    className="h-11 rounded-xl border border-white/10 bg-black/20 px-4 text-sm text-white placeholder:text-white/40 outline-none ring-0 transition focus:border-white/20"
                    placeholder="Horladefi"
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Last name</span>
                  <input
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    autoComplete="family-name"
                    required
                    className="h-11 rounded-xl border border-white/10 bg-black/20 px-4 text-sm text-white placeholder:text-white/40 outline-none ring-0 transition focus:border-white/20"
                    placeholder="Defi"
                  />
                </label>
              </div>

              <label className="grid gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Email</span>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  autoComplete="email"
                  required
                  className="h-11 rounded-xl border border-white/10 bg-black/20 px-4 text-sm text-white placeholder:text-white/40 outline-none ring-0 transition focus:border-white/20"
                  placeholder="you@domain.com"
                />
              </label>

              <label className="grid gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Password</span>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  autoComplete="new-password"
                  required
                  className="h-11 rounded-xl border border-white/10 bg-black/20 px-4 text-sm text-white placeholder:text-white/40 outline-none ring-0 transition focus:border-white/20"
                  placeholder="Create a strong password"
                />
              </label>

              {error ? <div className="text-sm text-red-300">{error}</div> : null}

              <button
                type="submit"
                disabled={isSubmitting}
                className="group mt-1 inline-flex h-11 items-center justify-center rounded-xl bg-white text-sm font-semibold text-black transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-70"
              >
                {isSubmitting ? 'Creating…' : 'Create account'}
                <span className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  demoLogin();
                  router.push('/dashboard');
                }}
                className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-sm font-semibold text-white/90 backdrop-blur transition hover:bg-white/10"
              >
                Continue with Demo
              </button>
            </form>

            <p className="mt-6 text-sm text-white/70">
              Already have an account? <Link className="text-white underline underline-offset-4" href="/auth/login">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}

