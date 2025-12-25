"use client";

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { apiFetch } from '@/lib/api';

export default function DashboardPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isTesting, setIsTesting] = useState(false);

  const isDemo = useMemo(
    () =>
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('demo') === '1',
    [],
  );

  const testApi = async () => {
    setIsTesting(true);
    setError(null);
    setMessage(null);
    try {
      const res = await apiFetch<{ message: string }>('/users/dashboard', { method: 'GET' });
      setMessage(res.message);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to reach API');
    } finally {
      setIsTesting(false);
    }
  };

  const displayName = user ? `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim() : '';
  const isDemoUser = user?.id === 'demo-user';
  const modeLabel = isDemo || isDemoUser ? 'Demo workspace' : 'Live workspace';

  return (
    <div className="animate-fadeUp">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/80">
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            {modeLabel}
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">Welcome{displayName ? `, ${displayName}` : ''}</h1>
          <p className="mt-2 max-w-2xl text-sm text-white/70">
            Your creator HQ for products, payouts, and growth insights. This dashboard is fully functional in demo mode.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => router.push('/dashboard/products/new')}
            className="inline-flex h-11 items-center justify-center rounded-xl bg-white px-5 text-sm font-semibold text-black transition hover:-translate-y-0.5"
          >
            Create product
          </button>
          <button
            type="button"
            onClick={() => router.push('/dashboard/products')}
            className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 text-sm font-semibold text-white/90 backdrop-blur transition hover:bg-white/10"
          >
            View products
          </button>
          <button
            type="button"
            onClick={() => alert('Demo: Open payout settings')}
            className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 text-sm font-semibold text-white/90 backdrop-blur transition hover:bg-white/10"
          >
            Payout settings
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">Revenue (30d)</div>
          <div className="mt-2 text-2xl font-semibold">$4,280</div>
          <div className="mt-2 text-sm text-white/65">+12.4% vs last month</div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">Orders</div>
          <div className="mt-2 text-2xl font-semibold">186</div>
          <div className="mt-2 text-sm text-white/65">Top product: "Starter Pack"</div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">Conversion</div>
          <div className="mt-2 text-2xl font-semibold">3.8%</div>
          <div className="mt-2 text-sm text-white/65">Checkout optimized</div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">Payouts</div>
          <div className="mt-2 text-2xl font-semibold">$1,120</div>
          <div className="mt-2 text-sm text-white/65">Next payout in 2 days</div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur lg:col-span-2">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold">Quick actions</h2>
              <p className="mt-1 text-sm text-white/70">Everything you need for a smooth demo.</p>
            </div>
            <div className="text-right">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">Account</div>
              <div className="mt-1 text-sm text-white/85">{user?.email ?? '—'}</div>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => alert('Demo: Open checkout preview')}
              className="group rounded-2xl border border-white/10 bg-black/20 p-4 text-left transition hover:border-white/20 hover:bg-black/30"
            >
              <div className="text-sm font-semibold">Preview checkout</div>
              <div className="mt-1 text-sm text-white/70">See the buyer flow with CreatorPay branding.</div>
              <div className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/50 group-hover:text-white/70">
                Open preview
              </div>
            </button>

            <button
              type="button"
              onClick={() => alert('Demo: Copy store link')}
              className="group rounded-2xl border border-white/10 bg-black/20 p-4 text-left transition hover:border-white/20 hover:bg-black/30"
            >
              <div className="text-sm font-semibold">Copy storefront link</div>
              <div className="mt-1 text-sm text-white/70">Share a demo storefront link instantly.</div>
              <div className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/50 group-hover:text-white/70">
                Copy link
              </div>
            </button>

            <button
              type="button"
              onClick={() => alert('Demo: Create a discount')}
              className="group rounded-2xl border border-white/10 bg-black/20 p-4 text-left transition hover:border-white/20 hover:bg-black/30"
            >
              <div className="text-sm font-semibold">Create discount</div>
              <div className="mt-1 text-sm text-white/70">Boost conversion with a promo code.</div>
              <div className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/50 group-hover:text-white/70">
                Add discount
              </div>
            </button>

            <button
              type="button"
              onClick={() => alert('Demo: Open brand settings')}
              className="group rounded-2xl border border-white/10 bg-black/20 p-4 text-left transition hover:border-white/20 hover:bg-black/30"
            >
              <div className="text-sm font-semibold">Brand settings</div>
              <div className="mt-1 text-sm text-white/70">Customize your brand colors and logo.</div>
              <div className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/50 group-hover:text-white/70">
                Customize
              </div>
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <h2 className="text-lg font-semibold">Backend status</h2>
          <p className="mt-1 text-sm text-white/70">
            When your API is running, use this to confirm connectivity.
          </p>

          <div className="mt-4 grid gap-3">
            <button
              type="button"
              onClick={testApi}
              disabled={isTesting}
              className="inline-flex h-11 items-center justify-center rounded-xl bg-white text-sm font-semibold text-black transition hover:-translate-y-0.5 disabled:opacity-70"
            >
              {isTesting ? 'Testing…' : 'Test API connection'}
            </button>

            <div className="rounded-xl border border-white/10 bg-black/20 p-4">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">Result</div>
              {message ? <div className="mt-2 text-sm text-emerald-300">{message}</div> : null}
              {error ? <div className="mt-2 text-sm text-red-300">{error}</div> : null}
              {!message && !error ? <div className="mt-2 text-sm text-white/60">No request yet.</div> : null}
            </div>

            <button
              type="button"
              onClick={() => {
                setMessage(null);
                setError(null);
              }}
              className="inline-flex h-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-4 text-sm font-semibold text-white/90 transition hover:bg-white/10"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold">Recent activity</h2>
          <div className="text-sm text-white/60">(Demo data)</div>
        </div>

        <div className="mt-4 grid gap-3">
          {[
            { t: 'New order', d: 'Starter Pack', m: '$24.00', s: '2m ago' },
            { t: 'Payout scheduled', d: 'Weekly payout', m: '$310.00', s: '4h ago' },
            { t: 'Product updated', d: 'Notion Template', m: '—', s: '1d ago' },
          ].map((row) => (
            <div
              key={`${row.t}-${row.s}`}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-black/20 px-4 py-3"
            >
              <div>
                <div className="text-sm font-semibold">{row.t}</div>
                <div className="mt-0.5 text-sm text-white/65">{row.d}</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-white/85">{row.m}</div>
                <div className="mt-0.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">{row.s}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
