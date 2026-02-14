import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { analyzeXray } from '../services/api';
import XrayUpload from '../components/XrayUpload';
import AnalysisResults from '../components/AnalysisResults';

export default function DashboardPage() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    if (!file) {
      setResults(null);
      setError(null);
    }
  };

  const handleAnalyze = async (file) => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResults(null);
    try {
      const data = await analyzeXray(file);
      setResults(data);
    } catch (err) {
      const isNetworkError = err.code === 'ERR_NETWORK' || err.message === 'Network Error';
      const message = isNetworkError
        ? 'Cannot reach the backend. Make sure it is running: cd backend && venv\\Scripts\\python.exe -m uvicorn app.main:app --reload --port 8000'
        : err.response?.data?.detail || err.message || 'Analysis failed';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen -m-8 p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-bold text-slate-900">X-ray Analysis</h1>
        <p className="text-slate-600 mt-1">
          Upload a hip X-ray image for AI-powered positioning quality analysis.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1"
        >
          <XrayUpload
            selectedFile={selectedFile}
            onFileSelect={handleFileSelect}
            onAnalyze={handleAnalyze}
            loading={loading}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                key="error"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="p-6 bg-red-50 border border-red-200 rounded-2xl text-red-700 shadow-lg"
              >
                {error}
              </motion.div>
            )}
            {results && (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <AnalysisResults results={results} />
              </motion.div>
            )}
          </AnimatePresence>
          {!loading && !results && !error && (
            <div className="py-16 bg-white rounded-2xl border border-slate-100 shadow-lg text-center text-slate-500">
              <p>Select an X-ray and click Analyze to see results</p>
            </div>
          )}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-10 p-6 bg-teal-50 rounded-2xl border border-teal-100 shadow-lg"
      >
        <h3 className="font-semibold text-slate-900 mb-2">About the Analysis</h3>
        <p className="text-slate-600 text-sm">
          Based on clinical parameters, the AI evaluates positioning accuracy by assessing
          obturator foramen symmetry, coccyx–symphysis distance, and lesser trochanter size.
          Results indicate whether the image meets diagnostic standards or requires repositioning.
        </p>
      </motion.div>
    </div>
  );
}
