'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Check, Zap, TrendingUp, Shield, Users, BarChart3, Truck, Warehouse, Brain, Clock, Headphones, Lock } from 'lucide-react'

interface BillingPlan {
  id: string
  name: string
  price: number
  billingCycle: string
  maxDistributors: number
  maxShops: number
  features: string
  trialDays: number
}

export default function PricingPage() {
  const [plans, setPlans] = useState<BillingPlan[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [billingType, setBillingType] = useState<'PERSONAL' | 'BUSINESS'>('PERSONAL')
  const [currentPlan, setCurrentPlan] = useState<string>('FREE')
  const router = useRouter()

  useEffect(() => {
    fetchPlans()
    fetchCurrentSubscription()
  }, [])

  const fetchCurrentSubscription = async () => {
    try {
      const res = await fetch('/api/billing/subscription')
      const data = await res.json()
      if (data.subscription?.plan?.name) {
        setCurrentPlan(data.subscription.plan.name.toUpperCase())
      }
    } catch (error) {
      console.error('Failed to fetch current subscription:', error)
    }
  }

  const fetchPlans = async () => {
    try {
      const res = await fetch('/api/billing/plans')
      const data = await res.json()
      setPlans(data.plans || [])
    } catch (error) {
      console.error('Failed to fetch plans:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSelectPlan = async (planId: string, planName: string) => {
    if (planName === currentPlan) return

    setSelectedPlan(planId)
    try {
      const res = await fetch('/api/billing/subscription/upgrade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId })
      })

      if (res.ok) {
        alert('Plan request submitted successfully! Awaiting developer approval.')
        router.push('/billing/subscription')
      } else {
        const data = await res.json()
        alert(data.error || 'Failed to submit plan request')
      }
    } catch (error) {
      console.error('Failed to select plan:', error)
      alert('Failed to submit plan request')
    } finally {
      setSelectedPlan(null)
    }
  }

  const pricingData = [
    {
      name: 'FREE',
      displayName: 'Free',
      price: 0,
      description: 'A simple DMS for essentials.',
      features: [
        { icon: BarChart3, text: 'Get simple logistics data' },
        { icon: Clock, text: 'Have basic inventory queries' },
        { icon: TrendingUp, text: 'Try out basic reporting' },
        { icon: Clock, text: 'Save limited history' }
      ],
      popular: false,
      buttonColor: 'bg-slate-200 text-slate-500 cursor-not-allowed',
      borderColor: 'border-slate-200'
    },
    {
      name: 'GO',
      displayName: 'Go',
      price: 1400,
      description: 'Expand your distribution network.',
      features: [
        { icon: Truck, text: 'Track shipments & inventory in real-time' },
        { icon: BarChart3, text: 'Generate detailed reports' },
        { icon: Users, text: 'Manage basic partner data' },
        { icon: Users, text: '3 users included' }
      ],
      popular: false,
      buttonColor: 'bg-slate-900 text-white hover:bg-slate-800',
      borderColor: 'border-slate-200'
    },
    {
      name: 'PLUS',
      displayName: 'Plus',
      price: 5700,
      description: 'Optimize and automate your logistics.',
      features: [
        { icon: Truck, text: 'Route optimization & fleet tracking' },
        { icon: Warehouse, text: 'Multi-warehouse management' },
        { icon: BarChart3, text: 'Advanced analytics dashboards' },
        { icon: Zap, text: 'Automated distribution workflows' },
        { icon: Users, text: 'Customer & supplier portal access' },
        { icon: Brain, text: 'Predictive demand forecasting (Codex-style AI)' },
        { icon: Users, text: '10 users included' }
      ],
      popular: true,
      buttonColor: 'bg-purple-600 text-white hover:bg-purple-700',
      borderColor: 'border-purple-400'
    },
    {
      name: 'PRO',
      displayName: 'Pro',
      price: 49900,
      description: 'The ultimate solution for enterprise distribution.',
      features: [
        { icon: Shield, text: 'Full-scale logistics management' },
        { icon: Zap, text: 'API integrations & custom hooks' },
        { icon: Headphones, text: 'Priority 24/7 support' },
        { icon: Users, text: 'Dedicated account manager' },
        { icon: BarChart3, text: 'Unlimited data capacity' },
        { icon: Lock, text: 'Enterprise guardrails & security' },
        { icon: Users, text: '50+ users included' }
      ],
      popular: false,
      buttonColor: 'bg-slate-900 text-white hover:bg-slate-800',
      borderColor: 'border-slate-200'
    }
  ]

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-6">
            UPGRADE YOUR PLAN
          </h1>

          {/* Toggle Button */}
          <div className="inline-flex items-center bg-white rounded-full p-1 shadow-sm border border-slate-200">
            <button
              onClick={() => setBillingType('PERSONAL')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                billingType === 'PERSONAL'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              PERSONAL
            </button>
            <button
              onClick={() => setBillingType('BUSINESS')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                billingType === 'BUSINESS'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              BUSINESS
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {pricingData.map((plan) => {
            const isCurrentPlan = plan.name === currentPlan
            const Icon = plan.features[0].icon

            return (
              <div
                key={plan.name}
                className={`relative bg-white rounded-2xl p-6 shadow-sm border-2 transition-all hover:shadow-lg ${
                  plan.popular
                    ? 'border-purple-400 shadow-purple-100'
                    : plan.borderColor
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-3 right-6">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700 border border-purple-300">
                      POPULAR
                    </span>
                  </div>
                )}

                {/* Plan Name */}
                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  {plan.displayName}
                </h3>

                {/* Price */}
                <div className="mb-4">
                  <span className={`font-bold text-slate-900 ${
                    plan.popular ? 'text-5xl' : 'text-4xl'
                  }`}>
                    Rs {plan.price.toLocaleString()}
                  </span>
                  <span className="text-slate-600 text-sm"> / month</span>
                </div>

                {/* Description */}
                <p className="text-slate-600 text-sm mb-6">
                  {plan.description}
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => {
                    const FeatureIcon = feature.icon
                    return (
                      <li key={index} className="flex items-start gap-2">
                        <FeatureIcon className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-slate-700">{feature.text}</span>
                      </li>
                    )
                  })}
                </ul>

                {/* Button */}
                <button
                  onClick={() => !isCurrentPlan && handleSelectPlan(plan.name.toLowerCase(), plan.name)}
                  disabled={isCurrentPlan || selectedPlan === plan.name}
                  className={`w-full py-3 rounded-lg font-semibold transition-all ${
                    isCurrentPlan
                      ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      : selectedPlan === plan.name
                      ? 'bg-slate-400 text-white cursor-wait'
                      : plan.buttonColor
                  }`}
                >
                  {isCurrentPlan
                    ? 'Your Current Plan'
                    : selectedPlan === plan.name
                    ? 'Processing...'
                    : `Upgrade to ${plan.displayName}`}
                </button>
              </div>
            )
          })}
        </div>

        {/* Footer */}
        <div className="text-center mb-4">
          <p className="text-sm text-slate-500">
            Have an existing plan?{' '}
            <a href="/billing/subscription" className="text-purple-600 hover:text-purple-700 font-medium">
              See billing help
            </a>
          </p>
        </div>

        {/* Watermark */}
        <div className="flex justify-end items-center gap-2 opacity-40">
          <span className="text-xs text-slate-600 font-medium">Activate</span>
          <div className="flex items-center gap-1">
            <div className="w-6 h-6 bg-orange-500 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">D</span>
            </div>
            <span className="text-xs text-slate-600 font-semibold">MS</span>
          </div>
        </div>
      </div>
    </div>
  )
}
