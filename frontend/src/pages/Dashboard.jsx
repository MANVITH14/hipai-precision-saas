import React, { useState } from 'react'
import UploadCard from '../components/UploadCard'
import ResultCard from '../components/ResultCard'
import { motion } from 'framer-motion'

export default function Dashboard() {
  const [result, setResult] = useState(null)

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Dashboard</h2>
        <div className="text-sm text-slate-600">Upload an AP hip X-ray to evaluate positioning.</div>
      </div>

      <motion.div id="dashboard" className="mt-6 grid md:grid-cols-2 gap-6">
        <UploadCard onResult={(r) => setResult(r)} />
        <div>
          <h4 className="text-lg font-semibold mb-2">Live Preview</h4>
          {!result ? (
            <div className="card">No results yet — upload an X-ray to analyze positioning.</div>
          ) : (
            <ResultCard result={result} />
          )}
        </div>
      </motion.div>
    </div>
  )
}
