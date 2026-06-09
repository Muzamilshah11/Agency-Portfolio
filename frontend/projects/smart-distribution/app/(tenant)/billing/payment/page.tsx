'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import toast from 'react-hot-toast'
import { CreditCard, Building2, Smartphone, Upload, CheckCircle } from 'lucide-react'

interface Plan {
  id: string
  name: string
  price: number
  billingCycle: string
  features: string[]
}

export default function PaymentPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const planId = searchParams.get('planId')

  const [plan, setPlan] = useState<Plan | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<'BANK_TRANSFER' | 'EASYPAISA' | 'JAZZCASH'>('BANK_TRANSFER')
  const [transactionId, setTransactionId] = useState('')
  const [notes, setNotes] = useState('')
  const [paymentProof, setPaymentProof] = useState<File | null>(null)

  useEffect(() => {
    if (planId) {
      fetchPlan()
    } else {
      toast.error('No plan selected')
      router.push('/billing')
    }
  }, [planId])

  const fetchPlan = async () => {
    try {
      const res = await fetch(`/api/billing/plans/${planId}`)
      if (res.ok) {
        const data = await res.json()
        setPlan(data.plan)
      } else {
        toast.error('Failed to load plan details')
        router.push('/billing')
      }
    } catch (error) {
      console.error('Failed to fetch plan:', error)
      toast.error('Failed to load plan details')
    } finally {
      setLoading(false)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB')
        return
      }
      setPaymentProof(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!transactionId.trim()) {
      toast.error('Please enter transaction ID')
      return
    }

    setSubmitting(true)
    try {
      const formData = new FormData()
      formData.append('planId', planId!)
      formData.append('paymentMethod', paymentMethod)
      formData.append('transactionId', transactionId)
      formData.append('notes', notes)
      if (paymentProof) {
        formData.append('paymentProof', paymentProof)
      }

      const res = await fetch('/api/billing/request', {
        method: 'POST',
        body: formData
      })

      if (res.ok) {
        toast.success('Payment request submitted successfully! Awaiting Super Admin approval.')
        router.push('/billing')
      } else {
        const data = await res.json()
        toast.error(data.error || 'Failed to submit payment request')
      }
    } catch (error) {
      console.error('Payment error:', error)
      toast.error('Failed to submit payment request')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    )
  }

  if (!plan) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Plan Not Found</h2>
          <Link href="/billing" className="text-purple-600 hover:underline">
            Go to Billing
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link href="/billing" className="text-purple-600 hover:underline mb-4 inline-block">
            ← Back to Billing
          </Link>
          <h1 className="text-4xl font-bold text-slate-900">Complete Your Purchase</h1>
          <p className="text-slate-600 mt-2">Submit payment details for Super Admin approval</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
              <form onSubmit={handleSubmit}>
                {/* Payment Method */}
                <div className="mb-8">
                  <label className="block text-sm font-semibold text-slate-700 mb-4">
                    <CreditCard className="w-5 h-5 inline mr-2" />
                    Payment Method
                  </label>
                  <div className="space-y-3">
                    <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      paymentMethod === 'BANK_TRANSFER' ? 'border-purple-500 bg-purple-50' : 'border-slate-200 hover:bg-slate-50'
                    }`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="BANK_TRANSFER"
                        checked={paymentMethod === 'BANK_TRANSFER'}
                        onChange={(e) => setPaymentMethod(e.target.value as any)}
                        className="mr-3 text-purple-600"
                      />
                      <Building2 className="w-5 h-5 mr-3 text-slate-600" />
                      <div>
                        <p className="font-semibold text-slate-900">Bank Transfer</p>
                        <p className="text-sm text-slate-600">Transfer to our bank account</p>
                      </div>
                    </label>

                    <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      paymentMethod === 'EASYPAISA' ? 'border-purple-500 bg-purple-50' : 'border-slate-200 hover:bg-slate-50'
                    }`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="EASYPAISA"
                        checked={paymentMethod === 'EASYPAISA'}
                        onChange={(e) => setPaymentMethod(e.target.value as any)}
                        className="mr-3 text-purple-600"
                      />
                      <Smartphone className="w-5 h-5 mr-3 text-slate-600" />
                      <div>
                        <p className="font-semibold text-slate-900">EasyPaisa</p>
                        <p className="text-sm text-slate-600">Pay via EasyPaisa mobile wallet</p>
                      </div>
                    </label>

                    <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      paymentMethod === 'JAZZCASH' ? 'border-purple-500 bg-purple-50' : 'border-slate-200 hover:bg-slate-50'
                    }`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="JAZZCASH"
                        checked={paymentMethod === 'JAZZCASH'}
                        onChange={(e) => setPaymentMethod(e.target.value as any)}
                        className="mr-3 text-purple-600"
                      />
                      <Smartphone className="w-5 h-5 mr-3 text-slate-600" />
                      <div>
                        <p className="font-semibold text-slate-900">JazzCash</p>
                        <p className="text-sm text-slate-600">Pay via JazzCash mobile wallet</p>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Transaction ID */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Transaction ID / Reference Number *
                  </label>
                  <input
                    type="text"
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    placeholder="Enter your transaction ID"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                  <p className="text-sm text-slate-500 mt-2">
                    Enter the transaction ID from your payment receipt
                  </p>
                </div>

                {/* Payment Proof Upload */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    <Upload className="w-4 h-4 inline mr-2" />
                    Payment Proof (Optional)
                  </label>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  {paymentProof && (
                    <p className="text-sm text-green-600 mt-2 flex items-center">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      {paymentProof.name}
                    </p>
                  )}
                  <p className="text-sm text-slate-500 mt-2">
                    Upload screenshot or receipt (Max 5MB)
                  </p>
                </div>

                {/* Notes */}
                <div className="mb-8">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any additional information..."
                    rows={3}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-purple-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-purple-700 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all"
                >
                  {submitting ? 'Submitting...' : 'Submit Payment Request'}
                </button>
              </form>

              {/* Instructions */}
              <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="font-semibold text-blue-900 mb-2">Payment Instructions</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Complete payment using your selected method</li>
                  <li>• Enter the transaction ID from your receipt</li>
                  <li>• Upload payment proof for faster verification</li>
                  <li>• Super Admin will review and approve within 24 hours</li>
                  <li>• Your plan will be activated after approval</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sticky top-6">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h2>

              <div className="mb-6 pb-6 border-b border-slate-200">
                <p className="text-sm text-slate-600 mb-1">Selected Plan</p>
                <p className="text-2xl font-bold text-slate-900">{plan.name}</p>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-slate-600">Plan Price</span>
                  <span className="font-semibold">Rs {plan.price.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Billing Cycle</span>
                  <span className="font-semibold capitalize">{plan.billingCycle}</span>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-lg font-semibold text-slate-900">Total Amount</span>
                  <span className="text-3xl font-bold text-purple-600">
                    Rs {plan.price.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Features */}
              <div className="mt-6 pt-6 border-t border-slate-200">
                <p className="text-sm font-semibold text-slate-700 mb-3">Plan Features:</p>
                <ul className="space-y-2">
                  {plan.features.map((feature: string, idx: number) => (
                    <li key={idx} className="flex items-start text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
