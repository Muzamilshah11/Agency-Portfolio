'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { ArrowLeft, Package, DollarSign, Users, Calendar, CheckCircle, XCircle, Edit, Trash2, Plus, X } from 'lucide-react'
import toast from 'react-hot-toast'

interface Plan {
  id: string
  name: string
  description: string
  price: number
  currency: string
  billingCycle: string
  features: string[]
  disabledFeatures: string[]
  maxUsers: number
  maxDistributors: number
  maxShops: number
  isActive: boolean
  isTrial: boolean
  trialDays: number | null
  createdAt: string
}

interface PlanFormData {
  name: string
  description: string
  price: number
  currency: string
  billingCycle: string
  features: string
  maxUsers: number
  maxDistributors: number
  maxShops: number
  isTrial: boolean
  trialDays: number
}

export default function PlansPage() {
  const { data: session } = useSession()
  const [plans, setPlans] = useState<Plan[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [showPurchaseModal, setShowPurchaseModal] = useState(false)
  const [selectedPlanForPurchase, setSelectedPlanForPurchase] = useState<Plan | null>(null)
  const [editingPlan, setEditingPlan] = useState<Plan | null>(null)
  const [currentSubscription, setCurrentSubscription] = useState<any>(null)
  const [purchaseFormData, setPurchaseFormData] = useState({
    paymentMethod: 'BANK_TRANSFER',
    transactionId: '',
    paymentProof: '',
    notes: ''
  })
  const [formData, setFormData] = useState<PlanFormData>({
    name: '',
    description: '',
    price: 0,
    currency: 'PKR',
    billingCycle: 'MONTHLY',
    features: '',
    maxUsers: 10,
    maxDistributors: 5,
    maxShops: 50,
    isTrial: false,
    trialDays: 30
  })

  // Get user role
  const userRole = session?.user?.role
  const isSuperAdmin = userRole === 'SUPER_ADMIN'
  const isAdmin = userRole === 'ADMIN'

  useEffect(() => {
    fetchPlans()
    if (isAdmin) {
      fetchCurrentSubscription()
    }
  }, [isAdmin])

  const fetchCurrentSubscription = async () => {
    try {
      const res = await fetch('/api/billing/subscription')
      if (res.ok) {
        const data = await res.json()
        setCurrentSubscription(data.subscription)
      }
    } catch (error) {
      console.error('Failed to fetch subscription:', error)
    }
  }

  const fetchPlans = async () => {
    try {
      // Super Admin fetches from super-admin API, Admin from billing API
      const endpoint = isSuperAdmin ? '/api/super-admin/plans' : '/api/billing/plans'
      const res = await fetch(endpoint)
      if (!res.ok) throw new Error('Failed to fetch')
      const data = await res.json()
      setPlans(data.plans || [])
    } catch (error) {
      console.error('Failed to fetch plans:', error)
      toast.error('Failed to load plans')
    } finally {
      setLoading(false)
    }
  }

  const handleOpenCreate = () => {
    setEditingPlan(null)
    setFormData({
      name: '',
      description: '',
      price: 0,
      currency: 'PKR',
      billingCycle: 'MONTHLY',
      features: '',
      maxUsers: 10,
      maxDistributors: 5,
      maxShops: 50,
      isTrial: false,
      trialDays: 30
    })
    setShowModal(true)
  }

  const handleOpenEdit = (plan: Plan) => {
    setEditingPlan(plan)
    setFormData({
      name: plan.name,
      description: plan.description,
      price: plan.price,
      currency: plan.currency,
      billingCycle: plan.billingCycle,
      features: Array.isArray(plan.features) ? plan.features.join('\n') : '',
      maxUsers: plan.maxUsers,
      maxDistributors: plan.maxDistributors,
      maxShops: plan.maxShops,
      isTrial: plan.isTrial || false,
      trialDays: plan.trialDays || 30
    })
    setShowModal(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const featuresArray = formData.features
      .split('\n')
      .map(f => f.trim())
      .filter(f => f.length > 0)

    const payload = {
      ...formData,
      features: featuresArray,
      price: formData.isTrial ? 0 : formData.price
    }

    try {
      const url = editingPlan
        ? `/api/super-admin/plans/${editingPlan.id}`
        : '/api/super-admin/plans'

      const res = await fetch(url, {
        method: editingPlan ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (res.ok) {
        toast.success(`Plan ${editingPlan ? 'updated' : 'created'} successfully`)
        setShowModal(false)
        fetchPlans()
      } else {
        const data = await res.json()
        toast.error(data.error || 'Failed to save plan')
      }
    } catch (error) {
      console.error('Failed to save plan:', error)
      toast.error('Failed to save plan')
    }
  }

  const handleDeletePlan = async (planId: string) => {
    if (!confirm('Are you sure you want to delete this plan?')) return

    try {
      const res = await fetch(`/api/super-admin/plans/${planId}`, {
        method: 'DELETE'
      })

      if (res.ok) {
        toast.success('Plan deleted successfully')
        fetchPlans()
      } else {
        const data = await res.json()
        toast.error(data.error || 'Failed to delete plan')
      }
    } catch (error) {
      console.error('Failed to delete plan:', error)
      toast.error('Failed to delete plan')
    }
  }

  const handleToggleStatus = async (planId: string, currentStatus: boolean) => {
    try {
      const res = await fetch(`/api/super-admin/plans/${planId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !currentStatus })
      })

      if (res.ok) {
        toast.success(`Plan ${!currentStatus ? 'activated' : 'deactivated'} successfully`)
        fetchPlans()
      } else {
        toast.error('Failed to update plan status')
      }
    } catch (error) {
      console.error('Failed to update plan:', error)
      toast.error('Failed to update plan')
    }
  }

  const handleToggleFeature = async (planId: string, feature: string, isCurrentlyDisabled: boolean) => {
    // Only Super Admin can toggle features
    if (!isSuperAdmin) {
      toast.error('Unauthorized: Only Super Admin can toggle features')
      return
    }

    try {
      const plan = plans.find(p => p.id === planId)
      if (!plan) return

      const disabledFeatures = plan.disabledFeatures || []
      const updatedDisabledFeatures = isCurrentlyDisabled
        ? disabledFeatures.filter(f => f !== feature)
        : [...disabledFeatures, feature]

      const res = await fetch(`/api/super-admin/plans/${planId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ disabledFeatures: updatedDisabledFeatures })
      })

      if (res.ok) {
        toast.success(`Feature ${isCurrentlyDisabled ? 'enabled' : 'disabled'} successfully`)
        fetchPlans()
      } else {
        toast.error('Failed to toggle feature')
      }
    } catch (error) {
      console.error('Failed to toggle feature:', error)
      toast.error('Failed to toggle feature')
    }
  }

  const handlePurchasePlan = async (planId: string) => {
    // Only Admin can purchase plans
    if (!isAdmin) {
      toast.error('Unauthorized: Only Admin can purchase plans')
      return
    }

    // Open purchase modal instead of direct submission
    const plan = plans.find(p => p.id === planId)
    if (plan) {
      setSelectedPlanForPurchase(plan)
      setShowPurchaseModal(true)
    }
  }

  const handleSubmitPurchase = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedPlanForPurchase) return

    try {
      const res = await fetch('/api/billing/subscription/upgrade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planId: selectedPlanForPurchase.id,
          paymentMethod: purchaseFormData.paymentMethod,
          transactionId: purchaseFormData.transactionId,
          paymentProof: purchaseFormData.paymentProof,
          notes: purchaseFormData.notes
        })
      })

      if (res.ok) {
        toast.success('Plan purchase request submitted successfully! Awaiting Super Admin approval.')
        setShowPurchaseModal(false)
        setPurchaseFormData({
          paymentMethod: 'BANK_TRANSFER',
          transactionId: '',
          paymentProof: '',
          notes: ''
        })
        fetchCurrentSubscription()
      } else {
        const data = await res.json()
        toast.error(data.error || 'Failed to submit plan request')
      }
    } catch (error) {
      console.error('Failed to purchase plan:', error)
      toast.error('Failed to submit plan request')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href={isSuperAdmin ? "/super-admin" : "/admin/dashboard"}
            className="inline-flex items-center text-slate-600 hover:text-slate-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                {isSuperAdmin ? 'Manage Subscription Plans' : 'Available Plans'}
              </h1>
              <p className="text-slate-600 mt-1">
                {isSuperAdmin
                  ? 'Create and manage pricing plans for your platform'
                  : 'Choose a plan that fits your business needs'}
              </p>
            </div>
            {isSuperAdmin && (
              <button
                onClick={handleOpenCreate}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-5 h-5" />
                Create Plan
              </button>
            )}
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.length === 0 ? (
            <div className="col-span-full bg-white rounded-xl shadow-sm p-12 text-center">
              <Package className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500">No plans found. Create your first plan to get started.</p>
            </div>
          ) : (
            plans.map((plan) => (
              <div
                key={plan.id}
                className={`bg-white rounded-xl shadow-sm overflow-hidden border-2 transition-all hover:shadow-lg ${
                  plan.isActive ? 'border-blue-200' : 'border-slate-200 opacity-75'
                }`}
              >
                {/* Plan Header */}
                <div className={`p-6 ${plan.isTrial ? 'bg-gradient-to-br from-green-50 to-green-100' : 'bg-gradient-to-br from-blue-50 to-blue-100'}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                      <p className="text-sm text-slate-600 mt-1">{plan.description}</p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          plan.isActive
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {plan.isActive ? 'Active' : 'Inactive'}
                      </span>
                      {plan.isTrial && (
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Trial
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-baseline gap-1">
                    {plan.isTrial ? (
                      <>
                        <span className="text-3xl font-bold text-slate-900">FREE</span>
                        <span className="text-slate-600">for {plan.trialDays} days</span>
                      </>
                    ) : (
                      <>
                        <span className="text-3xl font-bold text-slate-900">
                          {plan.currency} {plan.price.toLocaleString()}
                        </span>
                        <span className="text-slate-600">/{plan.billingCycle.toLowerCase()}</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Plan Features */}
                <div className="p-6">
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2 text-sm text-slate-700">
                      <Users className="w-4 h-4 text-blue-600" />
                      <span>Up to {plan.maxUsers} users</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-700">
                      <Users className="w-4 h-4 text-blue-600" />
                      <span>Up to {plan.maxDistributors} distributors</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-700">
                      <Package className="w-4 h-4 text-blue-600" />
                      <span>Up to {plan.maxShops} shops</span>
                    </div>
                  </div>

                  {plan.features && Array.isArray(plan.features) && plan.features.length > 0 && (
                    <div className="mb-6">
                      <p className="text-xs font-semibold text-slate-600 uppercase mb-2">
                        {isSuperAdmin ? 'Features (Click to toggle)' : 'Features'}
                      </p>
                      <ul className="space-y-2">
                        {plan.features.map((feature, idx) => {
                          const isDisabled = plan.disabledFeatures?.includes(feature)
                          return (
                            <li
                              key={idx}
                              className={`flex items-start gap-2 text-sm p-1 rounded transition-colors ${
                                isSuperAdmin ? 'cursor-pointer hover:bg-slate-50' : ''
                              }`}
                              onClick={() => isSuperAdmin && handleToggleFeature(plan.id, feature, isDisabled)}
                              title={isSuperAdmin ? (isDisabled ? 'Click to enable' : 'Click to disable') : ''}
                            >
                              {isDisabled ? (
                                <XCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                              ) : (
                                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                              )}
                              <span className={isDisabled ? 'line-through text-slate-400' : 'text-slate-700'}>
                                {feature}
                              </span>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  )}

                  {/* Actions - Role-based rendering */}
                  <div className="flex gap-2 pt-4 border-t border-slate-200">
                    {isSuperAdmin ? (
                      // Super Admin Actions
                      <>
                        <button
                          onClick={() => handleToggleStatus(plan.id, plan.isActive)}
                          className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                            plan.isActive
                              ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                              : 'bg-green-100 text-green-700 hover:bg-green-200'
                          }`}
                        >
                          {plan.isActive ? 'Deactivate' : 'Activate'}
                        </button>
                        <button
                          onClick={() => handleOpenEdit(plan)}
                          className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeletePlan(plan.id)}
                          className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    ) : isAdmin ? (
                      // Admin Actions
                      <>
                        {currentSubscription?.planId === plan.id ? (
                          <button
                            disabled
                            className="flex-1 px-3 py-2 rounded-lg text-sm font-medium bg-green-100 text-green-700 cursor-not-allowed"
                          >
                            ✓ Current Plan
                          </button>
                        ) : (
                          <button
                            onClick={() => handlePurchasePlan(plan.id)}
                            disabled={!plan.isActive}
                            className="flex-1 px-3 py-2 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {plan.isTrial ? 'Start Free Trial' : 'Request Plan Purchase'}
                          </button>
                        )}
                      </>
                    ) : null}
                  </div>
                </div>

                {/* Plan Footer */}
                <div className="px-6 py-3 bg-slate-50 border-t border-slate-200">
                  <p className="text-xs text-slate-500">
                    Created {new Date(plan.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Create/Edit Modal - Only for Super Admin */}
      {showModal && isSuperAdmin && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">
                {editingPlan ? 'Edit Plan' : 'Create New Plan'}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Trial Toggle */}
              <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
                <input
                  type="checkbox"
                  id="isTrial"
                  checked={formData.isTrial}
                  onChange={(e) => setFormData({ ...formData, isTrial: e.target.checked })}
                  className="w-4 h-4 text-green-600 rounded focus:ring-2 focus:ring-green-500"
                />
                <label htmlFor="isTrial" className="text-sm font-medium text-slate-900">
                  This is a Free Trial Plan
                </label>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Plan Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Billing Cycle</label>
                  <select
                    value={formData.billingCycle}
                    onChange={(e) => setFormData({ ...formData, billingCycle: e.target.value })}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="MONTHLY">Monthly</option>
                    <option value="YEARLY">Yearly</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={2}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              {formData.isTrial ? (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Trial Duration (Days)</label>
                  <input
                    type="number"
                    value={formData.trialDays}
                    onChange={(e) => setFormData({ ...formData, trialDays: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min="1"
                    required
                  />
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Price</label>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      min="0"
                      step="0.01"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Currency</label>
                    <select
                      value={formData.currency}
                      onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="PKR">PKR</option>
                      <option value="USD">USD</option>
                    </select>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Max Users</label>
                  <input
                    type="number"
                    value={formData.maxUsers}
                    onChange={(e) => setFormData({ ...formData, maxUsers: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min="1"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Max Distributors</label>
                  <input
                    type="number"
                    value={formData.maxDistributors}
                    onChange={(e) => setFormData({ ...formData, maxDistributors: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min="1"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Max Shops</label>
                  <input
                    type="number"
                    value={formData.maxShops}
                    onChange={(e) => setFormData({ ...formData, maxShops: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min="1"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Features (one per line)
                </label>
                <textarea
                  value={formData.features}
                  onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                  rows={8}
                  placeholder="Real-time Dashboard & Analytics&#10;Multi-user Access & Role Management&#10;Distributor Route Tracking&#10;Shop Visit Management&#10;Ledger & Payment Tracking&#10;PostgreSQL Database Integration&#10;Google Sheets Export & Sync&#10;Mobile-responsive Interface&#10;24/7 Email Support&#10;Data Backup & Security"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                />
                <p className="text-xs text-slate-500 mt-1">Add meaningful features that describe what this plan includes</p>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingPlan ? 'Update Plan' : 'Create Plan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Purchase Modal - For Admin */}
      {showPurchaseModal && isAdmin && selectedPlanForPurchase && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">
                Purchase Plan: {selectedPlanForPurchase.name}
              </h2>
              <button
                onClick={() => setShowPurchaseModal(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {/* Plan Summary */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{selectedPlanForPurchase.name}</h3>
                    <p className="text-sm text-slate-600 mt-1">{selectedPlanForPurchase.description}</p>
                  </div>
                  <div className="text-right">
                    {selectedPlanForPurchase.isTrial ? (
                      <div>
                        <span className="text-3xl font-bold text-slate-900">FREE</span>
                        <p className="text-sm text-slate-600">for {selectedPlanForPurchase.trialDays} days</p>
                      </div>
                    ) : (
                      <div>
                        <span className="text-3xl font-bold text-slate-900">
                          {selectedPlanForPurchase.currency} {selectedPlanForPurchase.price.toLocaleString()}
                        </span>
                        <p className="text-sm text-slate-600">/{selectedPlanForPurchase.billingCycle.toLowerCase()}</p>
                      </div>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-blue-200">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">{selectedPlanForPurchase.maxUsers}</p>
                    <p className="text-xs text-slate-600">Users</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">{selectedPlanForPurchase.maxDistributors}</p>
                    <p className="text-xs text-slate-600">Distributors</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">{selectedPlanForPurchase.maxShops}</p>
                    <p className="text-xs text-slate-600">Shops</p>
                  </div>
                </div>
              </div>

              {/* Payment Form */}
              {!selectedPlanForPurchase.isTrial && (
                <form onSubmit={handleSubmitPurchase} className="space-y-6">
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <h4 className="font-semibold text-amber-900 mb-2">Bank Transfer Details</h4>
                    <div className="space-y-1 text-sm text-amber-800">
                      <p><strong>Bank Name:</strong> HBL (Habib Bank Limited)</p>
                      <p><strong>Account Title:</strong> Smart Distribution Management System</p>
                      <p><strong>Account Number:</strong> 1234-5678-9012-3456</p>
                      <p><strong>IBAN:</strong> PK12HABB0001234567890123</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Payment Method *</label>
                    <select
                      value={purchaseFormData.paymentMethod}
                      onChange={(e) => setPurchaseFormData({ ...purchaseFormData, paymentMethod: e.target.value })}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    >
                      <option value="BANK_TRANSFER">Bank Transfer</option>
                      <option value="EASYPAISA">EasyPaisa</option>
                      <option value="JAZZCASH">JazzCash</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Transaction ID / Reference Number *</label>
                    <input
                      type="text"
                      value={purchaseFormData.transactionId}
                      onChange={(e) => setPurchaseFormData({ ...purchaseFormData, transactionId: e.target.value })}
                      placeholder="Enter your transaction ID or reference number"
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Payment Proof (Receipt URL or Screenshot Link)</label>
                    <input
                      type="text"
                      value={purchaseFormData.paymentProof}
                      onChange={(e) => setPurchaseFormData({ ...purchaseFormData, paymentProof: e.target.value })}
                      placeholder="https://example.com/receipt.jpg or upload to imgur/drive and paste link"
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <p className="text-xs text-slate-500 mt-1">Upload your payment receipt to a file sharing service and paste the link here</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Additional Notes</label>
                    <textarea
                      value={purchaseFormData.notes}
                      onChange={(e) => setPurchaseFormData({ ...purchaseFormData, notes: e.target.value })}
                      rows={3}
                      placeholder="Any additional information about your payment..."
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={() => setShowPurchaseModal(false)}
                      className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                    >
                      Submit Purchase Request
                    </button>
                  </div>
                </form>
              )}

              {/* Trial Plan - No Payment Required */}
              {selectedPlanForPurchase.isTrial && (
                <div className="space-y-6">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-green-800 text-sm">
                      This is a free trial plan. No payment is required. Click the button below to start your {selectedPlanForPurchase.trialDays}-day free trial.
                    </p>
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={() => setShowPurchaseModal(false)}
                      className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSubmitPurchase}
                      className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                    >
                      Start Free Trial
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
