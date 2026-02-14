import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function XrayUpload({ selectedFile, onFileSelect, onAnalyze, loading }) {
  const [dragActive, setDragActive] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const inputRef = useRef(null);

  const isImage = (file) => {
    return ['image/jpeg', 'image/jpg', 'image/png'].includes(file?.type);
  };

  const handleFile = (file) => {
    if (!file || !isImage(file)) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    onFileSelect(file);
  };

  const handleClear = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    onFileSelect(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!loading) setDragActive(e.type === 'dragenter' || e.type === 'dragover');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (loading) return;
    const file = e.dataTransfer.files?.[0];
    handleFile(file);
  };

  const handleChange = (e) => {
    const file = e.target.files?.[0];
    handleFile(file);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6"
    >
      <h3 className="font-semibold text-slate-900 mb-4">Upload X-ray Image</h3>

      <AnimatePresence mode="wait">
        {selectedFile && previewUrl ? (
          <motion.div
            key="preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            <div className="relative rounded-2xl overflow-hidden bg-slate-100 aspect-[4/3]">
              <img
                src={previewUrl}
                alt="X-ray preview"
                className="w-full h-full object-contain"
              />
              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-slate-900/60 flex flex-col items-center justify-center"
                >
                  <div className="w-14 h-14 border-4 border-white/30 border-t-white rounded-full animate-spin mb-3" />
                  <p className="text-white font-medium">Analyzing with AI...</p>
                  <p className="text-white/80 text-sm mt-1">Evaluating clinical parameters</p>
                </motion.div>
              )}
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => onAnalyze(selectedFile)}
                disabled={loading}
                className="flex-1 py-3 rounded-xl bg-teal-500 text-white font-medium hover:bg-teal-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {loading ? 'Analyzing...' : 'Analyze'}
              </button>
              <button
                type="button"
                onClick={handleClear}
                disabled={loading}
                className="px-4 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50 transition-colors"
              >
                Change
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => !loading && inputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-colors ${
              dragActive ? 'border-teal-400 bg-teal-50' : 'border-slate-200 hover:border-teal-300 hover:bg-slate-50'
            } ${loading ? 'opacity-60 cursor-not-allowed' : ''}`}
          >
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png"
              onChange={handleChange}
              className="hidden"
              disabled={loading}
            />
            <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">📄</span>
            </div>
            <p className="text-slate-700 font-medium">Drop X-ray image here or click to select</p>
            <p className="text-slate-500 text-sm mt-1">JPEG or PNG</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
