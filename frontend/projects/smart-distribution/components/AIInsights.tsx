'use client'

import { useState } from 'react'
import { Sparkles, Loader2, TrendingUp, AlertCircle, Lightbulb } from 'lucide-react'

interface AIInsightsProps {
  data: any
}

export default function AIInsights({ data }: AIInsightsProps) {
  const [insights, setInsights] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const generateInsights = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/admin/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'insights',
          data: {
            totalRevenue: data.totalRevenue,
            totalSales: data.totalSales,
            collectionRate: data.collectionRate,
            activeDistributors: data.distributorPerformance?.length || 0,
            activeShops: data.topShops?.length || 0
          }
        })
      })

      if (!response.ok) throw new Error('Failed to generate insights')

      const result = await response.json()
      setInsights(result.result)
    } catch (err) {
      setError('Failed to generate AI insights. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-6 shadow-sm border border-purple-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-slate-900">AI-Powered Insights</h2>
            <p className="text-sm text-slate-600">Get intelligent business recommendations</p>
          </div>
        </div>
        <button
          onClick={generateInsights}
          disabled={loading}
          className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-xl transition flex items-center gap-2 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              Generate Insights
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {insights && (
        <div className="bg-white rounded-xl p-5 mt-4 border border-purple-100">
          <div className="prose prose-sm max-w-none">
            <div className="whitespace-pre-wrap text-slate-700 leading-relaxed">
              {insights}
            </div>
          </div>
        </div>
      )}

      {!insights && !loading && !error && (
        <div className="text-center py-8 text-slate-500">
          <Lightbulb className="w-12 h-12 mx-auto mb-3 text-purple-300" />
          <p className="text-sm">Click "Generate Insights" to get AI-powered business recommendations</p>
        </div>
      )}
    </div>
  )
}
