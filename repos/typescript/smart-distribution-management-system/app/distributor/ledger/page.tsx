'use client'

import { useEffect, useState } from 'react'
import { FileText, Plus, Minus, X, Calendar, DollarSign, Download, Printer } from 'lucide-react'
import { formatCurrency, formatDateTime } from '@/lib/utils'
import { useSettings } from '@/app/contexts/SettingsContext'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

interface Shop {
  id: string
  name: string
  balance: number
}

interface LedgerEntry {
  id: string
  amountDue: number
  cashReceived: number
  balance: number
  description?: string
  createdAt: string
  distributor: { user: { name: string } }
}

export default function DistributorLedgerPage() {
  const [shops, setShops] = useState<Shop[]>([])
  const [entries, setEntries] = useState<LedgerEntry[]>([])
  const [selectedShopId, setSelectedShopId] = useState('')
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ amount: '', type: 'CREDIT' as 'CREDIT' | 'DEBIT', description: '' })
  const [submitting, setSubmitting] = useState(false)
  const { settings, loading: settingsLoading } = useSettings()

  const fetchEntries = async (shopId: string) => {
    const res = await fetch(`/api/distributor/ledger/${shopId}`)
    const data = await res.json()
    setEntries(data)
  }

  useEffect(() => {
    fetch('/api/distributor/shops')
      .then(res => res.json())
      .then(data => {
        setShops(data)
        if (data.length > 0) {
          setSelectedShopId(data[0].id)
          fetchEntries(data[0].id)
        }
        setLoading(false)
      })
  }, [])

  const handleShopChange = (shopId: string) => {
    setSelectedShopId(shopId)
    fetchEntries(shopId)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedShopId) return
    setSubmitting(true)

    await fetch('/api/distributor/ledger', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        shopId: selectedShopId,
        amount: parseFloat(form.amount),
        type: form.type,
        description: form.description
      })
    })

    setShowModal(false)
    setForm({ amount: '', type: 'CREDIT', description: '' })
    fetchEntries(selectedShopId)

    const res = await fetch('/api/distributor/shops')
    setShops(await res.json())

    setSubmitting(false)
  }

  const generatePDF = () => {
    if (!selectedShop || entries.length === 0) return

    const doc = new jsPDF()

    // Header
    doc.setFontSize(20)
    doc.text(settings?.businessName || 'Business Name', 14, 20)
    doc.setFontSize(12)
    doc.text(`Ledger Report - ${selectedShop.name}`, 14, 30)
    doc.setFontSize(10)
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 14, 36)
    doc.text(`Current Balance: ${formatCurrency(selectedShop.balance, settings?.currencyCode)}`, 14, 42)

    // Table
    autoTable(doc, {
      startY: 50,
      head: [['Date', 'Description', 'Amount Due', 'Cash Received', 'Balance']],
      body: entries.map(e => [
        formatDateTime(e.createdAt).split(',')[0],
        e.description || '-',
        e.amountDue > 0 ? formatCurrency(e.amountDue, settings?.currencyCode) : '-',
        e.cashReceived > 0 ? formatCurrency(e.cashReceived, settings?.currencyCode) : '-',
        formatCurrency(e.balance, settings?.currencyCode)
      ]),
      theme: 'striped',
      headStyles: { fillColor: [245, 158, 11] }
    })

    doc.save(`ledger-${selectedShop.name}-${new Date().toISOString().split('T')[0]}.pdf`)
  }

  const printLedger = () => {
    window.print()
  }

  const selectedShop = shops.find(s => s.id === selectedShopId)

  if (loading || settingsLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-900">Ledger</h1>
        <div className="flex gap-2">
          {selectedShopId && entries.length > 0 && (
            <>
              <button
                onClick={generatePDF}
                className="py-2 px-3 bg-red-500 hover:bg-red-600 text-white font-medium rounded-xl flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                PDF
              </button>
              <button
                onClick={printLedger}
                className="py-2 px-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-xl flex items-center gap-2"
              >
                <Printer className="w-4 h-4" />
                Print
              </button>
            </>
          )}
          {shops.length > 0 && (
            <button
              onClick={() => setShowModal(true)}
              className="py-2 px-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-medium rounded-xl flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Entry
            </button>
          )}
        </div>
      </div>

      {shops.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 text-center border border-slate-100">
          <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500">No shops assigned yet</p>
        </div>
      ) : (
        <>
          <select
            value={selectedShopId}
            onChange={(e) => handleShopChange(e.target.value)}
            className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none bg-white"
          >
            {shops.map((shop) => (
              <option key={shop.id} value={shop.id}>
                {shop.name} - Balance: {formatCurrency(shop.balance, settings?.currencyCode || 'PKR')}
              </option>
            ))}
          </select>

          {selectedShop && (
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
              <p className="text-sm text-slate-500">Current Balance</p>
              <p className={`text-2xl font-bold ${selectedShop.balance >= 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                {formatCurrency(selectedShop.balance, settings?.currencyCode || 'PKR')}
              </p>
            </div>
          )}

          {entries.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center border border-slate-100">
              <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500">No transactions yet for this shop</p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-100">
                <h2 className="font-semibold text-slate-900">Transaction History</h2>
              </div>
              <div className="max-h-[500px] overflow-y-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="text-left px-4 py-3 text-sm font-semibold text-slate-600">Date</th>
                      <th className="text-left px-4 py-3 text-sm font-semibold text-slate-600">Amount Due</th>
                      <th className="text-left px-4 py-3 text-sm font-semibold text-slate-600">Cash Received</th>
                      <th className="text-left px-4 py-3 text-sm font-semibold text-slate-600">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {entries.map((entry) => (
                      <tr key={entry.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3 text-slate-600">
                          {formatDateTime(entry.createdAt).split(',')[0]}
                        </td>
                        <td className="px-4 py-3">
                          {entry.amountDue > 0 ? (
                            <span className="text-red-600 font-medium">
                              +{formatCurrency(entry.amountDue, settings?.currencyCode || 'PKR')}
                            </span>
                          ) : '-'}
                        </td>
                        <td className="px-4 py-3">
                          {entry.cashReceived > 0 ? (
                            <span className="text-emerald-600 font-medium">
                              -{formatCurrency(entry.cashReceived, settings?.currencyCode || 'PKR')}
                            </span>
                          ) : '-'}
                        </td>
                        <td className="px-4 py-3 text-slate-600">{entry.description || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}

      {/* Add Entry Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="font-semibold">Add Ledger Entry</h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-slate-100 rounded-xl">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, type: 'CREDIT' })}
                  className={`py-3 rounded-xl font-medium transition ${
                    form.type === 'CREDIT'
                      ? 'bg-red-100 text-red-700 border-2 border-red-300'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  Credit (+)
                </button>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, type: 'DEBIT' })}
                  className={`py-3 rounded-xl font-medium transition ${
                    form.type === 'DEBIT'
                      ? 'bg-emerald-100 text-emerald-700 border-2 border-emerald-300'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  Debit (-)
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Amount</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
                  placeholder="0.00"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
                <input
                  type="text"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
                  placeholder="Optional note"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold rounded-xl disabled:opacity-50"
              >
                {submitting ? 'Saving...' : 'Save Entry'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}