import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
    .join('&')
}

const features = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
    title: 'Real-Time Collaboration',
    description: 'Work together seamlessly across time zones. Live cursors, instant updates, and shared workspaces keep your team in sync no matter where they are.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: 'Smart Automation',
    description: 'Eliminate repetitive work with intelligent workflows. Automate standups, task routing, and status updates so your team can focus on what matters.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
    title: 'Actionable Analytics',
    description: 'Surface insights that actually move the needle. Track velocity, identify blockers, and forecast delivery dates with confidence using live data.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: 'Enterprise Security',
    description: 'SOC 2 Type II certified with SSO, SCIM provisioning, and granular role-based permissions. Your data stays yours, always.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
      </svg>
    ),
    title: '200+ Integrations',
    description: 'Connect the tools your team already loves — Slack, GitHub, Figma, Jira, Linear, and more. Launchpad fits into your workflow, not the other way around.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    ),
    title: 'AI-Powered Insights',
    description: 'Let AI handle the busywork. Automatic meeting summaries, smart task suggestions, and anomaly detection keep your projects on track effortlessly.',
  },
]

const testimonials = [
  {
    quote: "Launchpad cut our time-to-market in half. We shipped our last three features ahead of schedule — something that genuinely felt impossible before.",
    name: 'Sarah Chen',
    title: 'CTO, Meridian Labs',
    initials: 'SC',
    color: 'bg-indigo-500',
  },
  {
    quote: "Distributed teams are hard. Launchpad made ours feel like we're all in the same room. The async collaboration tools are genuinely best-in-class.",
    name: 'Marcus Williams',
    title: 'Head of Product, Cloudveil',
    initials: 'MW',
    color: 'bg-violet-500',
  },
  {
    quote: "We evaluated six tools before choosing Launchpad. Six months in, I'd make the same call again without hesitation. Our velocity is up 40%.",
    name: 'Priya Patel',
    title: 'Engineering Manager, Strata',
    initials: 'PP',
    color: 'bg-sky-500',
  },
]

function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setState('loading')
    try {
      // Submit to Netlify Forms
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'newsletter', email }),
      })
      // Store in Netlify Blobs via our API
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      setState('success')
    } catch {
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div className="flex items-center gap-3 text-emerald-400 font-medium">
        <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        You're on the list! We'll be in touch.
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
      <input type="hidden" name="form-name" value="newsletter" />
      <input
        type="email"
        name="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="you@company.com"
        required
        className="flex-1 px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent text-sm"
      />
      <button
        type="submit"
        disabled={state === 'loading'}
        className="px-5 py-2.5 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white font-semibold text-sm transition-colors disabled:opacity-60 whitespace-nowrap"
      >
        {state === 'loading' ? 'Subscribing…' : 'Subscribe'}
      </button>
      {state === 'error' && (
        <p className="text-red-400 text-xs mt-1 w-full">Something went wrong. Please try again.</p>
      )}
    </form>
  )
}

function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      {/* Nav */}
      <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a8 8 0 100 16A8 8 0 0010 2zm3.707 5.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L9 10.586l3.293-3.293a1 1 0 011.414 0z" />
              </svg>
            </div>
            <span className="text-white font-bold text-lg tracking-tight">Launchpad</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-slate-300">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Customers</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href="#" className="text-sm text-slate-300 hover:text-white transition-colors hidden md:block">Sign in</a>
            <a href="#cta" className="text-sm px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white font-semibold transition-colors">
              Start free trial
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(99,102,241,0.3),transparent)]" />
        <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-medium mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
              Now in general availability — trusted by 2,000+ teams
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
              Ship products{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
                teams love
              </span>
              , faster
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed mb-10 max-w-2xl mx-auto">
              Launchpad unifies planning, building, and shipping into one seamless platform.
              Stop context-switching. Start delivering.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#cta"
                className="px-7 py-3.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold text-base transition-colors shadow-lg shadow-indigo-500/25"
              >
                Start free — no credit card
              </a>
              <a
                href="#features"
                className="px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-base transition-colors border border-white/15"
              >
                See how it works
              </a>
            </div>
            <p className="text-slate-500 text-sm mt-6">Free for teams up to 5 · 14-day trial for larger orgs</p>
          </div>

          {/* Hero visual */}
          <div className="mt-20 max-w-5xl mx-auto">
            <div className="rounded-2xl border border-white/10 bg-slate-800/60 backdrop-blur overflow-hidden shadow-2xl shadow-black/40">
              <div className="px-4 py-3 border-b border-white/10 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/70"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/70"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/70"></div>
                <div className="ml-3 flex-1 h-5 rounded bg-white/5 max-w-xs"></div>
              </div>
              <div className="p-6 grid grid-cols-3 gap-4">
                {['Planning', 'In Progress', 'Done'].map((col, ci) => (
                  <div key={col} className="space-y-3">
                    <div className="flex items-center gap-2 mb-4">
                      <div className={`w-2 h-2 rounded-full ${ci === 0 ? 'bg-yellow-400' : ci === 1 ? 'bg-blue-400' : 'bg-emerald-400'}`}></div>
                      <span className="text-xs font-medium text-slate-400">{col}</span>
                      <span className="ml-auto text-xs text-slate-600">{ci === 0 ? 3 : ci === 1 ? 2 : 4}</span>
                    </div>
                    {Array.from({ length: ci === 0 ? 3 : ci === 1 ? 2 : 2 }).map((_, i) => (
                      <div key={i} className="rounded-lg bg-slate-700/50 border border-white/5 p-3 space-y-2">
                        <div className={`h-2 rounded bg-white/20 ${i % 2 === 0 ? 'w-3/4' : 'w-5/6'}`}></div>
                        <div className="h-2 rounded bg-white/10 w-1/2"></div>
                        <div className="flex items-center gap-2 pt-1">
                          <div className="w-5 h-5 rounded-full bg-indigo-500/40"></div>
                          <div className="h-1.5 rounded bg-white/10 w-16"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Logos */}
          <div className="mt-16 text-center">
            <p className="text-slate-500 text-sm mb-8">Trusted by engineering teams at</p>
            <div className="flex flex-wrap justify-center gap-8 items-center opacity-40">
              {['Acme Corp', 'Meridian', 'Cloudveil', 'Strata', 'Pinelight', 'Voltex'].map(name => (
                <span key={name} className="text-white font-semibold text-sm tracking-wide">{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-semibold mb-5 uppercase tracking-wider">
              Features
            </div>
            <h2 className="text-4xl font-bold tracking-tight mb-4">
              Everything your team needs to move faster
            </h2>
            <p className="text-lg text-slate-500">
              No more juggling ten different tools. Launchpad brings everything under one roof — without the bloat.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map(feature => (
              <div key={feature.title} className="group p-6 rounded-2xl border border-slate-100 bg-white hover:border-indigo-100 hover:shadow-lg hover:shadow-indigo-50 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-500 flex items-center justify-center mb-5 group-hover:bg-indigo-500 group-hover:text-white transition-colors duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof / stats */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: '2,000+', label: 'Teams worldwide' },
              { value: '98%', label: 'Customer satisfaction' },
              { value: '40%', label: 'Average velocity gain' },
              { value: '<2 min', label: 'Median onboarding time' },
            ].map(stat => (
              <div key={stat.label}>
                <div className="text-4xl font-extrabold text-slate-900 mb-2">{stat.value}</div>
                <div className="text-sm text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 text-violet-600 text-xs font-semibold mb-5 uppercase tracking-wider">
              Testimonials
            </div>
            <h2 className="text-4xl font-bold tracking-tight mb-4">
              Loved by teams who ship
            </h2>
            <p className="text-lg text-slate-500">
              Don't take our word for it — here's what engineering and product leaders say.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map(t => (
              <div key={t.name} className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="text-slate-700 text-base leading-relaxed mb-6">
                  "{t.quote}"
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white font-bold text-sm`}>
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-slate-900">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.title}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section id="cta" className="py-28 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-5">
            Ready to build something great?
          </h2>
          <p className="text-lg text-slate-400 mb-10">
            Join thousands of teams who use Launchpad to plan, build, and ship — without the chaos.
            Get started in minutes, free for teams up to 5.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="px-8 py-4 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-base transition-colors shadow-xl shadow-indigo-500/30"
            >
              Start your free trial
            </a>
            <a
              href="#"
              className="px-8 py-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-base transition-colors border border-white/15"
            >
              Book a demo
            </a>
          </div>
          <p className="text-slate-500 text-sm mt-6">No credit card required · Cancel any time</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400">
        <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-14">
            {/* Newsletter */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2a8 8 0 100 16A8 8 0 0010 2zm3.707 5.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L9 10.586l3.293-3.293a1 1 0 011.414 0z" />
                  </svg>
                </div>
                <span className="text-white font-bold text-lg">Launchpad</span>
              </div>
              <p className="text-slate-400 text-sm mb-6 max-w-sm leading-relaxed">
                The modern product platform for teams who care about speed, quality, and their people.
              </p>
              <h3 className="text-white font-semibold text-sm mb-3">Stay in the loop</h3>
              <p className="text-slate-400 text-xs mb-4">Get product updates, tips, and early access to new features.</p>
              <NewsletterForm />
            </div>

            {/* Links */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              {[
                {
                  heading: 'Product',
                  links: ['Features', 'Integrations', 'Changelog', 'Roadmap', 'Pricing'],
                },
                {
                  heading: 'Company',
                  links: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
                },
                {
                  heading: 'Legal',
                  links: ['Privacy', 'Terms', 'Security', 'Cookies'],
                },
              ].map(col => (
                <div key={col.heading}>
                  <div className="text-white font-semibold text-sm mb-4">{col.heading}</div>
                  <ul className="space-y-3">
                    {col.links.map(link => (
                      <li key={link}>
                        <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-600">
            <p>© {new Date().getFullYear()} Launchpad Inc. All rights reserved.</p>
            <p>Built with care for teams who ship.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
