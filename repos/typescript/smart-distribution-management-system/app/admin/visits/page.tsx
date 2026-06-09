'use client'

import { useEffect, useState } from 'react'
import { MapPin, ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { formatDateTime } from '@/lib/utils'

interface Visit {
  id: string
  latitude: number
  longitude: number
  notes?: string
  visitedAt: string
  distributor: { user: { name: string } }
  shop: { name: string; ownerName: string }
}

export default function VisitsPage() {
  const [visits, setVisits] = useState<Visit[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const fetchVisits = async () => {
      setLoading(true)
      const res = await fetch(`/api/admin/visits?limit=20&offset=${page * 20}`)
      const data = await res.json()
      setVisits(data.visits)
      setTotal(data.total)
      setLoading(false)
    }
    fetchVisits()
  }, [page])

  const filteredVisits = visits.filter(v => 
    v.shop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.distributor.user.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const totalPages = Math.ceil(total / 20)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Visit Logs</h1>
        <p className="text-slate-500">Track distributor activity</p>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          placeholder="Search by shop or distributor..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
        />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">Date & Time</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">Shop</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">Distributor</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">Location</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredVisits.map((visit) => (
                <tr key={visit.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-slate-900">{formatDateTime(visit.visitedAt)}</td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-slate-900">{visit.shop.name}</p>
                    <p className="text-sm text-slate-500">{visit.shop.ownerName}</p>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{visit.distributor.user.name}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-600">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">
                        {visit.latitude.toFixed(4)}, {visit.longitude.toFixed(4)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-500 text-sm">
                    {visit.notes || '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredVisits.length === 0 && !loading && (
          <div className="p-8 text-center text-slate-500">No visits found</div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Showing {page * 20 + 1} - {Math.min((page + 1) * 20, total)} of {total}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage(p => Math.max(0, p - 1))}
              disabled={page === 0}
              className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="px-4 py-2 text-sm">
              Page {page + 1} of {totalPages}
            </span>
            <button
              onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
              disabled={page >= totalPages - 1}
              className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}