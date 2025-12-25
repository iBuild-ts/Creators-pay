'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { DemoProduct, formatMoney, getDemoProducts } from '@/lib/products';

export default function ProductsPage() {
  const [products, setProducts] = useState<DemoProduct[]>([]);

  useEffect(() => {
    setProducts(getDemoProducts());
  }, []);

  const summary = useMemo(() => {
    const total = products.length;
    const published = products.filter((p) => p.status === 'published').length;
    const draft = total - published;
    return { total, published, draft };
  }, [products]);

  return (
    <div className="animate-fadeUp">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">Products</div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Your catalog</h1>
          <p className="mt-2 max-w-2xl text-sm text-white/70">
            Create products for your storefront. This is demo storage (local-only) until your backend is connected.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/dashboard/products/new"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-white px-5 text-sm font-semibold text-black transition hover:-translate-y-0.5"
          >
            Create product
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 text-sm font-semibold text-white/90 backdrop-blur transition hover:bg-white/10"
          >
            Back to overview
          </Link>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">Total</div>
          <div className="mt-2 text-2xl font-semibold">{summary.total}</div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">Published</div>
          <div className="mt-2 text-2xl font-semibold">{summary.published}</div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">Draft</div>
          <div className="mt-2 text-2xl font-semibold">{summary.draft}</div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Products</h2>
          <button
            type="button"
            onClick={() => setProducts(getDemoProducts())}
            className="inline-flex h-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-4 text-sm font-semibold text-white/90 transition hover:bg-white/10"
          >
            Refresh
          </button>
        </div>

        {products.length === 0 ? (
          <div className="mt-5 rounded-xl border border-white/10 bg-black/20 p-6">
            <div className="text-sm font-semibold">No products yet</div>
            <div className="mt-1 text-sm text-white/70">Create your first product to see it here.</div>
            <div className="mt-4">
              <Link
                href="/dashboard/products/new"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-white px-5 text-sm font-semibold text-black transition hover:-translate-y-0.5"
              >
                Create product
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-5 grid gap-3">
            {products.map((p) => (
              <div
                key={p.id}
                className="flex flex-col gap-3 rounded-xl border border-white/10 bg-black/20 px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <div className="text-sm font-semibold">{p.name}</div>
                    <span
                      className={
                        p.status === 'published'
                          ? 'rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-200'
                          : 'rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs font-semibold text-white/70'
                      }
                    >
                      {p.status}
                    </span>
                  </div>
                  <div className="mt-1 text-sm text-white/65">Created {new Date(p.createdAt).toLocaleString()}</div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="text-sm font-semibold text-white/85">{formatMoney(p.priceCents, p.currency)}</div>
                  <button
                    type="button"
                    onClick={() => alert('Demo: Product details page coming soon')}
                    className="inline-flex h-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-4 text-sm font-semibold text-white/90 transition hover:bg-white/10"
                  >
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
