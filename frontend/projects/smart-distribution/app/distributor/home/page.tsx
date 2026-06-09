'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { DollarSign, Store, MapPin, TrendingUp } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

interface Shop {
  id: string
  name: string
  ownerName: string
  balance: number
  lastVisit: string | null
}

export default function DistributorHomePage() {
  const { data: session } = useSession()
  const [shops, setShops] = useState<Shop[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/distributor/shops')
      .then(res => res.json())
      .then(data => {
        // Ensure data is an array
        setShops(Array.isArray(data) ? data : [])
        setLoading(false)
      })
      .catch(() => {
        setShops([])
        setLoading(false)
      })
  }, [])

  const totalBalance = Array.isArray(shops) ? shops.reduce((sum, shop) => sum + shop.balance, 0) : 0
  const today = new Date().toDateString()
  const visitedToday = shops.filter(s => 
    s.lastVisit && new Date(s.lastVisit).toDateString() === today
  ).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-6 text-white">
        <p className="text-amber-100 text-sm">Welcome back,</p>
        <h1 className="text-2xl font-bold mt-1">{session?.user?.name}</h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Total Balance</p>
              <p className="text-lg font-bold text-slate-900">{formatCurrency(totalBalance)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <Store className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">My Shops</p>
              <p className="text-lg font-bold text-slate-900">{shops.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
              <MapPin className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Visited Today</p>
              <p className="text-lg font-bold text-slate-900">{visitedToday}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">This Week</p>
              <p className="text-lg font-bold text-slate-900">-</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Shops */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">My Shops</h2>
        {loading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-500"></div>
          </div>
        ) : shops.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-slate-100">
            <Store className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500">No shops assigned yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {shops.slice(0, 5).map((shop) => (
              <a
                key={shop.id}
                href={`/distributor/shops?id=${shop.id}`}
                className="block bg-white rounded-2xl p-4 shadow-sm border border-slate-100"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-900">{shop.name}</h3>
                    <p className="text-sm text-slate-500">{shop.ownerName}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${shop.balance >= 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                      {formatCurrency(shop.balance)}
                    </p>
                    {shop.lastVisit && (
                      <p className="text-xs text-slate-400">
                        {new Date(shop.lastVisit).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}