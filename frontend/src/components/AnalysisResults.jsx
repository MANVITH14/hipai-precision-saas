import { motion } from 'framer-motion';

export default function AnalysisResults({ results }) {
  const isProper = results.status === 'Properly Positioned';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">Analysis Results</h3>
        <span
          className={`px-4 py-2 rounded-xl text-sm font-medium ${
            isProper
              ? 'bg-emerald-100 text-emerald-700'
              : 'bg-amber-100 text-amber-700'
          }`}
        >
          {results.status}
        </span>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.3 }}
          className="bg-white rounded-2xl p-6 border border-slate-100 shadow-lg"
        >
          <p className="text-sm font-medium text-slate-600 mb-2">Symmetry Score</p>
          <p className="text-3xl font-bold text-slate-900 mb-3">
            {results.symmetry_score}%
          </p>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(results.symmetry_score, 100)}%` }}
              transition={{ duration: 0.6 }}
              className="h-full bg-teal-500 rounded-full"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.3 }}
          className="bg-white rounded-2xl p-6 border border-slate-100 shadow-lg"
        >
          <p className="text-sm font-medium text-slate-600 mb-2">
            Coccyx–Symphysis Distance
          </p>
          <p className="text-3xl font-bold text-slate-900">
            {results.coccyx_symphysis_distance}{' '}
            <span className="text-lg font-normal text-slate-500">cm</span>
          </p>
          <p className="text-sm text-slate-500 mt-2">Ideal range: 1–3 cm</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.3 }}
          className="bg-white rounded-2xl p-6 border border-slate-100 shadow-lg"
        >
          <p className="text-sm font-medium text-slate-600 mb-2">
            Lesser Trochanter Size
          </p>
          <p className="text-3xl font-bold text-slate-900">
            {results.trochanter_size}{' '}
            <span className="text-lg font-normal text-slate-500">mm</span>
          </p>
          <p className="text-sm text-slate-500 mt-2">Target: &lt; 5 mm</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.3 }}
          className="bg-white rounded-2xl p-6 border border-slate-100 shadow-lg"
        >
          <p className="text-sm font-medium text-slate-600 mb-2">Confidence Score</p>
          <p className="text-3xl font-bold text-slate-900">
            {Math.round(results.confidence * 100)}%
          </p>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden mt-3">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${results.confidence * 100}%` }}
              transition={{ duration: 0.6 }}
              className="h-full bg-blue-500 rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
