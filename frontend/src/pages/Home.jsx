import React from 'react'
import { motion } from 'framer-motion'

const Card = ({ title, children }) => (
  <motion.div whileHover={{ y: -4 }} className="card">
    <h4 className="font-semibold mb-1">{title}</h4>
    <div className="text-sm text-slate-600">{children}</div>
  </motion.div>
)

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <motion.h1 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="text-3xl md:text-4xl font-bold">AI-Assisted Hip Positioning for Precision in X-ray Diagnostics</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 text-slate-600">
            A clinical SaaS tool to reduce diagnostic errors by ensuring precise leg positioning for hip X-rays.
          </motion.p>
          <div className="mt-6">
            <a href="#dashboard" className="px-5 py-3 bg-blue-500 text-white rounded-md">Try the Dashboard</a>
          </div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card">
          <h3 className="font-semibold">Quick Overview</h3>
          <p className="text-sm text-slate-600 mt-2">Two complementary approaches: post-scan AI QC and AI-guided scout imaging for real-time positioning feedback.</p>
        </motion.div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Problem</h2>
        <div className="card">
          <p className="text-slate-700">Initial Problem Statement: Ensuring precise leg positioning for hip X-rays to improve diagnostic accuracy and reduce errors.</p>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Clinical Criteria</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <Card title="Obturator Foramen Symmetry">Evaluate left/right symmetry to ensure pelvic rotation is minimal.</Card>
          <Card title="Coccyx–Symphysis Distance">Target distance between coccyx and pubic symphysis: 1–3 cm.</Card>
          <Card title="Lesser Trochanter Size">Lesser trochanter appearance: expected &lt; 5 mm for proper rotation.</Card>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Solutions</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Card title="Solution 1: Post-scan AI Quality Control">Automated evaluation of obturator symmetry, coccyx–symphysis distance, and trochanter size to flag images for repositioning.</Card>
          <Card title="Solution 2: AI-guided Scout Imaging">Real-time guidance during scout imaging to provide positioning feedback before final exposure.</Card>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Technology Stack</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <Card title="Frontend">React • Tailwind CSS • Framer Motion • React Router • Axios</Card>
          <Card title="Backend">FastAPI • Uvicorn • Modular services • Image upload endpoint</Card>
          <Card title="AI">Dummy analysis now; replace with model service for production.</Card>
        </div>
      </section>

    </div>
  )
}
