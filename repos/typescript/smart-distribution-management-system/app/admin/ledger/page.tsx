'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { DollarSign, Calendar, Users, Store, Loader2, Download, Bell, FileText } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { useSettings } from '@/app/contexts/SettingsContext'

interface Shop {
  id: string
  name: string
  ownerName: string
  currentBalance: number
}

interface LedgerEntry {
  id: string
  shop: {
    id: string
    name: string
  }
  amountDue: number
  cashReceived: number
  balance: number
  description: string
  createdAt: string
  recordedBy: {
    name: string
  }
}

interface LedgerSummary {
  totalMarketCredit: number
  todaysCollection: number
  totalShops: number
  shopsWithOutstanding: number
}

export default function AdminLedgerPage() {
  const { data: session } = useSession()
  const { settings, loading: settingsLoading } = useSettings()
  const [shops, setShops] = useState<Shop[]>([])
  const [entries, setEntries] = useState<LedgerEntry[]>([])
  const [summary, setSummary] = useState<LedgerSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedShopId, setSelectedShopId] = useState<string | null>(null)
  const [shopEntries, setShopEntries] = useState<LedgerEntry[]>([])
  const [shopLoading, setShopLoading] = useState(false)
  const [agingReport, setAgingReport] = useState<any>(null)
  const [showReminder, setShowReminder] = useState(false)

  useEffect(() => {
    if (session?.user?.role === 'ADMIN') {
      fetchSummary()
      fetchShops()
    }
  }, [session])

  const fetchSummary = async () => {
    try {
      const response = await fetch('/api/admin/ledger/summary')
      const data = await response.json()
      setSummary(data)
    } catch (error) {
      console.error('Error fetching ledger summary:', error)
    }
  }

  const fetchShops = async () => {
    try {
      const response = await fetch('/api/admin/shops')
      const data = await response.json()
      setShops(data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching shops:', error)
      setLoading(false)
    }
  }

  const fetchShopEntries = async (shopId: string) => {
    setShopLoading(true)
    try {
      const response = await fetch(`/api/distributor/ledger/${shopId}`)
      const data = await response.json()
      setShopEntries(data)

      // Fetch aging report
      const agingRes = await fetch(`/api/admin/reports/aging?shopId=${shopId}`)
      const agingData = await agingRes.json()
      setAgingReport(agingData)
    } catch (error) {
      console.error('Error fetching shop entries:', error)
    } finally {
      setShopLoading(false)
    }
  }

  const handleExportLedger = async () => {
    if (!selectedShopId) return
    const res = await fetch(`/api/admin/reports/export?type=ledger&shopId=${selectedShopId}&format=csv`)
    const blob = await res.blob()
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `ledger-${selectedShopId}.csv`
    a.click()
  }

  const handleSendReminder = async () => {
    if (!selectedShopId) return
    const shop = shops.find(s => s.id === selectedShopId)
    if (!shop) return

    try {
      await fetch(`/api/admin/shops/${selectedShopId}/reminder`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'shop@example.com',
          message: `Payment reminder for ${shop.name}. Outstanding balance: ${formatCurrency(shop.currentBalance, settings?.currencyCode || 'PKR')}`
        })
      })
      alert('Reminder sent successfully!')
      setShowReminder(false)
    } catch (error) {
      alert('Failed to send reminder')
    }
  }

  useEffect(() => {
    if (selectedShopId) {
      fetchShopEntries(selectedShopId)
    }
  }, [selectedShopId])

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
        <h1 className="text-2xl font-bold text-slate-900">Ledger Overview</h1>
        <p className="text-slate-500">Manage all financial transactions</p>
      </div>

      {/* Summary Cards */}
      {summary && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Total Market Credit</p>
                <p className="text-2xl font-bold text-slate-900">
                  {formatCurrency(summary.totalMarketCredit, settings?.currencyCode || 'PKR')}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Today's Collection</p>
                <p className="text-2xl font-bold text-slate-900">
                  {formatCurrency(summary.todaysCollection, settings?.currencyCode || 'PKR')}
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
                <p className="text-2xl font-bold text-slate-900">{summary.totalShops}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Shops with Outstanding</p>
                <p className="text-2xl font-bold text-slate-900">{summary.shopsWithOutstanding}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Shop Selection and History */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Shop List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-4 border-b border-slate-100">
              <h2 className="font-semibold text-slate-900">Shops</h2>
            </div>
            <div className="max-h-[600px] overflow-y-auto">
              {shops.map(shop => (
                <div
                  key={shop.id}
                  onClick={() => setSelectedShopId(shop.id)}
                  className={`p-4 border-b border-slate-100 cursor-pointer hover:bg-slate-50 transition ${
                    selectedShopId === shop.id ? 'bg-amber-50 border-amber-200' : ''
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium text-slate-900">{shop.name}</p>
                      <p className="text-sm text-slate-500">{shop.ownerName}</p>
                    </div>
                    <div className="text-right">
                      <p className={`font-semibold ${
                        shop.currentBalance >= 0 ? 'text-red-600' : 'text-emerald-600'
                      }`}>
                        {formatCurrency(shop.currentBalance, settings?.currencyCode || 'PKR')}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Ledger History */}
        <div className="lg:col-span-2 space-y-4">
          {/* Aging Report */}
          {selectedShopId && agingReport && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <h3 className="font-semibold text-slate-900 mb-4">Aging Report</h3>
              <div className="grid grid-cols-5 gap-4">
                <div className="text-center p-3 bg-emerald-50 rounded-xl">
                  <p className="text-xs text-slate-500 mb-1">Current (0-30)</p>
                  <p className="text-lg font-bold text-emerald-600">
                    {formatCurrency(agingReport.current, settings?.currencyCode || 'PKR')}
                  </p>
                </div>
                <div className="text-center p-3 bg-yellow-50 rounded-xl">
                  <p className="text-xs text-slate-500 mb-1">31-60 Days</p>
                  <p className="text-lg font-bold text-yellow-600">
                    {formatCurrency(agingReport.thirty, settings?.currencyCode || 'PKR')}
                  </p>
                </div>
                <div className="text-center p-3 bg-orange-50 rounded-xl">
                  <p className="text-xs text-slate-500 mb-1">61-90 Days</p>
                  <p className="text-lg font-bold text-orange-600">
                    {formatCurrency(agingReport.sixty, settings?.currencyCode || 'PKR')}
                  </p>
                </div>
                <div className="text-center p-3 bg-red-50 rounded-xl">
                  <p className="text-xs text-slate-500 mb-1">90+ Days</p>
                  <p className="text-lg font-bold text-red-600">
                    {formatCurrency(agingReport.ninety, settings?.currencyCode || 'PKR')}
                  </p>
                </div>
                <div className="text-center p-3 bg-slate-50 rounded-xl">
                  <p className="text-xs text-slate-500 mb-1">Total</p>
                  <p className="text-lg font-bold text-slate-900">
                    {formatCurrency(agingReport.total, settings?.currencyCode || 'PKR')}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="font-semibold text-slate-900">
                {selectedShopId
                  ? `Transaction History - ${shops.find(s => s.id === selectedShopId)?.name || 'Unknown Shop'}`
                  : 'Select a shop to view history'}
              </h2>
              {selectedShopId && (
                <div className="flex gap-2">
                  <button
                    onClick={handleExportLedger}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200"
                  >
                    <Download className="w-4 h-4" />
                    Export
                  </button>
                  <button
                    onClick={() => setShowReminder(true)}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm bg-amber-500 text-white rounded-lg hover:bg-amber-600"
                  >
                    <Bell className="w-4 h-4" />
                    Send Reminder
                  </button>
                </div>
              )}
            </div>
            <div className="max-h-[600px] overflow-y-auto">
              {shopLoading ? (
                <div className="p-8 flex items-center justify-center">
                  <Loader2 className="w-6 h-6 animate-spin text-amber-500" />
                </div>
              ) : selectedShopId && shopEntries.length > 0 ? (
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="text-left px-6 py-3 text-sm font-semibold text-slate-600">Date</th>
                      <th className="text-left px-6 py-3 text-sm font-semibold text-slate-600">Amount Due</th>
                      <th className="text-left px-6 py-3 text-sm font-semibold text-slate-600">Cash Received</th>
                      <th className="text-left px-6 py-3 text-sm font-semibold text-slate-600">Balance</th>
                      <th className="text-left px-6 py-3 text-sm font-semibold text-slate-600">Description</th>
                      <th className="text-left px-6 py-3 text-sm font-semibold text-slate-600">Recorded By</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {shopEntries.map(entry => (
                      <tr key={entry.id} className="hover:bg-slate-50">
                        <td className="px-6 py-4 text-slate-600">
                          {new Date(entry.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4">
                          {entry.amountDue > 0 ? (
                            <span className="text-red-600 font-medium">
                              +{formatCurrency(entry.amountDue, settings?.currencyCode || 'PKR')}
                            </span>
                          ) : '-'}
                        </td>
                        <td className="px-6 py-4">
                          {entry.cashReceived > 0 ? (
                            <span className="text-emerald-600 font-medium">
                              -{formatCurrency(entry.cashReceived, settings?.currencyCode || 'PKR')}
                            </span>
                          ) : '-'}
                        </td>
                        <td className="px-6 py-4 font-medium">
                          {formatCurrency(entry.balance, settings?.currencyCode || 'PKR')}
                        </td>
                        <td className="px-6 py-4 text-slate-600">{entry.description || '-'}</td>
                        <td className="px-6 py-4 text-slate-600">{entry.recordedBy.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : selectedShopId ? (
                <div className="p-8 text-center text-slate-500">
                  No transactions found for this shop
                </div>
              ) : (
                <div className="p-8 text-center text-slate-500">
                  Select a shop to view transaction history
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Reminder Modal */}
      {showReminder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Send Payment Reminder</h3>
            <p className="text-slate-600 mb-4">
              Send a payment reminder to {shops.find(s => s.id === selectedShopId)?.name}?
            </p>
            <div className="bg-slate-50 rounded-xl p-4 mb-4">
              <p className="text-sm text-slate-600">Outstanding Balance:</p>
              <p className="text-2xl font-bold text-red-600">
                {formatCurrency(shops.find(s => s.id === selectedShopId)?.currentBalance || 0, settings?.currencyCode || 'PKR')}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowReminder(false)}
                className="flex-1 px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSendReminder}
                className="flex-1 px-4 py-2 bg-amber-500 text-white rounded-xl hover:bg-amber-600"
              >
                Send Reminder
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}