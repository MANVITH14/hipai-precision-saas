import React from 'react'
import { motion } from 'framer-motion'

function Progress({ value }) {
  return (
    <div className="w-full bg-slate-100 rounded-full h-3">
      <div className="bg-gradient-to-r from-blue-400 to-teal-400 h-3 rounded-full" style={{ width: `${value}%` }} />
    </div>
  )
}

export default function ResultCard({ result }) {
  if (!result) return null

  const statusGreen = result.status === 'Properly Positioned'

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="card max-w-xl mt-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Analysis Results</h3>
        <div className={`px-3 py-1 rounded-full text-sm font-medium ${statusGreen ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {result.status}
        </div>
      </div>

      <div className="mt-4 space-y-4">
        <div>
          <div className="flex justify-between mb-1">
            <div className="text-sm text-slate-600">Symmetry Score</div>
            <div className="text-sm font-semibold">{result.symmetry_score}%</div>
          </div>
          <Progress value={result.symmetry_score} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-slate-50 rounded-md">
            <div className="text-xs text-slate-500">Coccyx–Symphysis Distance</div>
            <div className="text-lg font-semibold">{result.coccyx_symphysis_distance} cm</div>
          </div>
          <div className="p-3 bg-slate-50 rounded-md">
            <div className="text-xs text-slate-500">Lesser Trochanter Size</div>
            <div className="text-lg font-semibold">{result.trochanter_size} mm</div>
          </div>
        </div>

        <div className="text-sm text-slate-600">Confidence: <span className="font-medium">{result.confidence}</span></div>

        <div className="p-3 bg-slate-50 rounded-md text-sm">
          Based on clinical parameters, the AI evaluates positioning accuracy using obturator symmetry, coccyx–symphysis distance (target 1–3 cm), and lesser trochanter size (&lt;5 mm).
        </div>
      </div>
    </motion.div>
  )
}
