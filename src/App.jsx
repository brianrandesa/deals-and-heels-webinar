import { useState } from 'react'
import './index.css'

const learnings = [
  {
    icon: '🏷️',
    title: 'Master the Art of Deal Hunting',
    description:
      "Learn Kayla's proven system for finding jaw-dropping deals before anyone else does — from clearance secrets to hidden sale cycles that retailers don't want you to know about.",
  },
  {
    icon: '💸',
    title: 'Stack Savings Like a Pro',
    description:
      'Discover how to layer coupons, cash-back apps, rewards points, and price-match guarantees to save 40–80% on everyday purchases without spending hours searching.',
  },
  {
    icon: '🛍️',
    title: 'Smart Shopping Strategies That Actually Work',
    description:
      'Get the insider playbook for timing your purchases perfectly, negotiating prices most people never try to negotiate, and building a deal-finding habit that saves you thousands every year.',
  },
  {
    icon: '📱',
    title: 'Tools & Apps to Automate Your Savings',
    description:
      "We'll walk through the exact tech stack Kayla uses to track price drops, receive deal alerts, and never pay full price again — all from your phone in minutes a day.",
  },
]

const testimonials = [
  {
    name: 'Amanda R.',
    location: 'Austin, TX',
    quote:
      "I saved over $3,200 in my first three months after implementing Kayla's strategies. I literally cannot believe I was leaving this money on the table for years.",
    stars: 5,
  },
  {
    name: 'Priya M.',
    location: 'Chicago, IL',
    quote:
      "Kayla makes deal hunting fun and approachable. Her webinar completely changed how I shop. My whole family benefits from what I learned.",
    stars: 5,
  },
  {
    name: 'Tiffany W.',
    location: 'Atlanta, GA',
    quote:
      "I was skeptical at first, but the strategies are so practical and easy to start using right away. I saved $800 on holiday shopping alone!",
    stars: 5,
  },
]

const stats = [
  { value: '50K+', label: 'Community Members' },
  { value: '$2M+', label: 'Saved by Students' },
  { value: '5★', label: 'Average Rating' },
  { value: '200+', label: 'Deals Shared Weekly' },
]

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5 text-yellow-400 text-lg mb-3">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i}>★</span>
      ))}
    </div>
  )
}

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
    <div className="min-h-screen bg-white text-gray-900 font-sans">

      {/* Nav Bar */}
      <nav className="bg-red-700 py-4 px-6 flex items-center justify-between sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-1">
          <span className="text-white font-extrabold text-xl tracking-wide">Deals</span>
          <span className="text-red-200 font-light text-xl mx-1">&amp;</span>
          <span className="text-white font-extrabold text-xl tracking-wide">Heels</span>
        </div>
        <a
          href="#register"
          className="bg-white text-red-700 font-bold px-5 py-2 rounded-full text-sm hover:bg-red-50 transition shadow-sm"
        >
          Save My Seat →
        </a>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-900 via-red-700 to-red-600 text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-red-200 uppercase tracking-widest text-sm font-semibold mb-4">
            FREE Live Webinar · Limited Seats Available
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            The Ultimate Deal Hunter<br />
            <span className="text-yellow-300">Masterclass</span>
          </h1>
          <p className="text-red-100 text-xl md:text-2xl font-medium max-w-2xl mx-auto mb-4">
            Learn How to Save Thousands on Every Purchase
          </p>
          <p className="text-red-200 text-base md:text-lg max-w-2xl mx-auto mb-10">
            Join <strong className="text-white">Kayla Hodges</strong>, founder of Deals &amp; Heels,
            for a FREE live training where she reveals the exact strategies she uses to save
            thousands of dollars every single year — and how you can too.
          </p>

          {/* Webinar Details Badge */}
          <div className="inline-flex flex-col sm:flex-row gap-4 bg-white/10 backdrop-blur border border-white/20 rounded-2xl px-8 py-5 mb-10">
            <div className="flex items-center gap-3 text-white">
              <span className="text-2xl">📅</span>
              <div className="text-left">
                <p className="text-xs text-red-200 uppercase tracking-wide font-medium">Date</p>
                <p className="font-bold">Thursday, April 3, 2026</p>
              </div>
            </div>
            <div className="hidden sm:block w-px bg-white/20" />
            <div className="flex items-center gap-3 text-white">
              <span className="text-2xl">🕖</span>
              <div className="text-left">
                <p className="text-xs text-red-200 uppercase tracking-wide font-medium">Time</p>
                <p className="font-bold">7:00 PM EST</p>
              </div>
            </div>
            <div className="hidden sm:block w-px bg-white/20" />
            <div className="flex items-center gap-3 text-white">
              <span className="text-2xl">💻</span>
              <div className="text-left">
                <p className="text-xs text-red-200 uppercase tracking-wide font-medium">Where</p>
                <p className="font-bold">Online · Zoom Webinar</p>
              </div>
            </div>
          </div>

          <div>
            <a
              href="#register"
              className="inline-block bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-extrabold text-lg px-10 py-4 rounded-full shadow-xl transition transform hover:scale-105"
            >
              Reserve My Free Seat →
            </a>
            <p className="text-red-200 text-sm mt-4">
              🔒 Your info is safe. No spam, ever.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-red-800 py-10 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
          {stats.map((s, i) => (
            <div key={i}>
              <p className="text-4xl font-extrabold">{s.value}</p>
              <p className="text-red-300 text-sm mt-1 font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What You'll Learn */}
      <section className="py-20 px-6 bg-red-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-red-700 uppercase tracking-widest text-sm font-bold mb-2">
              Inside This Free Training
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
              What You'll Learn
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-base">
              No fluff, no filler — just the real deal-finding playbook Kayla has used to
              build a massive following of savvy savers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {learnings.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 shadow-sm border border-red-100 hover:shadow-md hover:border-red-200 transition"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Kayla */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Avatar */}
            <div className="flex flex-col items-center md:items-start">
              <div className="w-56 h-56 rounded-full bg-gradient-to-br from-red-800 to-red-500 flex items-center justify-center text-white text-6xl font-extrabold shadow-2xl mb-6 border-4 border-red-100">
                KH
              </div>
              <div className="flex flex-wrap gap-3">
                {['As Seen on TV', 'Top Savings Expert', '50K+ Community'].map((badge) => (
                  <span
                    key={badge}
                    className="bg-red-50 text-red-700 border border-red-200 rounded-full px-4 py-1.5 text-sm font-semibold"
                  >
                    ✓ {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Bio */}
            <div>
              <p className="text-red-700 uppercase tracking-widest text-sm font-bold mb-3">
                Your Host
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-5">
                Meet Kayla Hodges
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed text-base">
                <p>
                  Kayla Hodges is the founder of <strong className="text-gray-900">Deals &amp; Heels</strong> — one
                  of the fastest-growing deal-finding communities in the country with over
                  50,000 members who save big on everything from groceries to designer fashion.
                </p>
                <p>
                  What started as Kayla's personal mission to stretch every dollar further
                  has turned into a full-blown movement. She's helped her community collectively
                  save <strong className="text-gray-900">over $2 million</strong> through her
                  deal alerts, savings strategies, and live trainings.
                </p>
                <p>
                  Kayla's approach is refreshingly simple: <em>smart shopping isn't about
                  being cheap — it's about being strategic.</em> And she's here to show you exactly how.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-red-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-red-700 uppercase tracking-widest text-sm font-bold mb-2">
              What People Are Saying
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
              Real Results from Real People
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 shadow-sm border border-red-100 hover:shadow-md transition flex flex-col"
              >
                <StarRating count={t.stars} />
                <p className="text-gray-700 leading-relaxed flex-1 mb-6 italic">
                  "{t.quote}"
                </p>
                <div>
                  <p className="font-bold text-gray-900">{t.name}</p>
                  <p className="text-sm text-gray-400">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section id="register" className="py-20 px-6 bg-gradient-to-br from-red-900 to-red-700">
        <div className="max-w-lg mx-auto">
          <div className="text-center mb-10">
            <p className="text-red-300 uppercase tracking-widest text-sm font-bold mb-2">
              Seats Are Limited
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
              Reserve Your Free Spot Now
            </h2>
            <p className="text-red-200 text-base">
              Join thousands of savvy shoppers who are already saving more every day.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            {submitted ? (
              <div className="text-center py-8">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl font-extrabold text-gray-900 mb-2">You're Registered!</h3>
                <p className="text-gray-500 text-base">
                  Check your email for your webinar link and calendar invite.
                  We'll see you on April 3rd at 7 PM EST!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Jane Smith"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">
                    Phone Number <span className="text-gray-400 font-normal text-xs">(optional)</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="(555) 000-0000"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-red-700 hover:bg-red-800 active:bg-red-900 disabled:opacity-70 text-white font-extrabold text-lg py-4 rounded-xl transition transform hover:scale-[1.02] shadow-lg cursor-pointer"
                >
                  {loading ? 'Registering...' : '🔥 Save My Free Seat →'}
                </button>
                <p className="text-center text-gray-400 text-xs">
                  🔒 100% Free · No Credit Card Required · Unsubscribe Anytime
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-12 px-6 text-center">
        <p className="font-extrabold text-white text-xl mb-2">Deals &amp; Heels</p>
        <p className="text-sm mb-1">Founded by Kayla Hodges</p>
        <p className="text-sm">© 2026 Deals &amp; Heels · All Rights Reserved</p>
        <p className="text-xs mt-4 max-w-md mx-auto text-gray-500">
          This webinar is for educational purposes only. Individual results will vary.
          Deals &amp; Heels does not guarantee specific savings outcomes.
        </p>
      </footer>

    </div>
  )
}
