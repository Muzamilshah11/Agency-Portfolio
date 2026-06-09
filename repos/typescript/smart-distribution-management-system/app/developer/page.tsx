'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface BillingStats {
  subscriptions: {
    total: number
    active: number
    trial: number
    expired: number
  }
  payments: {
    totalRevenue: number
    pending: number
    completed: number
  }
  approvals: {
    pending: number
  }
}

export default function DeveloperDashboard() {
  const [stats, setStats] = useState<BillingStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/billing/stats')
      const data = await res.json()
      setStats(data)
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading dashboard...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Developer Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm text-gray-600 mb-2">Total Revenue</div>
            <div className="text-3xl font-bold text-green-600">
              PKR {stats?.payments.totalRevenue.toLocaleString() || 0}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm text-gray-600 mb-2">Active Subscriptions</div>
            <div className="text-3xl font-bold text-blue-600">
              {stats?.subscriptions.active || 0}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm text-gray-600 mb-2">Pending Approvals</div>
            <div className="text-3xl font-bold text-yellow-600">
              {stats?.approvals.pending || 0}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm text-gray-600 mb-2">Pending Payments</div>
            <div className="text-3xl font-bold text-orange-600">
              {stats?.payments.pending || 0}
            </div>
          </div>
        </div>

        {/* Subscription Breakdown */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">Subscription Overview</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <div className="text-sm text-gray-600">Total</div>
              <div className="text-2xl font-bold">{stats?.subscriptions.total || 0}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Active</div>
              <div className="text-2xl font-bold text-green-600">
                {stats?.subscriptions.active || 0}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Trial</div>
              <div className="text-2xl font-bold text-blue-600">
                {stats?.subscriptions.trial || 0}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Expired</div>
              <div className="text-2xl font-bold text-red-600">
                {stats?.subscriptions.expired || 0}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <Link href="/developer/approvals">
            <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <h3 className="text-xl font-bold mb-2">Plan Approvals</h3>
              <p className="text-gray-600 mb-4">
                Review and approve plan change requests from tenants
              </p>
              {stats && stats.approvals.pending > 0 && (
                <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full inline-block text-sm font-semibold">
                  {stats.approvals.pending} pending
                </div>
              )}
            </div>
          </Link>

          <Link href="/developer/payments">
            <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <h3 className="text-xl font-bold mb-2">Payment Verification</h3>
              <p className="text-gray-600 mb-4">
                Verify payment submissions from tenants
              </p>
              {stats && stats.payments.pending > 0 && (
                <div className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full inline-block text-sm font-semibold">
                  {stats.payments.pending} pending
                </div>
              )}
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
