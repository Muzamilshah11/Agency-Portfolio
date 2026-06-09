'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import toast from 'react-hot-toast'

interface Plan {
  id: string
  name: string
  price: number
  billingCycle: string
  maxDistributors: number
  maxShops: number
  features: string
}

interface CurrentSubscription {
  planId: string
  plan: {
    name: string
    price: number
  }
}

export default function UpgradePage() {
  const router = useRouter()
  const [plans, setPlans] = useState<Plan[]>([])
  const [currentSubscription, setCurrentSubscription] = useState<CurrentSubscription | null>(null)
  const [loading, setLoading] = useState(true)
  const [upgrading, setUpgrading] = useState<string | null>(null)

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
      setCurrentSubscription(subData.subscription)
    } catch (error) {
      console.error('Failed to fetch data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUpgrade = async (planId: string) => {
    if (!confirm('Are you sure you want to change your plan?')) return

    setUpgrading(planId)
    try {
      const res = await fetch('/api/billing/upgrade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId })
      })

      if (res.ok) {
        toast.success('Plan changed successfully! Please complete payment.')
        router.push('/billing/payment')
      } else {
        const data = await res.json()
        toast.error(data.error || 'Failed to change plan')
      }
    } catch (error) {
      console.error('Upgrade error:', error)
      toast.error('Failed to change plan')
    } finally {
      setUpgrading(null)
    }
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
          <Link href="/billing" className="text-blue-600 hover:underline mb-4 inline-block">
            ← Back to Billing
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Change Your Plan</h1>
          <p className="text-gray-600 mt-2">Choose a plan that fits your business needs</p>
        </div>

        {currentSubscription && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
            <p className="text-blue-900">
              <span className="font-semibold">Current Plan:</span> {currentSubscription.plan.name} - PKR {currentSubscription.plan.price.toLocaleString()}
            </p>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => {
            const features = JSON.parse(plan.features || '[]')
            const isCurrent = currentSubscription?.planId === plan.id
            const isUpgrade = currentSubscription && plan.price > currentSubscription.plan.price

            return (
              <div
                key={plan.id}
                className={`bg-white rounded-lg shadow-lg p-8 ${
                  isCurrent ? 'ring-2 ring-blue-600' : ''
                }`}
              >
                {isCurrent && (
                  <div className="bg-blue-600 text-white text-sm font-bold px-3 py-1 rounded-full inline-block mb-4">
                    Current Plan
                  </div>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">
                    PKR {plan.price.toLocaleString()}
                  </span>
                  <span className="text-gray-600">/{plan.billingCycle}</span>
                </div>

                <div className="mb-6">
                  <div className="text-sm text-gray-600 mb-2">
                    <span className="font-semibold">
                      {plan.maxDistributors === -1 ? 'Unlimited' : plan.maxDistributors}
                    </span>{' '}
                    distributors
                  </div>
                  <div className="text-sm text-gray-600">
                    <span className="font-semibold">
                      {plan.maxShops === -1 ? 'Unlimited' : plan.maxShops}
                    </span>{' '}
                    shops
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {features.map((feature: string, index: number) => (
                    <li key={index} className="flex items-start">
                      <svg
                        className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleUpgrade(plan.id)}
                  disabled={isCurrent || upgrading === plan.id}
                  className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                    isCurrent
                      ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      : isUpgrade
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {isCurrent
                    ? 'Current Plan'
                    : upgrading === plan.id
                    ? 'Processing...'
                    : isUpgrade
                    ? 'Upgrade'
                    : 'Downgrade'}
                </button>
              </div>
            )
          })}
        </div>

        <div className="mt-12 bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Plan Change Policy</h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">•</span>
              <span>Upgrades take effect immediately after payment</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">•</span>
              <span>Downgrades take effect at the end of your current billing period</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">•</span>
              <span>You'll be charged the difference for upgrades</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">•</span>
              <span>No refunds for downgrades, but you keep access until period ends</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
