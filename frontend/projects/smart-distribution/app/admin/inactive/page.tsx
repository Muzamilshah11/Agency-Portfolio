'use client'

import { useEffect, useState } from 'react'
import { AlertTriangle, Store, User, Calendar } from 'lucide-react'

interface InactiveShop {
  shop: { id: string; name: string; ownerName: string; address: string }
  lastVisit: string | null
  daysOverdue: number
  distributorName: string
  threshold: number
}

export default function InactiveShopsPage() {
  const [inactiveShops, setInactiveShops] = useState<InactiveShop[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/admin/inactive-shops')
      .then(res => res.json())
      .then(data => {
        setInactiveShops(data)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Inactive Shops</h1>
        <p className="text-slate-500">Shops that haven&apos;t been visited within the threshold</p>
      </div>

      {inactiveShops.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 shadow-sm border border-slate-100 text-center">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-emerald-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">All Shops Active!</h3>
          <p className="text-slate-500">No shops are overdue for a visit.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {inactiveShops.map((item, index) => (
            <div
              key={`${item.shop.id}-${item.distributorName}-${index}`}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                    <Store className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{item.shop.name}</h3>
                    <p className="text-sm text-slate-500">{item.shop.ownerName}</p>
                    <p className="text-sm text-slate-400 mt-1">{item.shop.address}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                    <AlertTriangle className="w-4 h-4" />
                    {item.daysOverdue} days overdue
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2 text-slate-600">
                  <User className="w-4 h-4" />
                  <span>Distributor: <strong>{item.distributorName}</strong></span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Calendar className="w-4 h-4" />
                  <span>Threshold: {item.threshold} days</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <span>Last visit: {item.lastVisit 
                    ? new Date(item.lastVisit).toLocaleDateString() 
                    : 'Never'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}