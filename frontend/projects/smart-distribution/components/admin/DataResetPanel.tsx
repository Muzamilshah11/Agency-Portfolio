'use client'

import { useState, useEffect } from 'react'
import { Trash2, AlertTriangle, Loader2, Database, RefreshCw } from 'lucide-react'

interface DataCounts {
  shops: number
  distributors: number
  products: number
  brands: number
  visits: number
  ledger: number
  chatHistory: number
}

export default function DataResetPanel() {
  const [counts, setCounts] = useState<DataCounts | null>(null)
  const [loading, setLoading] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [resetType, setResetType] = useState<string>('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    loadCounts()
  }, [])

  const loadCounts = async () => {
    try {
      const res = await fetch('/api/admin/data-reset')
      const data = await res.json()
      setCounts(data.counts)
    } catch (error) {
      console.error('Failed to load counts:', error)
    }
  }

  const handleReset = async () => {
    if (!password) {
      setError('Please enter your password')
      return
    }

    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/admin/data-reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resetType, confirmPassword: password })
      })

      const data = await res.json()

      if (data.success) {
        alert(`✓ ${resetType} data reset successfully!`)
        setShowConfirm(false)
        setPassword('')
        loadCounts()
      } else {
        setError(data.error || 'Reset failed')
      }
    } catch (error) {
      setError('Failed to reset data')
    } finally {
      setLoading(false)
    }
  }

  const resetOptions = [
    {
      id: 'all',
      label: 'Reset All Data',
      description: 'Delete all shops, distributors, products, visits, ledger, and chat history',
      icon: Database,
      color: 'red',
      count: counts ? counts.shops + counts.distributors + counts.products + counts.visits + counts.ledger : 0
    },
    {
      id: 'shops',
      label: 'Reset Shops',
      description: 'Delete all shops and related visits/ledger entries',
      icon: Trash2,
      color: 'orange',
      count: counts?.shops || 0
    },
    {
      id: 'distributors',
      label: 'Reset Distributors',
      description: 'Delete all distributors and their data',
      icon: Trash2,
      color: 'orange',
      count: counts?.distributors || 0
    },
    {
      id: 'products',
      label: 'Reset Products & Brands',
      description: 'Delete all products and brands',
      icon: Trash2,
      color: 'yellow',
      count: counts ? (counts.products + counts.brands) : 0
    },
    {
      id: 'ledger',
      label: 'Reset Ledger',
      description: 'Delete all ledger entries and reset shop balances',
      icon: Trash2,
      color: 'yellow',
      count: counts?.ledger || 0
    },
    {
      id: 'visits',
      label: 'Reset Visits',
      description: 'Delete all visit records',
      icon: Trash2,
      color: 'yellow',
      count: counts?.visits || 0
    },
    {
      id: 'chat',
      label: 'Reset Chat History',
      description: 'Delete all AI chatbot conversation history',
      icon: Trash2,
      color: 'yellow',
      count: counts?.chatHistory || 0
    }
  ]

  return (
    <div className="space-y-6">
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex gap-3">
        <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-semibold text-yellow-900 mb-1">Data Reset - Use with Caution</h3>
          <p className="text-sm text-yellow-700">
            This feature allows you to reset your business data. Only your tenant's data will be affected.
            Other businesses using this system will not be impacted.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {resetOptions.map((option) => (
          <div
            key={option.id}
            className={`border-2 rounded-lg p-4 hover:shadow-md transition-shadow ${
              option.color === 'red' ? 'border-red-200 bg-red-50' :
              option.color === 'orange' ? 'border-orange-200 bg-orange-50' :
              'border-yellow-200 bg-yellow-50'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <option.icon className={`w-5 h-5 ${
                  option.color === 'red' ? 'text-red-600' :
                  option.color === 'orange' ? 'text-orange-600' :
                  'text-yellow-600'
                }`} />
                <div>
                  <h3 className="font-semibold text-gray-900">{option.label}</h3>
                  <p className="text-xs text-gray-600 mt-1">{option.description}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-4">
              <span className="text-sm text-gray-600">
                {option.count} record{option.count !== 1 ? 's' : ''}
              </span>
              <button
                onClick={() => {
                  setResetType(option.id)
                  setShowConfirm(true)
                  setError('')
                  setPassword('')
                }}
                disabled={option.count === 0}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                  option.color === 'red' ? 'bg-red-600 hover:bg-red-700 text-white' :
                  option.color === 'orange' ? 'bg-orange-600 hover:bg-orange-700 text-white' :
                  'bg-yellow-600 hover:bg-yellow-700 text-white'
                }`}
              >
                Reset
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-red-600" />
              <h3 className="text-lg font-semibold text-gray-900">Confirm Data Reset</h3>
            </div>

            <p className="text-sm text-gray-600 mb-4">
              You are about to reset: <strong>{resetOptions.find(o => o.id === resetType)?.label}</strong>
            </p>

            <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
              <p className="text-sm text-red-800 font-medium">⚠️ This action cannot be undone!</p>
              <p className="text-xs text-red-700 mt-1">
                {resetOptions.find(o => o.id === resetType)?.description}
              </p>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter your password to confirm:
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                disabled={loading}
              />
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowConfirm(false)
                  setPassword('')
                  setError('')
                }}
                disabled={loading}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleReset}
                disabled={loading || !password}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Resetting...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" />
                    Confirm Reset
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-end">
        <button
          onClick={loadCounts}
          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh Counts
        </button>
      </div>
    </div>
  )
}
