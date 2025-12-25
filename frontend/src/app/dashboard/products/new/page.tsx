'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { addDemoProduct, formatMoney } from '@/lib/products';

export default function NewProductPage() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [price, setPrice] = useState('24');
  const [status, setStatus] = useState<'draft' | 'published'>('draft');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const previewCents = useMemo(() => {
    const num = Number(price);
    if (!Number.isFinite(num) || num < 0) return 0;
    return Math.round(num * 100);
  }, [price]);

  const onCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmed = name.trim();
    if (!trimmed) {
      setError('Product name is required');
      return;
    }

    if (!Number.isFinite(previewCents) || previewCents <= 0) {
      setError('Price must be greater than 0');
      return;
    }

    setIsSubmitting(true);
    try {
      addDemoProduct({
        name: trimmed,
        priceCents: previewCents,
        currency: 'USD',
        status,
      });
      router.push('/dashboard/products');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create product');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="animate-fadeUp">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">Products</div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Create a product</h1>
          <p className="mt-2 max-w-2xl text-sm text-white/70">
            This is a demo flow: your product is stored locally and will show up immediately in your Products list.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/dashboard/products"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 text-sm font-semibold text-white/90 backdrop-blur transition hover:bg-white/10"
          >
            Back to products
          </Link>
        </div>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-5">
        <form
          onSubmit={onCreate}
          className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur lg:col-span-3"
        >
          <h2 className="text-lg font-semibold">Details</h2>
          <p className="mt-1 text-sm text-white/70">Name, price and publish status.</p>

          <div className="mt-5 grid gap-4">
            <label className="grid gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Product name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Starter Pack"
                className="h-11 rounded-xl border border-white/10 bg-black/20 px-4 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-white/20"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Price (USD)</span>
                <input
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  inputMode="decimal"
                  placeholder="24"
                  className="h-11 rounded-xl border border-white/10 bg-black/20 px-4 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-white/20"
                />
              </label>

              <label className="grid gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Status</span>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as 'draft' | 'published')}
                  className="h-11 rounded-xl border border-white/10 bg-black/20 px-4 text-sm text-white outline-none transition focus:border-white/20"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </label>
            </div>

            {error ? <div className="text-sm text-red-300">{error}</div> : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="group inline-flex h-11 items-center justify-center rounded-xl bg-white px-5 text-sm font-semibold text-black transition hover:-translate-y-0.5 disabled:opacity-70"
            >
              {isSubmitting ? 'Creating…' : 'Create product'}
              <span className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
            </button>
          </div>
        </form>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur lg:col-span-2">
          <h2 className="text-lg font-semibold">Preview</h2>
          <p className="mt-1 text-sm text-white/70">What buyers will see.</p>

          <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-5">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">Product</div>
            <div className="mt-2 text-base font-semibold">{name.trim() || 'Untitled product'}</div>
            <div className="mt-1 text-sm text-white/70">Instant checkout · Hosted delivery · MoR compliant</div>

            <div className="mt-4 flex items-end justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">Price</div>
                <div className="mt-1 text-xl font-semibold">{formatMoney(previewCents)}</div>
              </div>
              <div
                className={
                  status === 'published'
                    ? 'rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-200'
                    : 'rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/70'
                }
              >
                {status}
              </div>
            </div>

            <button
              type="button"
              onClick={() => alert('Demo: Checkout preview coming soon')}
              className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-xl bg-white text-sm font-semibold text-black transition hover:-translate-y-0.5"
            >
              Preview checkout
            </button>
          </div>

          <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-4">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">Tip</div>
            <div className="mt-2 text-sm text-white/70">Start with Draft while you edit, then switch to Published.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
