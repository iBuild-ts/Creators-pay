'use client'

import Link from 'next/link'
import { useMemo } from 'react'

function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function GradientBlob({ className }: { className: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute -z-10 blur-3xl opacity-60 ${className}`}
    />
  )
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white/80">
      <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_6px_rgba(52,211,153,0.12)]" />
      {children}
    </div>
  )
}

function PrimaryButton({
  children,
  onClick,
  href,
}: {
  children: React.ReactNode
  onClick?: () => void
  href?: string
}) {
  const className =
    'group inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black shadow-[0_12px_40px_rgba(255,255,255,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_60px_rgba(255,255,255,0.18)] active:translate-y-0'

  if (href) {
    return (
      <Link className={className} href={href}>
        {children}
        <span className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-0.5">
          →
        </span>
      </Link>
    )
  }

  return (
    <button className={className} onClick={onClick} type="button">
      {children}
      <span className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-0.5">
        →
      </span>
    </button>
  )
}

function SecondaryButton({
  children,
  onClick,
  href,
}: {
  children: React.ReactNode
  onClick?: () => void
  href?: string
}) {
  const className =
    'inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white/90 backdrop-blur transition-all duration-200 hover:bg-white/10'

  if (href) return <Link className={className} href={href}>{children}</Link>
  return (
    <button className={className} onClick={onClick} type="button">
      {children}
    </button>
  )
}

function SectionTitle({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string
  title: string
  subtitle: string
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/60">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-balance text-3xl font-semibold text-white md:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-pretty text-sm text-white/70 md:text-base">
        {subtitle}
      </p>
    </div>
  )
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur shadow-[0_18px_60px_rgba(0,0,0,0.35)]">
      {children}
    </div>
  )
}

export function LandingPage() {
  const nav = useMemo(
    () => [
      { label: 'Features', id: 'features' },
      { label: 'How it works', id: 'how' },
      { label: 'Pricing', id: 'pricing' },
      { label: 'Security', id: 'security' },
      { label: 'FAQ', id: 'faq' },
    ],
    [],
  )

  return (
    <div className="min-h-screen bg-[#05060A] text-white">
      <div className="relative overflow-hidden">
        <GradientBlob className="left-[-240px] top-[-240px] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.55),rgba(99,102,241,0)_60%)]" />
        <GradientBlob className="right-[-260px] top-[-260px] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.45),rgba(34,197,94,0)_60%)]" />
        <GradientBlob className="bottom-[-320px] left-1/2 h-[760px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.35),rgba(236,72,153,0)_60%)]" />

        <header className="sticky top-0 z-30 border-b border-white/5 bg-black/20 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-white/10 ring-1 ring-white/15 grid place-items-center">
                <div className="h-4 w-4 rounded-md bg-gradient-to-br from-indigo-400 via-fuchsia-400 to-emerald-400" />
              </div>
              <span className="text-sm font-semibold tracking-tight">CreatorPay</span>
            </Link>

            <nav className="hidden items-center gap-6 md:flex">
              {nav.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToId(item.id)}
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <SecondaryButton href="/auth/login">Sign in</SecondaryButton>
              <PrimaryButton href="/auth/register">Start selling</PrimaryButton>
            </div>
          </div>
        </header>

        <main>
          <section className="relative mx-auto max-w-6xl px-6 pb-16 pt-14 md:pb-24 md:pt-20">
            <div className="grid items-center gap-12 md:grid-cols-2">
              <div className="animate-fadeUp">
                <Badge>Merchant-of-Record payments for creators</Badge>
                <h1 className="mt-6 text-balance text-4xl font-semibold leading-tight md:text-6xl">
                  Sell digital products with a
                  <span className="bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-emerald-400 bg-clip-text text-transparent">
                    {' '}jaw-dropping{' '}
                  </span>
                  checkout.
                </h1>
                <p className="mt-5 max-w-xl text-pretty text-base text-white/75 md:text-lg">
                  CreatorPay is a sleek, MoR-ready platform: products, payments, tax/VAT foundation, and payouts—built for speed, trust, and conversion.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <PrimaryButton onClick={() => scrollToId('pricing')}>View pricing</PrimaryButton>
                  <SecondaryButton onClick={() => scrollToId('features')}>Explore features</SecondaryButton>
                </div>

                <div className="mt-10 grid grid-cols-3 gap-6 text-left">
                  <div>
                    <p className="text-2xl font-semibold">2.2s</p>
                    <p className="mt-1 text-xs text-white/60">Avg. checkout load</p>
                  </div>
                  <div>
                    <p className="text-2xl font-semibold">135+</p>
                    <p className="mt-1 text-xs text-white/60">Countries supported</p>
                  </div>
                  <div>
                    <p className="text-2xl font-semibold">99.99%</p>
                    <p className="mt-1 text-xs text-white/60">Uptime target</p>
                  </div>
                </div>
              </div>

              <div className="relative animate-fadeIn">
                <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-b from-white/10 to-white/0 blur-2xl" />
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_40px_120px_rgba(0,0,0,0.6)]">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">Live demo checkout</p>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                      sandbox
                    </span>
                  </div>

                  <div className="mt-6 grid gap-4">
                    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                      <p className="text-xs text-white/60">Product</p>
                      <p className="mt-1 text-sm font-semibold">Notion Template Bundle</p>
                      <p className="mt-1 text-xs text-white/60">Instant download • License included</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                        <p className="text-xs text-white/60">Price</p>
                        <p className="mt-1 text-lg font-semibold">$29</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                        <p className="text-xs text-white/60">Payout</p>
                        <p className="mt-1 text-lg font-semibold">$26.10</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        scrollToId('how')
                      }}
                      className="rounded-2xl bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-emerald-500 px-4 py-4 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      See how payout flow works
                    </button>

                    <p className="text-xs text-white/50">
                      This is a UI demo. Connect backend + DB to enable real payments.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur md:grid-cols-3">
              {[
                { k: 'No-code storefront', v: 'Publish in minutes' },
                { k: 'Link-in-bio checkout', v: 'Convert on mobile' },
                { k: 'MoR-ready', v: 'Taxes + compliance friendly' },
              ].map((x) => (
                <div key={x.k} className="rounded-2xl border border-white/10 bg-black/10 p-5">
                  <p className="text-sm font-semibold">{x.k}</p>
                  <p className="mt-1 text-xs text-white/60">{x.v}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="features" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
            <SectionTitle
              eyebrow="Features"
              title="Everything you need to sell—without the duct tape"
              subtitle="Launch a product, collect payments, and deliver instantly. CreatorPay is built to feel premium from the first click."
            />

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  title: 'One-tap checkout',
                  body: 'Mobile-first conversion UX with fast-loading UI and clean payment flows.',
                },
                {
                  title: 'Instant delivery',
                  body: 'Secure access links and automated fulfillment for digital products.',
                },
                {
                  title: 'Payout-ready',
                  body: 'Creator balances, ledger-friendly records, and payout infrastructure hooks.',
                },
                {
                  title: 'Analytics dashboard',
                  body: 'Track revenue, conversion, and customer insights with clarity.',
                },
                {
                  title: 'Role-based access',
                  body: 'Admin, creator, customer roles—clean permissions from day one.',
                },
                {
                  title: 'API-first',
                  body: 'A backend you can integrate with Stripe, PayPal, and more—without rewrites.',
                },
              ].map((f) => (
                <Card key={f.title}>
                  <p className="text-sm font-semibold">{f.title}</p>
                  <p className="mt-2 text-sm text-white/70">{f.body}</p>
                </Card>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <PrimaryButton href="/dashboard?demo=1">Open demo dashboard</PrimaryButton>
              <SecondaryButton onClick={() => scrollToId('security')}>Security details</SecondaryButton>
            </div>
          </section>

          <section id="how" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
            <SectionTitle
              eyebrow="How it works"
              title="A clean flow from product to payout"
              subtitle="Designed to be MoR-friendly: capture payment, record taxes, deliver product, and queue payouts."
            />

            <div className="mt-12 grid gap-6 md:grid-cols-4">
              {[
                {
                  step: '01',
                  title: 'Create product',
                  body: 'Upload files, set pricing, publish to a storefront URL.',
                },
                {
                  step: '02',
                  title: 'Checkout',
                  body: 'Customer pays with card or wallet. Receipt generated automatically.',
                },
                {
                  step: '03',
                  title: 'Delivery',
                  body: 'Instant access for downloads, gated content, or service booking.',
                },
                {
                  step: '04',
                  title: 'Payouts',
                  body: 'Creators get paid on schedule, with clear statements and fees.',
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white/60">{s.step}</span>
                    <span className="h-2 w-10 rounded-full bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-emerald-500" />
                  </div>
                  <p className="mt-4 text-sm font-semibold">{s.title}</p>
                  <p className="mt-2 text-sm text-white/70">{s.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="pricing" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
            <SectionTitle
              eyebrow="Pricing"
              title="Simple pricing that scales with you"
              subtitle="Choose a plan that fits your stage. Upgrade anytime—no hidden nonsense."
            />

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  name: 'Starter',
                  price: '$0',
                  note: 'Perfect for testing',
                  features: ['Unlimited products', 'Basic analytics', 'Email support'],
                  cta: 'Try the UI demo',
                  action: () => scrollToId('faq'),
                  primary: false,
                },
                {
                  name: 'Creator',
                  price: '$19',
                  note: 'Most popular',
                  features: ['Custom domain', 'Discount codes', 'Advanced analytics'],
                  cta: 'Start selling',
                  action: () => (window.location.href = '/auth/register'),
                  primary: true,
                },
                {
                  name: 'Studio',
                  price: '$79',
                  note: 'For teams',
                  features: ['Team roles', 'SLA support', 'Advanced payout controls'],
                  cta: 'See features',
                  action: () => scrollToId('features'),
                  primary: false,
                },
              ].map((p) => (
                <div
                  key={p.name}
                  className={`relative rounded-3xl border p-7 backdrop-blur transition-transform duration-200 hover:-translate-y-1 ${
                    p.primary
                      ? 'border-white/20 bg-gradient-to-b from-white/10 to-white/5 shadow-[0_30px_120px_rgba(99,102,241,0.15)]'
                      : 'border-white/10 bg-white/5'
                  }`}
                >
                  {p.primary ? (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs text-white/70">
                      Popular
                    </div>
                  ) : null}

                  <p className="text-sm font-semibold">{p.name}</p>
                  <p className="mt-3 text-4xl font-semibold">
                    {p.price}
                    <span className="text-sm font-medium text-white/60">/mo</span>
                  </p>
                  <p className="mt-2 text-sm text-white/60">{p.note}</p>

                  <ul className="mt-6 grid gap-3 text-sm text-white/75">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={p.action}
                    className={`mt-8 w-full rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                      p.primary
                        ? 'bg-white text-black hover:-translate-y-0.5'
                        : 'border border-white/15 bg-white/5 text-white hover:bg-white/10'
                    }`}
                  >
                    {p.cta}
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section id="security" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
            <SectionTitle
              eyebrow="Security"
              title="Built for trust and compliance"
              subtitle="Secure delivery, JWT authentication, and backend-ready foundations for MoR compliance."
            />

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <Card>
                <p className="text-sm font-semibold">Authentication</p>
                <p className="mt-2 text-sm text-white/70">
                  Access tokens + refresh tokens, role-based access, and protected routes.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <SecondaryButton href="/auth/login">Try sign in</SecondaryButton>
                  <SecondaryButton href="/auth/register">Create account</SecondaryButton>
                </div>
              </Card>
              <Card>
                <p className="text-sm font-semibold">Delivery & auditing</p>
                <p className="mt-2 text-sm text-white/70">
                  Digital delivery is designed to be verifiable: timestamps, product ownership, and event-ready records.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => scrollToId('faq')}
                    className="text-sm font-semibold text-white/80 underline underline-offset-4 hover:text-white"
                  >
                    Read the FAQ
                  </button>
                </div>
              </Card>
            </div>
          </section>

          <section id="faq" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
            <SectionTitle
              eyebrow="FAQ"
              title="Everything you’ll get in the local demo"
              subtitle="Buttons work offline. Backend-powered auth and dashboard work once Postgres + backend are running."
            />

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {[
                {
                  q: 'Do all buttons do something in the demo?',
                  a: 'Yes. CTAs either navigate, scroll to a section, open auth pages, or open the dashboard.'
                },
                {
                  q: 'Why might login fail?',
                  a: 'If the backend or database isn’t running, real auth calls can’t complete. You can still demo UI/UX.'
                },
                {
                  q: 'Is this responsive?',
                  a: 'Yes. Sections are mobile-first and adapt up to large screens with smooth hover transitions.'
                },
                {
                  q: 'Where do I see the dashboard?',
                  a: 'Open /dashboard. If backend isn’t available, the page includes a manual “Test API connection” action.'
                },
              ].map((x) => (
                <Card key={x.q}>
                  <p className="text-sm font-semibold">{x.q}</p>
                  <p className="mt-2 text-sm text-white/70">{x.a}</p>
                </Card>
              ))}
            </div>

            <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <PrimaryButton href="/auth/register">Create your account</PrimaryButton>
              <SecondaryButton href="/dashboard?demo=1">Open dashboard</SecondaryButton>
            </div>
          </section>

          <footer className="border-t border-white/10 bg-black/30">
            <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-4">
              <div className="md:col-span-2">
                <p className="text-sm font-semibold">CreatorPay</p>
                <p className="mt-3 max-w-md text-sm text-white/60">
                  A modern creator payments platform built for conversion, trust, and speed.
                </p>
                <div className="mt-6 flex gap-3">
                  <SecondaryButton onClick={() => scrollToId('features')}>Features</SecondaryButton>
                  <SecondaryButton onClick={() => scrollToId('pricing')}>Pricing</SecondaryButton>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/60">Product</p>
                <ul className="mt-4 grid gap-2 text-sm text-white/70">
                  <li>
                    <button className="hover:text-white" type="button" onClick={() => scrollToId('how')}>
                      How it works
                    </button>
                  </li>
                  <li>
                    <Link className="hover:text-white" href="/dashboard?demo=1">
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <button className="hover:text-white" type="button" onClick={() => scrollToId('security')}>
                      Security
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/60">Get started</p>
                <ul className="mt-4 grid gap-2 text-sm text-white/70">
                  <li>
                    <Link className="hover:text-white" href="/auth/register">
                      Create account
                    </Link>
                  </li>
                  <li>
                    <Link className="hover:text-white" href="/auth/login">
                      Sign in
                    </Link>
                  </li>
                  <li>
                    <Link className="hover:text-white" href="/">
                      Back to top
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mx-auto max-w-6xl px-6 pb-10">
              <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row">
                <p>© {new Date().getFullYear()} CreatorPay. All rights reserved.</p>
                <p className="text-white/40">Local demo UI • Backend features require Postgres + API</p>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  )
}
