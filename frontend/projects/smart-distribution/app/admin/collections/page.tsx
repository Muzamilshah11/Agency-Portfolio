'use client'

import { useState, useEffect } from 'react'
import { DollarSign, Search, TrendingUp, AlertCircle } from 'lucide-react'

interface Shop {
  id: string
  name: string
  ownerName: string
  currentBalance: number
  phone: string
}

export default function CollectionsPage() {
  const [shops, setShops] = useState<Shop[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [totalOutstanding, setTotalOutstanding] = useState(0)

  useEffect(() => {
    fetchShops()
  }, [])

  const fetchShops = async () => {
    try {
      const response = await fetch('/api/admin/shops')
      const data = await response.json()
      if (data.shops) {
        setShops(data.shops)
        const total = data.shops.reduce((sum: number, shop: Shop) => sum + shop.currentBalance, 0)
        setTotalOutstanding(total)
      }
    } catch (error) {
      console.error('Error fetching shops:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredShops = shops.filter(shop =>
    shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    shop.ownerName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const shopsWithBalance = filteredShops.filter(shop => shop.currentBalance > 0)

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div id="collections-header" className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Collections</h1>
          <p className="text-slate-600 mt-1">Track outstanding balances and payments</p>
        </div>
        <button
          id="collect-payment-button"
          className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-medium transition flex items-center gap-2"
          onClick={() => alert('Payment collection feature coming soon!')}
        >
          <DollarSign className="w-5 h-5" />
          Collect Payment
        </button>
      </div>

      {/* Outstanding Summary */}
      <div id="outstanding-summary" className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <p className="text-red-100">Total Outstanding</p>
            <AlertCircle className="w-5 h-5 text-red-200" />
          </div>
          <p className="text-3xl font-bold">Rs. {totalOutstanding.toLocaleString()}</p>
          <p className="text-sm text-red-100 mt-2">Across {shopsWithBalance.length} shops</p>
        </div>

        <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <p className="text-amber-100">Shops with Balance</p>
            <TrendingUp className="w-5 h-5 text-amber-200" />
          </div>
          <p className="text-3xl font-bold">{shopsWithBalance.length}</p>
          <p className="text-sm text-amber-100 mt-2">Need collection</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <p className="text-green-100">Average Balance</p>
            <DollarSign className="w-5 h-5 text-green-200" />
          </div>
          <p className="text-3xl font-bold">
            Rs. {shopsWithBalance.length > 0 ? Math.round(totalOutstanding / shopsWithBalance.length).toLocaleString() : 0}
          </p>
          <p className="text-sm text-green-100 mt-2">Per shop</p>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search shops by name or owner..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Collections Table */}
      <div id="collections-table" className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Shop Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Owner</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Phone</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-slate-900">Outstanding Balance</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-slate-900">Status</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-slate-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {shopsWithBalance.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                    <DollarSign className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                    <p className="font-medium">No outstanding balances</p>
                    <p className="text-sm mt-1">All shops have cleared their payments!</p>
                  </td>
                </tr>
              ) : (
                shopsWithBalance.map((shop) => (
                  <tr key={shop.id} className="hover:bg-slate-50 transition">
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-900">{shop.name}</p>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{shop.ownerName}</td>
                    <td className="px-6 py-4 text-slate-600">{shop.phone || 'N/A'}</td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-semibold text-red-600">
                        Rs. {shop.currentBalance.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                        shop.currentBalance > 50000
                          ? 'bg-red-100 text-red-700'
                          : shop.currentBalance > 20000
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {shop.currentBalance > 50000 ? 'High' : shop.currentBalance > 20000 ? 'Medium' : 'Low'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => alert(`Collect payment from ${shop.name}`)}
                        className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm font-medium transition"
                      >
                        Collect
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
