import { useState } from 'react'
import './index.css'

const benefits = [
  {
    icon: '🏠',
    title: 'Find & Analyze Profitable Deals',
    description:
      "Learn Kayla's proven framework for identifying undervalued properties, running the numbers fast, and knowing exactly when a deal is worth pursuing — before you ever make an offer.",
  },
  {
    icon: '💰',
    title: 'Negotiate Like a Pro',
    description:
      'Discover the exact scripts and strategies Kayla uses to negotiate below-market prices, creative financing terms, and seller concessions that maximize your profit margin on every deal.',
  },
  {
    icon: '🚀',
    title: 'Build a Scalable Portfolio',
    description:
      "Get the step-by-step blueprint for scaling from your first deal to a cash-flowing portfolio — including how to leverage other people's money to accelerate your wealth-building timeline.",
  },
]

const stats = [
  { value: '200+', label: 'Deals Closed' },
  { value: '$50M+', label: 'Real Estate Transacted' },
  { value: '1,500+', label: 'Students Trained' },
  { value: '10+', label: 'Years Experience' },
]

export default function App() {
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Nav Bar */}
      <nav className="bg-red-700 py-4 px-6 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <span className="text-white font-bold text-xl tracking-wide">Deals</span>
          <span className="text-white font-light text-xl mx-1">&amp;</span>
          <span className="text-white font-bold text-xl tracking-wide">Heels</span>
        </div>
        <a
          href="#register"
          className="bg-white text-red-700 font-semibold px-5 py-2 rounded-full text-sm hover:bg-red-50 transition"
        >
          Save My Seat
        </a>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-900 via-red-700 to-red-600 text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-red-200 uppercase tracking-widest text-sm font-semibold mb-4">
            FREE Live Webinar &middot; Limited Seats Available
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            How to Find, Fund &amp; Close<br />
            <span className="text-yellow-300">Real Estate Deals</span> That<br />
            Actually Make Money
          </h1>
          <p className="text-red-100 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Join real estate investor &amp; educator <strong className="text-white">Kayla Hodges</strong> for
            a FREE live training where she reveals the exact deal-making strategies
            she used to build a 7-figure real estate portfolio from scratch.
          </p>

          {/* Webinar Details Badge */}
          <div className="inline-flex flex-col sm:flex-row gap-4 bg-white/10 backdrop-blur border border-white/20 rounded-2xl px-8 py-5 mb-10">
            <div className="flex items-center gap-3 text-white">
              <span className="text-2xl">📅</span>
              <div className="text-left">
                <p className="text-xs text-red-200 uppercase tracking-wide">Date</p>
                <p className="font-semibold">Thursday, March 20, 2026</p>
              </div>
            </div>
            <div className="hidden sm:block w-px bg-white/20" />
            <div className="flex items-center gap-3 text-white">
              <span className="text-2xl">🕖</span>
              <div className="text-left">
                <p className="text-xs text-red-200 uppercase tracking-wide">Time</p>
                <p className="font-semibold">7:00 PM EST / 4:00 PM PST</p>
              </div>
            </div>
            <div className="hidden sm:block w-px bg-white/20" />
            <div className="flex items-center gap-3 text-white">
              <span className="text-2xl">💻</span>
              <div className="text-left">
                <p className="text-xs text-red-200 uppercase tracking-wide">Where</p>
                <p className="font-semibold">Online &middot; Zoom Webinar</p>
              </div>
            </div>
          </div>

          <div>
            <a
              href="#register"
              className="inline-block bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold text-lg px-10 py-4 rounded-full shadow-lg transition transform hover:scale-105"
            >
              Reserve My Free Seat &rarr;
            </a>
            <p className="text-red-200 text-sm mt-3">
              &#128274; Your info is safe. No spam, ever.
            </p>
          </div>
        </div>
      </section>

      {/* What You'll Learn */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-red-700 uppercase tracking-widest text-sm font-semibold mb-2">
              Inside This Free Training
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
              What You&apos;ll Learn
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              No fluff, no filler — just the real deal-making playbook Kayla has used
              across 200+ transactions.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((b, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition"
              >
                <div className="text-5xl mb-5">{b.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{b.title}</h3>
                <p className="text-gray-600 leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Strip */}
      <section className="bg-red-700 py-10 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
          {stats.map((s, i) => (
            <div key={i}>
              <p className="text-4xl font-extrabold">{s.value}</p>
              <p className="text-red-200 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Kayla */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Avatar Placeholder */}
            <div className="flex flex-col items-center md:items-start">
              <div className="w-56 h-56 rounded-full bg-gradient-to-br from-red-700 to-red-500 flex items-center justify-center text-white text-6xl font-bold shadow-xl mb-6">
                KH
              </div>
              <div className="flex flex-wrap gap-3">
                {['Featured in Forbes', 'BiggerPockets Partner', 'Top 1% Agent'].map((badge) => (
                  <span
                    key={badge}
                    className="bg-red-50 text-red-700 border border-red-200 rounded-full px-4 py-1.5 text-sm font-medium"
                  >
                    &#10003; {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Bio */}
            <div>
              <p className="text-red-700 uppercase tracking-widest text-sm font-semibold mb-3">
                Your Host
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-5">
                Meet Kayla Hodges
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Kayla Hodges is a seasoned real estate investor, deal-maker, and educator
                  who has closed over <strong className="text-gray-900">200 real estate transactions</strong> totaling
                  more than $50M in property value across residential and commercial markets.
                </p>
                <p>
                  After building her own 7-figure portfolio starting with just $5,000, Kayla
                  founded <strong className="text-gray-900">Deals &amp; Heels</strong> — a movement empowering
                  women (and anyone ready to hustle) to break into real estate investing
                  with confidence, strategy, and style.
                </p>
                <p>
                  Her no-nonsense, deal-first approach has helped over <strong className="text-gray-900">1,500 students</strong> close
                  their first deals and build lasting wealth through real estate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section id="register" className="py-20 px-6 bg-gradient-to-br from-red-900 to-red-700">
        <div className="max-w-lg mx-auto">
          <div className="text-center mb-10">
            <p className="text-red-300 uppercase tracking-widest text-sm font-semibold mb-2">
              Seats Are Limited
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
              Reserve Your Free Spot Now
            </h2>
            <p className="text-red-200">
              Join thousands of aspiring investors learning to close deals that build wealth.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            {submitted ? (
              <div className="text-center py-8">
                <div className="text-6xl mb-4">&#127881;</div>
                <h3 className="text-2xl font-extrabold text-gray-900 mb-2">You&apos;re Registered!</h3>
                <p className="text-gray-500">
                  Check your email for your webinar link and calendar invite. We&apos;ll see you there!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Jane Smith"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="(555) 000-0000"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-red-700 hover:bg-red-800 disabled:opacity-70 text-white font-bold text-lg py-4 rounded-xl transition transform hover:scale-[1.02] shadow-lg cursor-pointer"
                >
                  {loading ? 'Registering...' : '&#128293; Save My Free Seat \u2192'}
                </button>
                <p className="text-center text-gray-400 text-xs">
                  &#128274; 100% Free &middot; No Credit Card Required &middot; Unsubscribe Anytime
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10 px-6 text-center">
        <p className="font-bold text-white text-lg mb-1">Deals &amp; Heels</p>
        <p className="text-sm">&#169; 2026 Kayla Hodges &middot; All Rights Reserved</p>
        <p className="text-xs mt-3 max-w-md mx-auto">
          This webinar is for educational purposes only and does not constitute financial or investment advice.
          Results mentioned are not typical and individual results will vary.
        </p>
      </footer>
    </div>
  )
}
