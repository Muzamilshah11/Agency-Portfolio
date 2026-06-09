'use client'

import { useState, useEffect } from 'react'

interface Payment {
  id: string
  subscriptionId: string
  tenantId: string
  amount: number
  paymentMethod: string
  status: string
  transactionId: string | null
  paymentProof: string | null
  paymentDetails: string | null
  paidAt: string | null
  createdAt: string
  subscription: {
    plan: {
      name: string
      billingCycle: string
    }
  }
  tenant: {
    businessName: string
  }
}

export default function DeveloperPaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'PENDING' | 'COMPLETED' | 'FAILED'>('PENDING')
  const [processingId, setProcessingId] = useState<string | null>(null)

  useEffect(() => {
    fetchPayments()
  }, [filter])

  const fetchPayments = async () => {
    try {
      const res = await fetch(`/api/developer/payments?status=${filter}`)
      const data = await res.json()
      setPayments(data.payments || [])
    } catch (error) {
      console.error('Failed to fetch payments:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleVerify = async (paymentId: string) => {
    if (!confirm('Are you sure you want to verify this payment?')) return

    setProcessingId(paymentId)
    try {
      const res = await fetch('/api/billing/payment/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentId })
      })

      if (res.ok) {
        alert('Payment verified successfully!')
        fetchPayments()
      } else {
        const data = await res.json()
        alert(data.error || 'Failed to verify payment')
      }
    } catch (error) {
      console.error('Verification error:', error)
      alert('Failed to verify payment')
    } finally {
      setProcessingId(null)
    }
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-PK', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getPaymentDetails = (payment: Payment) => {
    if (!payment.paymentDetails) return null
    try {
      return JSON.parse(payment.paymentDetails)
    } catch {
      return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Payment Verification</h1>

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
        {loading ? (
          <div className="text-center py-12">
            <div className="text-lg">Loading payments...</div>
          </div>
        ) : payments.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-600">No {filter.toLowerCase()} payments found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {payments.map((payment) => {
              const details = getPaymentDetails(payment)
              return (
                <div key={payment.id} className="bg-white rounded-lg shadow p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{payment.tenant.businessName}</h3>
                      <p className="text-gray-600">
                        {payment.subscription.plan.name} - {payment.subscription.plan.billingCycle}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-600">
                        PKR {payment.amount.toLocaleString()}
                      </p>
                      <p className="text-sm text-gray-500">{formatDate(payment.createdAt)}</p>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Payment Method:</span>
                        <span className="font-semibold ml-2">{payment.paymentMethod.replace('_', ' ')}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Transaction ID:</span>
                        <span className="font-semibold ml-2">{payment.transactionId || 'N/A'}</span>
                      </div>
                      {details?.phoneNumber && (
                        <div>
                          <span className="text-gray-600">Phone Number:</span>
                          <span className="font-semibold ml-2">{details.phoneNumber}</span>
                        </div>
                      )}
                      {details?.bankName && (
                        <>
                          <div>
                            <span className="text-gray-600">Bank Name:</span>
                            <span className="font-semibold ml-2">{details.bankName}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Account Number:</span>
                            <span className="font-semibold ml-2">{details.accountNumber}</span>
                          </div>
                        </>
                      )}
                      {payment.paidAt && (
                        <div>
                          <span className="text-gray-600">Paid At:</span>
                          <span className="font-semibold ml-2">{formatDate(payment.paidAt)}</span>
                        </div>
                      )}
                    </div>

                    {payment.paymentProof && (
                      <div className="mt-4">
                        <span className="text-gray-600 text-sm">Payment Proof:</span>
                        <a
                          href={payment.paymentProof}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline ml-2"
                        >
                          View Document
                        </a>
                      </div>
                    )}
                  </div>

                  {payment.status === 'PENDING' && (
                    <div className="flex gap-4">
                      <button
                        onClick={() => handleVerify(payment.id)}
                        disabled={processingId === payment.id}
                        className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-400"
                      >
                        {processingId === payment.id ? 'Processing...' : 'Verify Payment'}
                      </button>
                    </div>
                  )}

                  {payment.status === 'COMPLETED' && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <p className="text-sm text-green-800 font-semibold">
                        ✓ Payment Verified
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
