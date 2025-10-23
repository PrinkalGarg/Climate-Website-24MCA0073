import React from 'react'
import { motion } from 'framer-motion'

export default function PledgeWall({ pledges }) {
  return (
    <section className="relative my-10 py-6 px-6 md:px-10 rounded-2xl bg-gradient-to-br from-gray-900 via-slate-900 to-emerald-900 shadow-lg overflow-hidden">
      {/* soft glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 via-transparent to-green-500/10 blur-2xl"></div>

      <div className="relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl md:text-3xl font-bold text-emerald-300 mb-4"
        >
          🌿 Public Pledge Wall
        </motion.h2>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-emerald-500/50">
                <th className="p-2 text-gray-200">Pledge ID</th>
                <th className="p-2 text-gray-200">Name</th>
                <th className="p-2 text-gray-200">Date</th>
                <th className="p-2 text-gray-200">State</th>
                <th className="p-2 text-gray-200">Profile</th>
                <th className="p-2 text-gray-200">⭐ Love for Planet</th>
              </tr>
            </thead>
            <tbody>
              {pledges.map((p) => (
                <tr key={p.id} className="border-b border-emerald-500/30 hover:bg-white/10 transition-all">
                  <td className="p-2 text-gray-100">{p.id}</td>
                  <td className="p-2 text-gray-100">{p.name}</td>
                  <td className="p-2 text-gray-100">{p.date}</td>
                  <td className="p-2 text-gray-100">{p.state}</td>
                  <td className="p-2 text-gray-100">{p.profile}</td>
                  <td className="p-2 text-emerald-400">
                    {'⭐'.repeat(Math.max(0, Math.min(5, p.love || 0)))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
