import React from 'react'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-slate-900 to-emerald-900 text-white py-20 rounded-2xl shadow-lg">
      {/* Background decorative orbs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-emerald-600/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-500/20 rounded-full blur-3xl animate-pulse"></div>

      {/* Centered container */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex-1"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-300 to-green-400">
            Take the Climate Action Pledge
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-xl leading-relaxed">
            Small actions by many people lead to big change. Join thousands in pledging
            planet-friendly habits and become part of the global movement 🌎.
          </p>
          <motion.a
            href="#pledge-form"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block mt-8 bg-gradient-to-r from-emerald-500 to-green-400 px-6 py-3 rounded-full text-lg font-semibold text-gray-900 shadow-lg hover:shadow-emerald-500/50 transition-all duration-300"
          >
            Take the Pledge
          </motion.a>
        </motion.div>

        {/* Animated Earth Icon */}
        <motion.div
          className="relative flex items-center justify-center flex-1"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className="w-44 md:w-56 h-44 md:h-56 flex items-center justify-center rounded-full bg-gradient-to-br from-emerald-600 to-green-400 shadow-[0_0_50px_-10px_rgba(16,185,129,0.5)]"
          >
            <span className="text-5xl md:text-6xl">🌍</span>
          </motion.div>
          <div className="absolute inset-0 blur-3xl bg-emerald-400/10 rounded-full"></div>
        </motion.div>
      </div>
    </header>
  )
}
