import React from 'react'
import { motion } from 'framer-motion'

export default function Why() {
  return (
    <section className="relative my-12 py-12 px-6 md:px-10 rounded-2xl bg-gradient-to-br from-gray-900 via-slate-900 to-emerald-900 shadow-lg overflow-hidden">
      {/* Decorative glow layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-green-400/10 blur-3xl"></div>

      <div className="relative z-10 text-gray-200">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-emerald-300 mb-4 text-center"
        >
          🌿 Why Take Climate Action?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed text-center"
        >
          Every single person has the power to make a difference. The small actions you take each day —
          from conserving energy to reducing waste — are the seeds of a cleaner, safer, and more sustainable planet.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-gray-400 max-w-3xl mx-auto mt-4 text-center"
        >
          Climate change is not just a government issue — it’s a human issue. By making conscious choices, you join a global movement
          of individuals taking responsibility and inspiring others to do the same.
        </motion.p>

        {/* Three key points */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              icon: '🌱',
              title: 'Sustainable Habits',
              desc: 'Turn off lights, reduce plastic use, and choose renewable energy — small steps create lasting change.'
            },
            {
              icon: '🤝',
              title: 'Collective Impact',
              desc: 'When thousands of people pledge together, we influence industries and policies for a better future.'
            },
            {
              icon: '💚',
              title: 'Protect Our Future',
              desc: 'Your actions today safeguard clean air, water, and a livable planet for generations to come.'
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.2, duration: 0.6 }}
              className="bg-white/5 border border-emerald-600/40 rounded-xl p-6 text-center hover:bg-white/10 transition-all"
            >
              <div className="text-5xl mb-3">{item.icon}</div>
              <h3 className="text-xl font-semibold text-emerald-300 mb-2">{item.title}</h3>
              <p className="text-gray-300 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Inspirational Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-12 bg-gradient-to-r from-emerald-500/20 to-green-400/20 border border-emerald-500/30 rounded-xl p-6 text-center text-emerald-200 italic shadow-inner"
        >
          “The greatest threat to our planet is the belief that someone else will save it.” — Robert Swan
        </motion.div>
      </div>
    </section>
  )
}
