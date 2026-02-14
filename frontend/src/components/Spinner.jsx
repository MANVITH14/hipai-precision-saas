import React from 'react'
import { motion } from 'framer-motion'

export default function Spinner() {
  return (
    <div className="flex items-center justify-center p-6">
      <motion.div
        className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-400 to-teal-400"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
      />
    </div>
  )
}
