import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CertificateCanvas({ entry, onClose }) {
  const [canvasUrl, setCanvasUrl] = useState('')

  useEffect(() => {
    if (!entry) return
    const canvas = document.createElement('canvas')
    canvas.width = 1400
    canvas.height = 1000
    const ctx = canvas.getContext('2d')

    // Background gradient matching website
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
    grad.addColorStop(0, '#0f2027') // dark blue-black
    grad.addColorStop(0.5, '#203a43') // deep teal
    grad.addColorStop(1, '#2c5364') // lighter teal
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Decorative border
    ctx.strokeStyle = '#10b981' // emerald accent
    ctx.lineWidth = 14
    ctx.setLineDash([20, 10])
    ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80)
    ctx.setLineDash([])

    // Shadow for text
    ctx.shadowColor = 'rgba(0,0,0,0.4)'
    ctx.shadowOffsetX = 2
    ctx.shadowOffsetY = 2
    ctx.shadowBlur = 6

    // Title
    ctx.fillStyle = '#a7f3d0' // light green
    ctx.font = 'bold 90px serif'
    ctx.textAlign = 'center'
    ctx.fillText('Certificate of Climate Action', canvas.width / 2, 180)

    // Subtitle
    ctx.font = '36px serif'
    ctx.fillStyle = '#d1fae5'
    ctx.fillText('This certifies that', canvas.width / 2, 280)

    // Recipient name
    ctx.font = 'bold 80px serif'
    ctx.fillStyle = '#ffffff'
    ctx.fillText(entry.name || 'Anonymous', canvas.width / 2, 400)

    // Motivational message
    ctx.font = '48px serif'
    ctx.fillStyle = '#a7f3d0'
    ctx.fillText('has demonstrated commitment towards a greener planet', canvas.width / 2, 500)

    // Stars
    const stars = Math.max(0, Math.min(5, entry.love || 0))
    ctx.font = '60px serif'
    ctx.fillText('⭐'.repeat(stars), canvas.width / 2, 600)

    // Pledge description
    ctx.font = '36px serif'
    ctx.fillText('By pledging to adopt eco-friendly habits,', canvas.width / 2, 680)
    ctx.fillText('this individual contributes to a sustainable', canvas.width / 2, 740)
    ctx.fillText('and healthier environment for all.', canvas.width / 2, 800)

    // Date
    ctx.font = '32px serif'
    ctx.fillText(`Date: ${entry.date}`, canvas.width / 2, 880)

    setCanvasUrl(canvas.toDataURL('image/png'))
  }, [entry])

  const download = () => {
    if (!canvasUrl) return
    const a = document.createElement('a')
    a.href = canvasUrl
    a.download = 'certificate.png'
    a.click()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        className="bg-gray-900 rounded-2xl shadow-2xl max-w-5xl w-full p-6 overflow-hidden"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold text-emerald-300">Your Certificate</h3>
          <div className="flex gap-2">
            <button
              onClick={download}
              className="bg-emerald-500 hover:bg-emerald-400 text-gray-900 px-4 py-2 rounded-full font-semibold transition"
            >
              Download
            </button>
            <button
              onClick={onClose}
              className="bg-slate-200 hover:bg-slate-300 text-gray-900 px-4 py-2 rounded-full transition"
            >
              Close
            </button>
          </div>
        </div>

        <div className="border-4 border-emerald-500 rounded-xl p-6 bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] text-center text-white">
          <h2 className="text-5xl font-bold mb-6">Certificate of Climate Action</h2>
          <p className="text-2xl mb-4">This certifies that</p>
          <h3 className="text-4xl font-extrabold mb-4">{entry.name}</h3>
          <p className="text-3xl mb-4">has demonstrated commitment towards a greener planet</p>
          <div className="text-5xl mb-6">{'⭐'.repeat(Math.max(0, Math.min(5, entry.love || 0)))}</div>
          <p className="text-2xl mb-2">By pledging to adopt eco-friendly habits,</p>
          <p className="text-2xl mb-2">this individual contributes to a sustainable</p>
          <p className="text-2xl mb-8">and healthier environment for all.</p>
          <p className="text-xl mt-6">Date: {entry.date}</p>
        </div>
      </motion.div>
    </div>
  )
}
