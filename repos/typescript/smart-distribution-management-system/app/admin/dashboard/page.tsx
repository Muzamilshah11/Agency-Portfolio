'use client'

import { useEffect, useState } from 'react'
import {
  DollarSign, Users, Store, TrendingUp,
  AlertTriangle, Clock, Calendar
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { useSettings } from '@/app/contexts/SettingsContext'

interface DashboardStats {
  totalOutstanding: number
  activeDistributors: number
  totalShops: number
  inactiveShops: number
  todayVisits: number
  weekVisits: number
  monthVisits: number
}

interface InactiveShop {
  shop: { id: string; name: string; ownerName: string }
  lastVisit: string | null
  daysOverdue: number
  distributorName: string
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [inactiveShops, setInactiveShops] = useState<InactiveShop[]>([])
  const [loading, setLoading] = useState(true)
  const { settings, loading: settingsLoading } = useSettings()

  useEffect(() => {
    Promise.all([
      fetch('/api/admin/dashboard').then(res => res.json()),
      fetch('/api/admin/inactive-shops').then(res => res.json())
    ]).then(([statsData, inactiveData]) => {
      setStats(statsData)
      setInactiveShops(Array.isArray(inactiveData) ? inactiveData : [])
      setLoading(false)
    }).catch(err => {
      console.error('Dashboard error:', err)
      setStats(null)
      setInactiveShops([])
      setLoading(false)
    })
  }, [])

  if (loading || settingsLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500">Welcome back! Here&apos;s your business overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Outstanding</p>
              <p className="text-2xl font-bold text-slate-900">
                {formatCurrency(stats?.totalOutstanding || 0, settings?.currencyCode || 'PKR')}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Active Distributors</p>
              <p className="text-2xl font-bold text-slate-900">
                {stats?.activeDistributors || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Store className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Shops</p>
              <p className="text-2xl font-bold text-slate-900">
                {stats?.totalShops || 0}
              </p>
            </div>
          </div>
        </div>

        <div className={`bg-white rounded-2xl p-6 shadow-sm border ${
          (stats?.inactiveShops || 0) > 0 ? 'border-red-200 bg-red-50' : 'border-slate-100'
        }`}>
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              (stats?.inactiveShops || 0) > 0 ? 'bg-red-100' : 'bg-slate-100'
            }`}>
              <AlertTriangle className={`w-6 h-6 ${
                (stats?.inactiveShops || 0) > 0 ? 'text-red-600' : 'text-slate-600'
              }`} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Inactive Shops</p>
              <p className={`text-2xl font-bold ${
                (stats?.inactiveShops || 0) > 0 ? 'text-red-600' : 'text-slate-900'
              }`}>
                {stats?.inactiveShops || 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Visit Stats */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Visit Statistics</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 bg-slate-50 rounded-xl">
            <Calendar className="w-6 h-6 text-amber-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-slate-900">{stats?.todayVisits || 0}</p>
            <p className="text-sm text-slate-500">Today</p>
          </div>
          <div className="text-center p-4 bg-slate-50 rounded-xl">
            <Clock className="w-6 h-6 text-blue-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-slate-900">{stats?.weekVisits || 0}</p>
            <p className="text-sm text-slate-500">This Week</p>
          </div>
          <div className="text-center p-4 bg-slate-50 rounded-xl">
            <TrendingUp className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-slate-900">{stats?.monthVisits || 0}</p>
            <p className="text-sm text-slate-500">This Month</p>
          </div>
        </div>
      </div>

      {/* Inactive Shops Alert */}
      {inactiveShops.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-6 h-6 text-red-600" />
            <h2 className="text-lg font-semibold text-red-900">
              Inactive Shop Alerts ({inactiveShops.length})
            </h2>
          </div>
          <div className="space-y-3">
            {inactiveShops.slice(0, 5).map((item) => (
              <div
                key={item.shop.id}
                className="flex items-center justify-between p-3 bg-white rounded-xl border border-red-100"
              >
                <div>
                  <p className="font-medium text-slate-900">{item.shop.name}</p>
                  <p className="text-sm text-slate-500">
                    Owner: {item.shop.ownerName} • Distributor: {item.distributorName}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-red-600 font-semibold">{item.daysOverdue} days overdue</p>
                  <p className="text-xs text-slate-500">
                    Last visit: {item.lastVisit ? new Date(item.lastVisit).toLocaleDateString() : 'Never'}
                  </p>
                </div>
              </div>
            ))}
          </div>
          {inactiveShops.length > 5 && (
            <a
              href="/admin/inactive"
              className="block mt-4 text-center text-red-600 font-medium hover:underline"
            >
              View all {inactiveShops.length} inactive shops →
            </a>
          )}
        </div>
      )}
    </div>
  )
}