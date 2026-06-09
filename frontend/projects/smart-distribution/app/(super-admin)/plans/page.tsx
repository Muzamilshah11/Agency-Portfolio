"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { Plus, Check, X, Edit2, Trash2, Zap, Users, Building2, BarChart3, Shield, Headphones } from "lucide-react";
import toast from "react-hot-toast";

interface BillingPlan {
  id: string;
  name: string;
  price: number;
  billingCycle: string;
  maxDistributors: number;
  maxShops: number;
  features: string;
  isActive: boolean;
  _count?: {
    subscriptions: number;
  };
}

export default function SuperAdminPlansPage() {
  const { data: session } = useSession();
  const [plans, setPlans] = useState<BillingPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingPlan, setEditingPlan] = useState<BillingPlan | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    billingCycle: "monthly",
    maxDistributors: "",
    maxShops: "",
    features: "",
  });

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const res = await fetch("/api/super-admin/plans");
      const data = await res.json();
      setPlans(data.plans || []);
    } catch (error) {
      console.error("Error fetching plans:", error);
      toast.error("Failed to fetch plans");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingPlan ? `/api/super-admin/plans/${editingPlan.id}` : "/api/super-admin/plans";
      const method = editingPlan ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
          maxDistributors: parseInt(formData.maxDistributors),
          maxShops: parseInt(formData.maxShops),
        }),
      });

      if (res.ok) {
        toast.success(editingPlan ? "Plan updated successfully" : "Plan created successfully");
        setShowForm(false);
        setEditingPlan(null);
        setFormData({
          name: "",
          price: "",
          billingCycle: "monthly",
          maxDistributors: "",
          maxShops: "",
          features: "",
        });
        fetchPlans();
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to save plan");
      }
    } catch (error) {
      console.error("Error saving plan:", error);
      toast.error("Failed to save plan");
    }
  };

  const handleEdit = (plan: BillingPlan) => {
    setEditingPlan(plan);
    setFormData({
      name: plan.name,
      price: plan.price.toString(),
      billingCycle: plan.billingCycle,
      maxDistributors: plan.maxDistributors.toString(),
      maxShops: plan.maxShops.toString(),
      features: JSON.parse(plan.features || "[]").join(", "),
    });
    setShowForm(true);
  };

  const togglePlanStatus = async (id: string, isActive: boolean) => {
    try {
      const res = await fetch(`/api/super-admin/plans/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !isActive }),
      });

      if (res.ok) {
        toast.success(isActive ? "Plan deactivated" : "Plan activated");
        fetchPlans();
      } else {
        toast.error("Failed to update plan status");
      }
    } catch (error) {
      console.error("Error updating plan:", error);
      toast.error("Failed to update plan status");
    }
  };

  const deletePlan = async (id: string) => {
    if (!confirm("Are you sure you want to delete this plan?")) return;

    try {
      const res = await fetch(`/api/super-admin/plans/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        toast.success("Plan deleted successfully");
        fetchPlans();
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to delete plan");
      }
    } catch (error) {
      console.error("Error deleting plan:", error);
      toast.error("Failed to delete plan");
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
          <h1 className="text-3xl font-bold text-slate-900">Billing Plans Management</h1>
          <p className="text-slate-600 mt-1">Create and manage subscription plans for the platform</p>
        </div>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingPlan(null);
            setFormData({
              name: "",
              price: "",
              billingCycle: "monthly",
              maxDistributors: "",
              maxShops: "",
              features: "",
            });
          }}
          className="flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 font-semibold transition-all"
        >
          {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {showForm ? "Cancel" : "Add New Plan"}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4">
            {editingPlan ? "Edit Plan" : "Create New Plan"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Plan Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="e.g., Free, Starter, Professional, Enterprise"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Price (Rs)</label>
              <input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="0"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Billing Cycle</label>
              <select
                value={formData.billingCycle}
                onChange={(e) => setFormData({ ...formData, billingCycle: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Max Distributors (-1 for unlimited)</label>
              <input
                type="number"
                value={formData.maxDistributors}
                onChange={(e) => setFormData({ ...formData, maxDistributors: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="3"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Max Shops (-1 for unlimited)</label>
              <input
                type="number"
                value={formData.maxShops}
                onChange={(e) => setFormData({ ...formData, maxShops: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="50"
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Features (comma-separated)
              </label>
              <textarea
                value={formData.features}
                onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Track shipments in real-time, Generate detailed reports, 3 users included"
                rows={3}
              />
            </div>
          </div>
          <button
            type="submit"
            className="mt-6 bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 font-semibold transition-all"
          >
            {editingPlan ? "Update Plan" : "Create Plan"}
          </button>
        </form>
      )}

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const features = JSON.parse(plan.features || "[]");
          const isPopular = plan.name.toLowerCase().includes("plus") || plan.name.toLowerCase().includes("professional");

          return (
            <div
              key={plan.id}
              className={`relative bg-white rounded-2xl p-6 shadow-sm border-2 transition-all ${
                !plan.isActive ? "opacity-50" : ""
              } ${isPopular ? "border-purple-400" : "border-slate-200"}`}
            >
              {/* Popular Badge */}
              {isPopular && plan.isActive && (
                <div className="absolute -top-3 right-6">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700 border border-purple-300">
                    POPULAR
                  </span>
                </div>
              )}

              {/* Status Badge */}
              {!plan.isActive && (
                <div className="absolute -top-3 left-6">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-300">
                    INACTIVE
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-slate-900">
                    Rs {plan.price.toLocaleString()}
                  </span>
                  <span className="text-slate-600 text-sm"> / {plan.billingCycle}</span>
                </div>
                {plan._count && (
                  <div className="text-sm text-slate-500">
                    {plan._count.subscriptions} active subscription{plan._count.subscriptions !== 1 ? 's' : ''}
                  </div>
                )}
              </div>

              {/* Limits */}
              <div className="mb-4 pb-4 border-b border-slate-200">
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
                      <Icon className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-slate-700">{feature}</span>
                    </li>
                  );
                })}
              </ul>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(plan)}
                  className="flex-1 flex items-center justify-center gap-2 bg-slate-100 text-slate-700 py-2 rounded-lg hover:bg-slate-200 font-medium transition-all"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => togglePlanStatus(plan.id, plan.isActive)}
                  className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                    plan.isActive
                      ? "bg-red-100 text-red-700 hover:bg-red-200"
                      : "bg-green-100 text-green-700 hover:bg-green-200"
                  }`}
                >
                  {plan.isActive ? "Deactivate" : "Activate"}
                </button>
                <button
                  onClick={() => deletePlan(plan.id)}
                  className="px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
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
          <h3 className="text-lg font-semibold text-slate-900 mb-2">No Plans Yet</h3>
          <p className="text-slate-600 mb-4">Create your first billing plan to get started</p>
        </div>
      )}
    </div>
  );
}
