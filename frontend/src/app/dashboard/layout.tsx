'use client'

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { RequireAuth } from '@/components/require-auth';
import { useAuth } from '@/contexts/auth-context';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, logout } = useAuth();

  const onLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <RequireAuth>
      <div className="min-h-screen bg-[#05060A] text-white">
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/25 via-fuchsia-500/20 to-emerald-500/20 blur-3xl" />
          <div className="absolute bottom-[-260px] left-[-140px] h-[520px] w-[520px] rounded-full bg-indigo-500/15 blur-3xl" />
        </div>

        <header className="sticky top-0 z-10 border-b border-white/10 bg-[#05060A]/70 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <Link href="/" className="inline-flex items-center gap-3">
                <span className="h-9 w-9 rounded-xl bg-white/10 ring-1 ring-white/15 grid place-items-center">
                  <span className="h-4 w-4 rounded-md bg-gradient-to-br from-indigo-400 via-fuchsia-400 to-emerald-400" />
                </span>
                <span className="text-sm font-semibold tracking-wide">CreatorPay</span>
              </Link>

              <nav className="hidden items-center gap-2 sm:flex">
                <Link
                  href="/dashboard"
                  className="rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/5 hover:text-white"
                >
                  Overview
                </Link>
                <Link
                  href="/dashboard/products"
                  className="rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/5 hover:text-white"
                >
                  Products
                </Link>
                <button
                  type="button"
                  onClick={() => alert('Demo: Analytics coming soon')}
                  className="rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/5 hover:text-white"
                >
                  Analytics
                </button>
              </nav>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Signed in</div>
                <div className="text-sm text-white/85">{user?.email ?? '—'}</div>
              </div>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex h-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-4 text-sm font-semibold text-white/90 backdrop-blur transition hover:bg-white/10"
              >
                Logout
              </button>
            </div>
          </div>
        </header>

        <main className="relative mx-auto max-w-6xl px-6 py-10">
          {children}
        </main>
      </div>
    </RequireAuth>
  );
}
