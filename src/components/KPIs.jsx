import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function KPIs({ pledges }) {
  const target = 1000000
  const achieved = pledges.length
  const students = pledges.filter(p => p.profile === 'Student').length
  const professionals = pledges.filter(p => p.profile === 'Working Professional').length
  const workshops = 5 // simulated static value

  // smooth number animation
  const [count, setCount] = useState({ achieved: 0, students: 0, professionals: 0 })
  useEffect(() => {
    const duration = 1000
    const start = performance.now()
    const animate = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      setCount({
        achieved: Math.floor(progress * achieved),
        students: Math.floor(progress * students),
        professionals: Math.floor(progress * professionals),
      })
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [achieved, students, professionals])

  const kpis = [
    { title: '🎯 Target Pledges', value: target.toLocaleString(), color: 'from-green-400 to-emerald-500' },
    { title: '🔥 Achieved', value: count.achieved.toLocaleString(), color: 'from-emerald-400 to-green-300' },
    { title: '🎓 Students', value: count.students.toLocaleString(), color: 'from-green-500 to-emerald-400' },
    { title: '💼 Professionals', value: count.professionals.toLocaleString(), color: 'from-emerald-600 to-green-400' },
  ]

  return (
    <section className="my-12 px-4">
      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold text-center text-emerald-300 mb-6"
      >
        🌎 Live Climate Action Stats
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ scale: 1.05 }}
            className={`relative bg-gradient-to-br ${kpi.color} rounded-xl p-[2px] shadow-lg hover:shadow-emerald-500/40 transition-all`}
          >
            <div className="bg-gray-900 rounded-xl p-6 text-center">
              <h3 className="text-gray-400 text-sm tracking-wide">{kpi.title}</h3>
              <p className="mt-2 text-3xl font-extrabold text-white">{kpi.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-center mt-6 text-gray-400 text-sm"
      >
        Including {workshops} workshops conducted so far 🌱
      </motion.div>
    </section>
  )
}
