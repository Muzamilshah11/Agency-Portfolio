'use client'

import { useEffect, useState } from 'react'
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import { Download, TrendingUp, DollarSign, Users, Calendar } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { useSettings } from '@/app/contexts/SettingsContext'
import AIInsights from '@/components/AIInsights'

interface AnalyticsData {
  salesTrend: Array<{ date: string; revenue: number; transactions: number }>
  distributorPerformance: Array<{ name: string; visits: number; revenue: number; sales: number }>
  topShops: Array<{ name: string; revenue: number; sales: number }>
  visitTrend: Array<{ date: string; visits: number }>
  collectionRate: number
  totalRevenue: number
  totalSales: number
}

const COLORS = ['#f59e0b', '#3b82f6', '#10b981', '#ef4444', '#8b5cf6', '#ec4899']

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [range, setRange] = useState('30')
  const { settings } = useSettings()

  useEffect(() => {
    fetchAnalytics()
  }, [range])

  const fetchAnalytics = async () => {
    setLoading(true)
    const res = await fetch(`/api/admin/analytics?range=${range}`)
    const analytics = await res.json()
    setData(analytics)
    setLoading(false)
  }

  const handleExport = async (type: string) => {
    const res = await fetch(`/api/admin/reports/export?type=${type}&range=${range}&format=csv`)
    const blob = await res.blob()
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${type}-report.csv`
    a.click()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Analytics & Reports</h1>
          <p className="text-slate-500">Comprehensive business insights</p>
        </div>
        <div className="flex gap-3">
          <select
            value={range}
            onChange={(e) => setRange(e.target.value)}
            className="px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="7">Last 7 Days</option>
            <option value="30">Last 30 Days</option>
            <option value="90">Last 90 Days</option>
            <option value="365">Last Year</option>
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="w-8 h-8" />
            <div>
              <p className="text-amber-100 text-sm">Total Revenue</p>
              <p className="text-2xl font-bold">{formatCurrency(data?.totalRevenue || 0, settings?.currencyCode || 'PKR')}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-8 h-8" />
            <div>
              <p className="text-blue-100 text-sm">Total Sales</p>
              <p className="text-2xl font-bold">{formatCurrency(data?.totalSales || 0, settings?.currencyCode || 'PKR')}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-8 h-8" />
            <div>
              <p className="text-emerald-100 text-sm">Collection Rate</p>
              <p className="text-2xl font-bold">{data?.collectionRate || 0}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      {data && <AIInsights data={data} />}

      {/* Sales Trend Chart */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">Sales & Revenue Trend</h2>
          <button
            onClick={() => handleExport('ledger')}
            className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-white rounded-xl hover:bg-amber-600"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data?.salesTrend || []}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="#f59e0b" strokeWidth={2} name="Revenue" />
            <Line type="monotone" dataKey="transactions" stroke="#3b82f6" strokeWidth={2} name="Transactions" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Distributor Performance */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">Distributor Performance</h2>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data?.distributorPerformance || []}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="revenue" fill="#f59e0b" name="Revenue" />
            <Bar dataKey="visits" fill="#3b82f6" name="Visits" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Top Shops & Visit Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">Top 10 Shops</h2>
            <button
              onClick={() => handleExport('shops')}
              className="flex items-center gap-2 px-3 py-1.5 text-sm bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200"
            >
              <Download className="w-3 h-3" />
              Export
            </button>
          </div>
          <div className="space-y-3">
            {data?.topShops && data.topShops.length > 0 ? (
              data.topShops.slice(0, 10).map((shop, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                  <div>
                    <p className="font-medium text-slate-900">{shop.name}</p>
                    <p className="text-sm text-slate-500">Sales: {formatCurrency(shop.sales, settings?.currencyCode || 'PKR')}</p>
                  </div>
                  <p className="font-semibold text-emerald-600">{formatCurrency(shop.revenue, settings?.currencyCode || 'PKR')}</p>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-slate-500">
                <p>No shop data available</p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">Visit Trend</h2>
            <button
              onClick={() => handleExport('visits')}
              className="flex items-center gap-2 px-3 py-1.5 text-sm bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200"
            >
              <Download className="w-3 h-3" />
              Export
            </button>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data?.visitTrend || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="visits" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
