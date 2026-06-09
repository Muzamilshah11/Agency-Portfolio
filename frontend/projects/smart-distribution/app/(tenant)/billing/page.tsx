'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import toast from 'react-hot-toast'
import { Check, Zap, TrendingUp, Shield, Users, BarChart3, Truck, Warehouse, Brain, Clock, Headphones, Lock } from 'lucide-react'

interface Subscription {
  id: string
  planId: string
  status: string
  startDate: string
  endDate: string
  trialEndsAt: string | null
  plan: {
    name: string
    price: number
    billingCycle: string
    maxDistributors: number
    maxShops: number
    features: string
  }
}

interface UsageStats {
  currentDistributors: number
  currentShops: number
  maxDistributors: number
  maxShops: number
}

export default function BillingDashboard() {
  const router = useRouter()
  const { data: session } = useSession()
  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [usage, setUsage] = useState<UsageStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [billingType, setBillingType] = useState<'PERSONAL' | 'BUSINESS'>('PERSONAL')
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [availablePlans, setAvailablePlans] = useState<any[]>([])
  const [loadingPlans, setLoadingPlans] = useState(true)

  useEffect(() => {
    // Only ADMIN should see billing page
    if (session?.user?.role === 'DISTRIBUTOR') {
      router.push('/distributor/home')
      return
    }

    if (session?.user?.role === 'DEVELOPER') {
      router.push('/developer')
      return
    }

    if (session?.user?.role === 'SUPER_ADMIN') {
      router.push('/super-admin')
      return
    }

    fetchBillingData()
    fetchAvailablePlans()
  }, [session, router])

  const fetchBillingData = async () => {
    try {
      const [subRes, usageRes] = await Promise.all([
        fetch('/api/billing/subscription'),
        fetch('/api/billing/usage')
      ])

      const subData = await subRes.json()
      const usageData = await usageRes.json()

      setSubscription(subData.subscription)
      setUsage(usageData)
    } catch (error) {
      console.error('Failed to fetch billing data:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchAvailablePlans = async () => {
    try {
      const res = await fetch('/api/billing/plans')
      if (!res.ok) throw new Error('Failed to fetch plans')
      const data = await res.json()
      setAvailablePlans(data.plans || [])
    } catch (error) {
      console.error('Failed to fetch plans:', error)
      toast.error('Failed to load available plans')
    } finally {
      setLoadingPlans(false)
    }
  }

  const featureIconMap: Record<string, any> = {
    'Analytical Analysis': BarChart3,
    'AI Chatbot': Brain,
    'Email Support': Headphones,
    '24/7 Support': Clock,
    'Advanced Reports': TrendingUp,
    'Priority Support': Zap,
    'Basic Dashboard': BarChart3,
    'Data Export': TrendingUp,
    'Basic Reports': BarChart3,
  }

  const transformPlanToDisplay = (plan: any) => {
    const features = Array.isArray(plan.features) ? plan.features : []

    return {
      id: plan.id,
      name: plan.name.toUpperCase().replace(/ /g, '_'),
      displayName: plan.name,
      price: plan.price,
      description: plan.description,
      features: features.map((f: string) => ({
        icon: featureIconMap[f] || Check,
        text: f
      })),
      popular: plan.name === 'Premium Monthly',
      buttonColor: plan.isTrial
        ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
        : plan.name === 'Premium Monthly'
        ? 'bg-purple-600 text-white hover:bg-purple-700'
        : 'bg-slate-900 text-white hover:bg-slate-800',
      borderColor: plan.name === 'Premium Monthly' ? 'border-purple-400' : 'border-slate-200'
    }
  }

  const handleSelectPlan = async (planId: string) => {
    if (planId === subscription?.planId) return

    // Redirect to payment page with selected plan
    router.push(`/billing/payment?planId=${planId}`)
  }

  const pricingData = availablePlans.map(transformPlanToDisplay)

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      TRIAL: 'bg-blue-100 text-blue-800',
      ACTIVE: 'bg-green-100 text-green-800',
      PAYMENT_REQUIRED: 'bg-yellow-100 text-yellow-800',
      EXPIRED: 'bg-red-100 text-red-800',
      CANCELLED: 'bg-gray-100 text-gray-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const getDaysRemaining = (endDate: string) => {
    const end = new Date(endDate)
    const now = new Date()
    const diff = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    return diff
  }

  const getUsagePercentage = (current: number, max: number) => {
    if (max === -1) return 0 // Unlimited
    return Math.round((current / max) * 100)
  }

  if (loading || loadingPlans) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    )
  }

  if (!subscription) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-purple-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">No Active Subscription</h2>
          <p className="text-slate-600 mb-6">
            Your account doesn't have an active subscription yet. Choose a plan below to get started.
          </p>
          <Link
            href="/billing/upgrade"
            className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 font-semibold"
          >
            View Plans & Subscribe
          </Link>
        </div>
      </div>
    )
  }

  const daysRemaining = getDaysRemaining(subscription.endDate)
  const features = JSON.parse(subscription.plan.features || '[]')
  const isUnlimited = subscription.plan.maxDistributors === -1
  const currentPlanName = subscription.plan.name.toUpperCase()

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-6">
            UPGRADE YOUR PLAN
          </h1>

          {/* Toggle Button */}
          <div className="inline-flex items-center bg-white rounded-full p-1 shadow-sm border border-slate-200 mb-8">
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

        {/* Trial/Expiry Warning */}
        {subscription.status === 'TRIAL' && daysRemaining <= 3 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-start">
              <svg className="w-6 h-6 text-yellow-600 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <h3 className="font-bold text-yellow-900">Trial Ending Soon</h3>
                <p className="text-yellow-800 text-sm mt-1">
                  Your trial ends in {daysRemaining} days. Subscribe now to continue using all features.
                </p>
              </div>
            </div>
          </div>
        )}

        {subscription.status === 'PAYMENT_REQUIRED' && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-start">
              <svg className="w-6 h-6 text-red-600 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h3 className="font-bold text-red-900">Payment Required</h3>
                <p className="text-red-800 text-sm mt-1">
                  Your subscription requires payment. Please complete payment to continue.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {pricingData.map((plan) => {
            const isCurrentPlan = plan.id === subscription?.planId

            return (
              <div
                key={plan.id}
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
                  {plan.features.map((feature: any, index: number) => {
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
                  onClick={() => !isCurrentPlan && handleSelectPlan(plan.id)}
                  disabled={isCurrentPlan}
                  className={`w-full py-3 rounded-lg font-semibold transition-all ${
                    isCurrentPlan
                      ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      : plan.buttonColor
                  }`}
                >
                  {isCurrentPlan
                    ? 'Your Current Plan'
                    : `Purchase ${plan.displayName}`}
                </button>
              </div>
            )
          })}
        </div>

        {/* Current Subscription Details */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Current Plan Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Current Subscription Details</h2>

              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{subscription.plan.name}</h3>
                  <p className="text-slate-600">
                    PKR {subscription.plan.price.toLocaleString()}/{subscription.plan.billingCycle}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(subscription.status)}`}>
                  {subscription.status.replace('_', ' ')}
                </span>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div>
                  <p className="text-sm text-slate-600">Start Date</p>
                  <p className="font-semibold">{new Date(subscription.startDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">
                    {subscription.status === 'TRIAL' ? 'Trial Ends' : 'Renewal Date'}
                  </p>
                  <p className="font-semibold">{new Date(subscription.endDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Days Remaining</p>
                  <p className="font-semibold text-purple-600">{daysRemaining} days</p>
                </div>
              </div>

              {subscription.status === 'PAYMENT_REQUIRED' && (
                <Link
                  href="/billing/payment"
                  className="block w-full bg-green-600 text-white text-center py-3 rounded-lg hover:bg-green-700 font-semibold"
                >
                  Make Payment
                </Link>
              )}
            </div>

            {/* Usage Stats */}
            {usage && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mt-6">
                <h3 className="text-xl font-bold mb-4">Usage Statistics</h3>

                {/* Distributors */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold">Distributors</span>
                    <span className="text-sm text-slate-600">
                      {usage.currentDistributors} / {isUnlimited ? 'Unlimited' : usage.maxDistributors}
                    </span>
                  </div>
                  {!isUnlimited && (
                    <>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            getUsagePercentage(usage.currentDistributors, usage.maxDistributors) >= 90
                              ? 'bg-red-500'
                              : getUsagePercentage(usage.currentDistributors, usage.maxDistributors) >= 70
                              ? 'bg-yellow-500'
                              : 'bg-green-500'
                          }`}
                          style={{ width: `${getUsagePercentage(usage.currentDistributors, usage.maxDistributors)}%` }}
                        />
                      </div>
                      {getUsagePercentage(usage.currentDistributors, usage.maxDistributors) >= 80 && (
                        <p className="text-sm text-yellow-600 mt-1">
                          You're approaching your distributor limit. Consider upgrading.
                        </p>
                      )}
                    </>
                  )}
                </div>

                {/* Shops */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold">Shops</span>
                    <span className="text-sm text-slate-600">
                      {usage.currentShops} / {isUnlimited ? 'Unlimited' : usage.maxShops}
                    </span>
                  </div>
                  {!isUnlimited && (
                    <>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            getUsagePercentage(usage.currentShops, usage.maxShops) >= 90
                              ? 'bg-red-500'
                              : getUsagePercentage(usage.currentShops, usage.maxShops) >= 70
                              ? 'bg-yellow-500'
                              : 'bg-green-500'
                          }`}
                          style={{ width: `${getUsagePercentage(usage.currentShops, usage.maxShops)}%` }}
                        />
                      </div>
                      {getUsagePercentage(usage.currentShops, usage.maxShops) >= 80 && (
                        <p className="text-sm text-yellow-600 mt-1">
                          You're approaching your shop limit. Consider upgrading.
                        </p>
                      )}
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6">
              <h3 className="font-bold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Link
                  href="/billing/invoices"
                  className="block w-full text-left px-4 py-3 border border-slate-200 rounded-lg hover:bg-slate-50"
                >
                  <div className="font-semibold">View Invoices</div>
                  <div className="text-sm text-slate-600">Payment history & receipts</div>
                </Link>
                <Link
                  href="/billing/upgrade"
                  className="block w-full text-left px-4 py-3 border border-slate-200 rounded-lg hover:bg-slate-50"
                >
                  <div className="font-semibold">Change Plan</div>
                  <div className="text-sm text-slate-600">Upgrade or downgrade</div>
                </Link>
              </div>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-2xl p-6">
              <h3 className="font-bold text-purple-900 mb-2">Need Help?</h3>
              <p className="text-sm text-purple-800 mb-4">
                Contact our support team for billing questions or assistance.
              </p>
              <a
                href="mailto:support@smartdistribution.com"
                className="text-sm text-purple-600 hover:underline font-semibold"
              >
                support@smartdistribution.com
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mb-4">
          <p className="text-sm text-slate-500">
            Have an existing plan?{' '}
            <Link href="/billing/subscription" className="text-purple-600 hover:text-purple-700 font-medium">
              See billing help
            </Link>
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
