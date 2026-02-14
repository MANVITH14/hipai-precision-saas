import React, { useState } from 'react'
import api from '../services/api'
import Spinner from './Spinner'

export default function UploadCard({ onResult }) {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleFile = (e) => {
    setFile(e.target.files[0])
  }

  const upload = async () => {
    if (!file) return
    setLoading(true)
    setError(null)
    const form = new FormData()
    form.append('file', file)
    try {
      const res = await api.post('/analyze', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      onResult(res.data)
    } catch (err) {
      setError('Upload failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card max-w-md">
      <h3 className="text-lg font-semibold mb-2">Upload X-ray</h3>
      <input type="file" accept="image/*" onChange={handleFile} className="mb-3" />
      {!loading ? (
        <div className="flex items-center space-x-3">
          <button onClick={upload} className="px-4 py-2 bg-blue-500 text-white rounded-md">Analyze</button>
          <button onClick={() => setFile(null)} className="px-3 py-2 border rounded-md">Clear</button>
        </div>
      ) : (
        <Spinner />
      )}
      {error && <div className="text-red-600 mt-2">{error}</div>}
    </div>
  )
}
import React, { useState } from 'react'
import api from '../services/api'
import Spinner from './Spinner'

export default function UploadCard({ onResult }) {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleFile = (e) => {
    setFile(e.target.files[0])
  }

  const upload = async () => {
    if (!file) return
    setLoading(true)
    setError(null)
    const form = new FormData()
    form.append('file', file)
    try {
      const res = await api.post('/analyze', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      onResult(res.data)
    } catch (err) {
      setError('Upload failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card max-w-md">
      <h3 className="text-lg font-semibold mb-2">Upload X-ray</h3>
      <input type="file" accept="image/*" onChange={handleFile} className="mb-3" />
      {!loading ? (
        <div className="flex items-center space-x-3">
          <button onClick={upload} className="px-4 py-2 bg-blue-500 text-white rounded-md">Analyze</button>
          <button onClick={() => setFile(null)} className="px-3 py-2 border rounded-md">Clear</button>
        </div>
      ) : (
        <Spinner />
      )}
      {error && <div className="text-red-600 mt-2">{error}</div>}
    </div>
  )
}
