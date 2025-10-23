import React, { useState } from 'react'
import { motion } from 'framer-motion'

const themes = [
  { title: 'Energy', items: ['Switch off lights', 'Use energy efficient bulbs', 'Unplug idle devices'] },
  { title: 'Waste', items: ['Avoid single-use plastic', 'Compost organic waste', 'Recycle properly'] },
  { title: 'Lifestyle', items: ['Walk or cycle short trips', 'Carpool when possible', 'Eat more local produce'] }
]

export default function PledgeForm({ onSubmit }) {
  const [form, setForm] = useState({ name: '', email: '', mobile: '', state: '', profile: 'Student', commitments: [] })
  const [error, setError] = useState('')

  const toggleCommit = (tIndex, iIndex) => {
    const key = `${tIndex}-${iIndex}`
    setForm(prev => {
      const has = prev.commitments.includes(key)
      return { ...prev, commitments: has ? prev.commitments.filter(c => c !== key) : [...prev.commitments, key] }
    })
  }

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.mobile) { setError('Please fill required fields'); return }
    setError('')
    const love = form.commitments.length
    onSubmit({ name: form.name, email: form.email, mobile: form.mobile, state: form.state, profile: form.profile, love })
    setForm({ name: '', email: '', mobile: '', state: '', profile: form.profile, commitments: [] })
    alert('Pledge submitted! Your certificate will appear.')
  }

  return (
    <section id="pledge-form" className="relative my-10 py-10 px-6 md:px-10 rounded-2xl bg-gradient-to-br from-gray-900 via-slate-900 to-emerald-900 shadow-lg overflow-hidden">
      {/* soft glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 via-transparent to-green-500/10 blur-2xl"></div>

      <div className="relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-emerald-300 mb-2"
        >
          🌿 Take the Pledge
        </motion.h2>
        <p className="text-gray-300 text-sm mb-6">
          Mobile Number and Email are required for validation but never shown publicly.
        </p>

        <motion.form
          onSubmit={submit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          {[
            { label: 'Name *', name: 'name', type: 'text' },
            { label: 'Email *', name: 'email', type: 'email' },
            { label: 'Mobile *', name: 'mobile', type: 'text' },
            { label: 'State', name: 'state', type: 'text' },
          ].map((f, i) => (
            <div key={i}>
              <label className="block text-sm text-gray-200 mb-1">{f.label}</label>
              <input
                name={f.name}
                type={f.type}
                value={form[f.name]}
                onChange={handle}
                className="w-full rounded-md bg-white/10 border border-emerald-500/40 text-gray-100 p-2 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all"
              />
            </div>
          ))}

          <div>
            <label className="block text-sm text-gray-200 mb-1">Profile</label>
            <select
              name="profile"
              value={form.profile}
              onChange={handle}
              className="w-full rounded-md bg-white/10 border border-emerald-500/40 text-gray-100 p-2 focus:ring-2 focus:ring-emerald-400"
            >
              <option>Student</option>
              <option>Working Professional</option>
              <option>Other</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm text-gray-200 font-medium mb-3">Commitments (pick any)</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {themes.map((t, ti) => (
                <motion.div
                  key={ti}
                  whileHover={{ scale: 1.03 }}
                  className="bg-white/5 border border-emerald-600/40 rounded-lg p-4 hover:bg-white/10 transition-all"
                >
                  <h4 className="text-lg font-semibold text-emerald-300 mb-2">{t.title}</h4>
                  {t.items.map((it, ii) => {
                    const key = `${ti}-${ii}`
                    return (
                      <label key={key} className="block text-gray-300 hover:text-white">
                        <input
                          type="checkbox"
                          checked={form.commitments.includes(key)}
                          onChange={() => toggleCommit(ti, ii)}
                          className="mr-2 accent-emerald-500"
                        />
                        {it}
                      </label>
                    )
                  })}
                </motion.div>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 flex flex-col items-start mt-4">
            {error && <p className="text-red-400 mb-2">{error}</p>}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-emerald-500 to-green-400 text-gray-900 font-semibold px-6 py-3 rounded-full shadow-lg hover:shadow-emerald-500/50 transition-all"
            >
              🌎 Submit Pledge
            </motion.button>
          </div>
        </motion.form>
      </div>
    </section>
  )
}
