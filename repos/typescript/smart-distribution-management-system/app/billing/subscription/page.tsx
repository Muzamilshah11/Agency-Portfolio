'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface Subscription {
  id: string
  status: string
  startDate: string
  endDate: string
  trialEndDate: string | null
  isTrialUsed: boolean
  paymentMethod: string | null
  plan: {
    name: string
    price: number
    billingCycle: string
    maxDistributors: number
    maxShops: number
  }
  payments: Payment[]
}

interface Payment {
  id: string
  amount: number
  paymentMethod: string
  status: string
  createdAt: string
  paidAt: string | null
}

export default function SubscriptionPage() {
  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [loading, setLoading] = useState(true)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const router = useRouter()

  useEffect(() => {
    fetchSubscription()
  }, [])

  const fetchSubscription = async () => {
    try {
      const res = await fetch('/api/billing/subscription')
      const data = await res.json()
      setSubscription(data.subscription)
    } catch (error) {
      console.error('Failed to fetch subscription:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      TRIAL: 'bg-blue-100 text-blue-800',
      ACTIVE: 'bg-green-100 text-green-800',
      EXPIRED: 'bg-red-100 text-red-800',
      CANCELLED: 'bg-gray-100 text-gray-800',
      PENDING_APPROVAL: 'bg-yellow-100 text-yellow-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-PK', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getDaysRemaining = (endDate: string) => {
    const end = new Date(endDate)
    const now = new Date()
    const diff = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    return diff
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading subscription...</div>
      </div>
    )
  }

  if (!subscription) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">No Active Subscription</h2>
          <p className="text-gray-600 mb-6">Choose a plan to get started</p>
          <button
            onClick={() => router.push('/billing/pricing')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            View Plans
          </button>
        </div>
      </div>
    )
  }

  const daysRemaining = getDaysRemaining(subscription.endDate)

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Subscription Management</h1>

        {/* Current Plan */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold">{subscription.plan.name}</h2>
              <p className="text-gray-600">
                PKR {subscription.plan.price.toLocaleString()}/{subscription.plan.billingCycle}
              </p>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusBadge(subscription.status)}`}>
              {subscription.status.replace('_', ' ')}
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div>
              <p className="text-sm text-gray-600">Start Date</p>
              <p className="font-semibold">{formatDate(subscription.startDate)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">End Date</p>
              <p className="font-semibold">{formatDate(subscription.endDate)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Days Remaining</p>
              <p className="font-semibold text-blue-600">{daysRemaining} days</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Payment Method</p>
              <p className="font-semibold">{subscription.paymentMethod || 'Not set'}</p>
            </div>
          </div>

          <div className="border-t pt-4 mb-6">
            <p className="text-sm text-gray-600 mb-2">Plan Limits:</p>
            <div className="grid md:grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-gray-600">Distributors:</span>
                <span className="font-semibold ml-2">
                  {subscription.plan.maxDistributors === -1 ? 'Unlimited' : `Up to ${subscription.plan.maxDistributors}`}
                </span>
              </div>
              <div>
                <span className="text-gray-600">Shops:</span>
                <span className="font-semibold ml-2">
                  {subscription.plan.maxShops === -1 ? 'Unlimited' : `Up to ${subscription.plan.maxShops}`}
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setShowPaymentModal(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
              Make Payment
            </button>
            <button
              onClick={() => router.push('/billing/pricing')}
              className="border border-gray-300 px-6 py-2 rounded-lg hover:bg-gray-50"
            >
              Change Plan
            </button>
          </div>
        </div>

        {/* Payment History */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-bold mb-4">Payment History</h3>
          {subscription.payments.length === 0 ? (
            <p className="text-gray-600">No payments yet</p>
          ) : (
            <div className="space-y-3">
              {subscription.payments.map((payment) => (
                <div key={payment.id} className="flex justify-between items-center border-b pb-3">
                  <div>
                    <p className="font-semibold">PKR {payment.amount.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">
                      {payment.paymentMethod} • {formatDate(payment.createdAt)}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusBadge(payment.status)}`}>
                    {payment.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Payment Modal */}
        {showPaymentModal && (
          <PaymentModal
            subscription={subscription}
            onClose={() => setShowPaymentModal(false)}
            onSuccess={() => {
              setShowPaymentModal(false)
              fetchSubscription()
            }}
          />
        )}
      </div>
    </div>
  )
}

function PaymentModal({
  subscription,
  onClose,
  onSuccess
}: {
  subscription: Subscription
  onClose: () => void
  onSuccess: () => void
}) {
  const [paymentMethod, setPaymentMethod] = useState<'BANK_TRANSFER' | 'EASYPAISA' | 'JAZZCASH'>('BANK_TRANSFER')
  const [formData, setFormData] = useState({
    phoneNumber: '',
    transactionId: '',
    bankName: '',
    accountNumber: '',
    paymentProof: ''
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      let endpoint = '/api/billing/payment/bank-transfer'
      if (paymentMethod === 'EASYPAISA') endpoint = '/api/billing/payment/easypaisa'
      if (paymentMethod === 'JAZZCASH') endpoint = '/api/billing/payment/jazzcash'

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subscriptionId: subscription.id,
          amount: subscription.plan.price,
          ...formData
        })
      })

      if (res.ok) {
        alert('Payment submitted successfully! Awaiting verification.')
        onSuccess()
      } else {
        const data = await res.json()
        alert(data.error || 'Failed to submit payment')
      }
    } catch (error) {
      console.error('Payment error:', error)
      alert('Failed to submit payment')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
        <h3 className="text-2xl font-bold mb-4">Make Payment</h3>
        <p className="text-gray-600 mb-6">
          Amount: PKR {subscription.plan.price.toLocaleString()}
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Payment Method</label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value as any)}
              className="w-full border rounded-lg px-3 py-2"
            >
              <option value="BANK_TRANSFER">Bank Transfer</option>
              <option value="EASYPAISA">EasyPaisa</option>
              <option value="JAZZCASH">JazzCash</option>
            </select>
          </div>

          {(paymentMethod === 'EASYPAISA' || paymentMethod === 'JAZZCASH') && (
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">Phone Number</label>
              <input
                type="tel"
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
                required
              />
            </div>
          )}

          {paymentMethod === 'BANK_TRANSFER' && (
            <>
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Bank Name</label>
                <input
                  type="text"
                  value={formData.bankName}
                  onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Account Number</label>
                <input
                  type="text"
                  value={formData.accountNumber}
                  onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                  required
                />
              </div>
            </>
          )}

          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Transaction ID</label>
            <input
              type="text"
              value={formData.transactionId}
              onChange={(e) => setFormData({ ...formData, transactionId: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
              required
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
            >
              {loading ? 'Submitting...' : 'Submit Payment'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
