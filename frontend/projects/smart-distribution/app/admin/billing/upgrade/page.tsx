'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { Check, Zap, Crown, Gift, Loader2, Upload, X } from 'lucide-react'
import toast from 'react-hot-toast'

interface BillingPlan {
  id: string
  name: string
  price: number
  billingCycle: string
  maxDistributors: number
  maxShops: number
  features: string
  description: string
  isTrial: boolean
  trialDays: number
}

interface Subscription {
  id: string
  planId: string
  status: string
  startDate: string
  endDate: string
  plan: BillingPlan
}

export default function AdminBillingUpgradePage() {
  const { data: session } = useSession()
  const [plans, setPlans] = useState<BillingPlan[]>([])
  const [currentSubscription, setCurrentSubscription] = useState<Subscription | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedPlan, setSelectedPlan] = useState<BillingPlan | null>(null)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [paymentData, setPaymentData] = useState({
    paymentMethod: 'BANK_TRANSFER',
    transactionId: '',
    notes: '',
    paymentProof: null as File | null
  })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [plansRes, subRes] = await Promise.all([
        fetch('/api/billing/plans'),
        fetch('/api/billing/subscription')
      ])

      const plansData = await plansRes.json()
      const subData = await subRes.json()

      setPlans(plansData.plans || [])
      setCurrentSubscription(subData.subscription || null)
    } catch (error) {
      console.error('Error fetching data:', error)
      toast.error('Failed to load billing information')
    } finally {
      setLoading(false)
    }
  }

  const handleSelectPlan = (plan: BillingPlan) => {
    setSelectedPlan(plan)
    setShowPaymentModal(true)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPaymentData({ ...paymentData, paymentProof: e.target.files[0] })
    }
  }

  const handleSubmitPayment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedPlan) return

    setSubmitting(true)
    try {
      const formData = new FormData()
      formData.append('planId', selectedPlan.id)
      formData.append('paymentMethod', paymentData.paymentMethod)
      formData.append('transactionId', paymentData.transactionId)
      formData.append('notes', paymentData.notes)
      if (paymentData.paymentProof) {
        formData.append('paymentProof', paymentData.paymentProof)
      }

      const res = await fetch('/api/billing/request', {
        method: 'POST',
        body: formData
      })

      if (res.ok) {
        toast.success('Subscription request submitted! Waiting for approval.')
        setShowPaymentModal(false)
        setSelectedPlan(null)
        setPaymentData({
          paymentMethod: 'BANK_TRANSFER',
          transactionId: '',
          notes: '',
          paymentProof: null
        })
        fetchData()
      } else {
        const error = await res.json()
        toast.error(error.error || 'Failed to submit request')
      }
    } catch (error) {
      console.error('Error submitting payment:', error)
      toast.error('Failed to submit request')
    } finally {
      setSubmitting(false)
    }
  }

  const getPlanIcon = (plan: BillingPlan) => {
    if (plan.isTrial) return Gift
    if (plan.price >= 70000) return Crown
    return Zap
  }

  const getPlanColor = (plan: BillingPlan) => {
    if (plan.isTrial) return 'from-green-500 to-emerald-600'
    if (plan.price >= 70000) return 'from-purple-500 to-indigo-600'
    if (plan.price >= 4000) return 'from-amber-500 to-orange-600'
    return 'from-blue-500 to-cyan-600'
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Subscription Plans</h1>
        <p className="text-slate-600 mt-1">Choose the perfect plan for your business</p>
      </div>

      {/* Current Subscription */}
      {currentSubscription && (
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-6 text-white mb-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-100 text-sm">Current Plan</p>
              <h2 className="text-2xl font-bold mt-1">{currentSubscription.plan.name}</h2>
              <p className="text-amber-100 mt-2">
                Status: <span className="font-semibold">{currentSubscription.status}</span>
              </p>
              <p className="text-amber-100 text-sm mt-1">
                Valid until: {new Date(currentSubscription.endDate).toLocaleDateString()}
              </p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold">Rs {currentSubscription.plan.price.toLocaleString()}</p>
              <p className="text-amber-100 text-sm">/ {currentSubscription.plan.billingCycle}</p>
            </div>
          </div>
        </div>
      )}

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {plans.map((plan) => {
          let features = [];
          try {
            features = typeof plan.features === 'string' ? JSON.parse(plan.features) : (Array.isArray(plan.features) ? plan.features : []);
          } catch (e) {
            console.error('Error parsing features:', e);
            features = [];
          }
          const Icon = getPlanIcon(plan)
          const colorClass = getPlanColor(plan)
          const isCurrentPlan = currentSubscription?.planId === plan.id

          return (
            <div
              key={plan.id}
              className={`relative bg-white rounded-2xl p-6 shadow-lg border-2 transition-all hover:shadow-xl ${
                isCurrentPlan ? 'border-amber-500' : 'border-slate-200'
              }`}
            >
              {/* Icon */}
              <div className={`w-12 h-12 bg-gradient-to-br ${colorClass} rounded-xl flex items-center justify-center mb-4`}>
                <Icon className="w-6 h-6 text-white" />
              </div>

              {/* Plan Name */}
              <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>

              {/* Description */}
              <p className="text-sm text-slate-600 mb-4">{plan.description}</p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-4xl font-bold text-slate-900">
                  {plan.price === 0 ? 'Free' : `Rs ${plan.price.toLocaleString()}`}
                </span>
                {plan.price > 0 && (
                  <span className="text-slate-600 text-sm">
                    {' '}/ {plan.billingCycle === 'YEARLY' ? 'year' : plan.billingCycle === 'TRIAL' ? '2 weeks' : 'month'}
                  </span>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-6">
                {features.map((feature: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              {isCurrentPlan ? (
                <button
                  disabled
                  className="w-full py-3 bg-slate-100 text-slate-500 rounded-lg font-semibold cursor-not-allowed"
                >
                  Current Plan
                </button>
              ) : (
                <button
                  onClick={() => handleSelectPlan(plan)}
                  className={`w-full py-3 bg-gradient-to-r ${colorClass} text-white rounded-lg font-semibold hover:shadow-lg transition-all`}
                >
                  {plan.isTrial ? 'Start Free Trial' : 'Select Plan'}
                </button>
              )}
            </div>
          )
        })}
      </div>

      {/* Payment Modal */}
      {showPaymentModal && selectedPlan && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-slate-900">Complete Payment</h2>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="bg-slate-50 rounded-lg p-4 mb-6">
              <p className="text-sm text-slate-600">Selected Plan</p>
              <p className="text-xl font-bold text-slate-900">{selectedPlan.name}</p>
              <p className="text-2xl font-bold text-amber-600 mt-2">
                Rs {selectedPlan.price.toLocaleString()}
              </p>
            </div>

            <form onSubmit={handleSubmitPayment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Payment Method
                </label>
                <select
                  value={paymentData.paymentMethod}
                  onChange={(e) => setPaymentData({ ...paymentData, paymentMethod: e.target.value })}
                  className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-amber-500"
                  required
                >
                  <option value="BANK_TRANSFER">Bank Transfer</option>
                  <option value="JAZZCASH">JazzCash</option>
                  <option value="EASYPAISA">EasyPaisa</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Transaction ID
                </label>
                <input
                  type="text"
                  value={paymentData.transactionId}
                  onChange={(e) => setPaymentData({ ...paymentData, transactionId: e.target.value })}
                  className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-amber-500"
                  placeholder="Enter transaction ID"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Payment Proof (Screenshot)
                </label>
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 text-center">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                    id="payment-proof"
                  />
                  <label htmlFor="payment-proof" className="cursor-pointer">
                    <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                    <p className="text-sm text-slate-600">
                      {paymentData.paymentProof ? paymentData.paymentProof.name : 'Click to upload'}
                    </p>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Notes (Optional)
                </label>
                <textarea
                  value={paymentData.notes}
                  onChange={(e) => setPaymentData({ ...paymentData, notes: e.target.value })}
                  className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-amber-500"
                  rows={3}
                  placeholder="Any additional information..."
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Submit Request'
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
