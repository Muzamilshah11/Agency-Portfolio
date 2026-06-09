"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { Plus, Check, X, Edit2, Trash2, Zap, Users, Building2, BarChart3, Shield, Headphones, ShoppingCart, ArrowUp } from "lucide-react";
import toast from "react-hot-toast";

interface BillingPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  billingCycle: string;
  maxUsers: number;
  maxDistributors: number;
  maxShops: number;
  features: string[] | string;
  isActive: boolean;
  isTrial: boolean;
  trialDays: number | null;
}

interface Subscription {
  id: string;
  planId: string;
  status: string;
}

export default function BillingPage() {
  const { data: session } = useSession();
  const [plans, setPlans] = useState<BillingPlan[]>([]);
  const [currentSubscription, setCurrentSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [selectedPlanForPurchase, setSelectedPlanForPurchase] = useState<BillingPlan | null>(null);
  const [purchaseFormData, setPurchaseFormData] = useState({
    paymentMethod: 'BANK_TRANSFER',
    transactionId: '',
    paymentProof: '',
    notes: ''
  });

  useEffect(() => {
    fetchPlans();
    fetchCurrentSubscription();
  }, []);

  const fetchPlans = async () => {
    try {
      // Fetch from Super Admin plans API (active plans only)
      const res = await fetch("/api/billing/plans");
      const data = await res.json();
      setPlans(data.plans || []);
    } catch (error) {
      console.error("Error fetching plans:", error);
      toast.error("Failed to fetch plans");
    } finally {
      setLoading(false);
    }
  };

  const fetchCurrentSubscription = async () => {
    try {
      const res = await fetch("/api/billing/subscription");
      if (res.ok) {
        const data = await res.json();
        setCurrentSubscription(data.subscription);
      }
    } catch (error) {
      console.error("Error fetching subscription:", error);
    }
  };

  const handlePurchasePlan = async (planId: string) => {
    const plan = plans.find(p => p.id === planId);
    if (plan) {
      setSelectedPlanForPurchase(plan);
      setShowPurchaseModal(true);
    }
  };

  const handleSubmitPurchase = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedPlanForPurchase) return;

    try {
      const res = await fetch("/api/billing/subscription/upgrade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planId: selectedPlanForPurchase.id,
          paymentMethod: purchaseFormData.paymentMethod,
          transactionId: purchaseFormData.transactionId,
          paymentProof: purchaseFormData.paymentProof,
          notes: purchaseFormData.notes
        }),
      });

      if (res.ok) {
        toast.success("Plan purchase request submitted successfully! Awaiting Super Admin approval.");
        setShowPurchaseModal(false);
        setPurchaseFormData({
          paymentMethod: 'BANK_TRANSFER',
          transactionId: '',
          paymentProof: '',
          notes: ''
        });
        fetchCurrentSubscription();
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to submit plan request");
      }
    } catch (error) {
      console.error("Error purchasing plan:", error);
      toast.error("Failed to submit plan request");
    }
  };

  const getIconForFeature = (feature: string) => {
    const lowerFeature = feature.toLowerCase();
    if (lowerFeature.includes("distributor") || lowerFeature.includes("user")) return Users;
    if (lowerFeature.includes("shop") || lowerFeature.includes("warehouse")) return Building2;
    if (lowerFeature.includes("report") || lowerFeature.includes("analytic")) return BarChart3;
    if (lowerFeature.includes("support")) return Headphones;
    if (lowerFeature.includes("security") || lowerFeature.includes("enterprise")) return Shield;
    return Zap;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Available Subscription Plans</h1>
          <p className="text-slate-600 mt-1">Choose a plan that fits your business needs</p>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => {
          let features = [];
          try {
            features = typeof plan.features === 'string' ? JSON.parse(plan.features) : (Array.isArray(plan.features) ? plan.features : []);
          } catch (e) {
            console.error('Error parsing features:', e);
            features = Array.isArray(plan.features) ? plan.features : [];
          }
          const isPopular = plan.name.toLowerCase().includes("plus") || plan.name.toLowerCase().includes("professional");
          const isCurrentPlan = currentSubscription?.planId === plan.id;

          return (
            <div
              key={plan.id}
              className={`relative bg-white rounded-2xl p-6 shadow-sm border-2 transition-all ${
                isCurrentPlan ? "border-green-400" : isPopular ? "border-purple-400" : "border-slate-200"
              }`}
            >
              {/* Popular Badge */}
              {isPopular && !isCurrentPlan && (
                <div className="absolute -top-3 right-6">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700 border border-purple-300">
                    POPULAR
                  </span>
                </div>
              )}

              {/* Current Plan Badge */}
              {isCurrentPlan && (
                <div className="absolute -top-3 right-6">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 border border-green-300">
                    CURRENT PLAN
                  </span>
                </div>
              )}

              {/* Trial Badge */}
              {plan.isTrial && (
                <div className="absolute -top-3 left-6">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 border border-blue-300">
                    FREE TRIAL
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <p className="text-sm text-slate-600 mb-2">{plan.description}</p>
                <div className="mb-2">
                  {plan.isTrial ? (
                    <>
                      <span className="text-4xl font-bold text-slate-900">FREE</span>
                      <span className="text-slate-600 text-sm"> for {plan.trialDays} days</span>
                    </>
                  ) : (
                    <>
                      <span className="text-4xl font-bold text-slate-900">
                        {plan.currency} {plan.price.toLocaleString()}
                      </span>
                      <span className="text-slate-600 text-sm"> / {plan.billingCycle.toLowerCase()}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Limits */}
              <div className="mb-4 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2 text-sm text-slate-600 mb-1">
                  <Users className="w-4 h-4" />
                  <span>
                    {plan.maxUsers === -1 ? "Unlimited" : plan.maxUsers} Users
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 mb-1">
                  <Users className="w-4 h-4" />
                  <span>
                    {plan.maxDistributors === -1 ? "Unlimited" : plan.maxDistributors} Distributors
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Building2 className="w-4 h-4" />
                  <span>{plan.maxShops === -1 ? "Unlimited" : plan.maxShops} Shops</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {features.map((feature: string, idx: number) => {
                  const Icon = getIconForFeature(feature);
                  return (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-slate-700">{feature}</span>
                    </li>
                  );
                })}
              </ul>

              {/* Actions */}
              <div className="flex gap-2">
                {isCurrentPlan ? (
                  <button
                    disabled
                    className="flex-1 flex items-center justify-center gap-2 bg-green-100 text-green-700 py-2 rounded-lg font-medium cursor-not-allowed"
                  >
                    <Check className="w-4 h-4" />
                    Current Plan
                  </button>
                ) : (
                  <button
                    onClick={() => handlePurchasePlan(plan.id)}
                    className="flex-1 flex items-center justify-center gap-2 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 font-medium transition-all"
                  >
                    {currentSubscription ? (
                      <>
                        <ArrowUp className="w-4 h-4" />
                        Upgrade Plan
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4" />
                        Purchase Plan
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {plans.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Building2 className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">No Plans Available</h3>
          <p className="text-slate-600 mb-4">Contact Super Admin to create subscription plans</p>
        </div>
      )}

      {/* Purchase Modal */}
      {showPurchaseModal && selectedPlanForPurchase && (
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
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 mb-6">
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
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-purple-200">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600">{selectedPlanForPurchase.maxUsers}</p>
                    <p className="text-xs text-slate-600">Users</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600">{selectedPlanForPurchase.maxDistributors}</p>
                    <p className="text-xs text-slate-600">Distributors</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600">{selectedPlanForPurchase.maxShops}</p>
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
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
                      className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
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
  );
}
