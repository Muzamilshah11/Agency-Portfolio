'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import toast from 'react-hot-toast'

interface Payment {
  id: string
  amount: number
  paymentMethod: string
  status: string
  transactionId: string | null
  createdAt: string
  subscription: {
    plan: {
      name: string
    }
    tenant: {
      businessName: string
      slug: string
    }
  }
}

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'PENDING' | 'COMPLETED' | 'FAILED'>('PENDING')
  const [verifying, setVerifying] = useState<string | null>(null)

  useEffect(() => {
    fetchPayments()
  }, [filter])

  const fetchPayments = async () => {
    try {
      const res = await fetch(`/api/super-admin/payments?status=${filter}`)
      const data = await res.json()
      setPayments(data.payments || [])
    } catch (error) {
      console.error('Failed to fetch payments:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleVerify = async (paymentId: string) => {
    if (!confirm('Verify this payment?')) return

    setVerifying(paymentId)
    try {
      const res = await fetch('/api/billing/payment/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentId })
      })

      if (res.ok) {
        toast.success('Payment verified successfully!')
        fetchPayments()
      } else {
        const data = await res.json()
        toast.error(data.error || 'Failed to verify payment')
      }
    } catch (error) {
      console.error('Verification error:', error)
      toast.error('Failed to verify payment')
    } finally {
      setVerifying(null)
    }
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      COMPLETED: 'bg-green-100 text-green-800',
      FAILED: 'bg-red-100 text-red-800',
      REFUNDED: 'bg-gray-100 text-gray-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Link href="/super-admin" className="text-blue-600 hover:underline mb-4 inline-block">
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Payment Verification</h1>
          <p className="text-gray-600 mt-2">Review and verify payment submissions</p>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="flex border-b">
            {(['PENDING', 'COMPLETED', 'FAILED'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`flex-1 py-3 px-4 font-semibold ${
                  filter === status
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Payments List */}
        {payments.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-600">No {filter.toLowerCase()} payments found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {payments.map((payment) => (
              <div key={payment.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      {payment.subscription.tenant.businessName}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {payment.subscription.plan.name} • {payment.subscription.tenant.slug}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(payment.status)}`}>
                    {payment.status}
                  </span>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Amount:</span>
                      <span className="font-semibold ml-2 text-green-600">
                        PKR {payment.amount.toLocaleString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">Method:</span>
                      <span className="font-semibold ml-2">
                        {payment.paymentMethod.replace('_', ' ')}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">Transaction ID:</span>
                      <span className="font-semibold ml-2">{payment.transactionId || 'N/A'}</span>
                    </div>
                  </div>
                </div>

                <div className="text-sm text-gray-500 mb-4">
                  Submitted: {new Date(payment.createdAt).toLocaleString()}
                </div>

                {payment.status === 'PENDING' && (
                  <button
                    onClick={() => handleVerify(payment.id)}
                    disabled={verifying === payment.id}
                    className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-400 font-semibold"
                  >
                    {verifying === payment.id ? 'Verifying...' : 'Verify Payment'}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
