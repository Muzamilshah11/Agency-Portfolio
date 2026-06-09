"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { CheckCircle, XCircle, Clock, Eye, FileText, DollarSign } from "lucide-react";
import toast from "react-hot-toast";

interface SubscriptionRequest {
  id: string;
  amount: number;
  paymentMethod: string;
  status: string;
  transactionId?: string;
  paymentProof?: string;
  createdAt: string;
  subscription: {
    plan: {
      name: string;
      price: number;
      billingCycle: string;
    };
    tenant: {
      id: string;
      businessName: string;
      slug?: string;
      subscriptionStatus: string;
    };
  };
}

export default function SubscriptionRequestsPage() {
  const { data: session } = useSession();
  const [requests, setRequests] = useState<SubscriptionRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState<SubscriptionRequest | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await fetch("/api/super-admin/subscription-requests");
      const data = await res.json();
      setRequests(data.requests || []);
    } catch (error) {
      console.error("Error fetching requests:", error);
      toast.error("Failed to fetch subscription requests");
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (paymentId: string) => {
    if (!confirm("Are you sure you want to approve this subscription request?")) return;

    setProcessing(true);
    try {
      const res = await fetch("/api/super-admin/subscription-requests", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paymentId,
          action: "approve",
        }),
      });

      if (res.ok) {
        toast.success("Subscription request approved successfully");
        fetchRequests();
        setShowModal(false);
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to approve request");
      }
    } catch (error) {
      console.error("Error approving request:", error);
      toast.error("Failed to approve request");
    } finally {
      setProcessing(false);
    }
  };

  const handleReject = async (paymentId: string) => {
    if (!rejectionReason.trim()) {
      toast.error("Please provide a rejection reason");
      return;
    }

    setProcessing(true);
    try {
      const res = await fetch("/api/super-admin/subscription-requests", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paymentId,
          action: "reject",
          reason: rejectionReason,
        }),
      });

      if (res.ok) {
        toast.success("Subscription request rejected");
        fetchRequests();
        setShowModal(false);
        setRejectionReason("");
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to reject request");
      }
    } catch (error) {
      console.error("Error rejecting request:", error);
      toast.error("Failed to reject request");
    } finally {
      setProcessing(false);
    }
  };

  const openModal = (request: SubscriptionRequest) => {
    setSelectedRequest(request);
    setShowModal(true);
    setRejectionReason("");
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
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Subscription Requests</h1>
        <p className="text-slate-600 mt-1">Review and approve subscription upgrade requests</p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-slate-600 font-medium">Pending Requests</div>
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-900">
            {requests.filter((r) => r.status === "PENDING").length}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-slate-600 font-medium">Total Amount</div>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-900">
            Rs {requests.reduce((sum, r) => sum + r.amount, 0).toLocaleString()}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-slate-600 font-medium">Businesses</div>
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-900">
            {new Set(requests.map((r) => r.subscription.tenant.id)).size}
          </div>
        </div>
      </div>

      {/* Requests List */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-xl font-bold text-slate-900">Pending Requests</h2>
        </div>

        {requests.length > 0 ? (
          <div className="divide-y divide-slate-200">
            {requests.map((request) => (
              <div
                key={request.id}
                className="p-6 hover:bg-slate-50 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold text-slate-900">
                        {request.subscription.tenant.businessName}
                      </h3>
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                          request.status === "PENDING"
                            ? "bg-yellow-100 text-yellow-700"
                            : request.status === "COMPLETED"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {request.status}
                      </span>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mb-3">
                      <div>
                        <p className="text-sm text-slate-600">Plan</p>
                        <p className="font-semibold text-slate-900">
                          {request.subscription.plan.name} - Rs{" "}
                          {request.subscription.plan.price.toLocaleString()}/
                          {request.subscription.plan.billingCycle}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600">Payment Method</p>
                        <p className="font-semibold text-slate-900">
                          {request.paymentMethod.replace("_", " ")}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600">Amount</p>
                        <p className="font-semibold text-slate-900">
                          Rs {request.amount.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600">Requested On</p>
                        <p className="font-semibold text-slate-900">
                          {new Date(request.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>

                    {request.transactionId && (
                      <div className="mb-3">
                        <p className="text-sm text-slate-600">Transaction ID</p>
                        <p className="font-mono text-sm text-slate-900">
                          {request.transactionId}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => openModal(request)}
                      className="flex items-center gap-2 bg-slate-100 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-200 font-medium transition-all"
                    >
                      <Eye className="w-4 h-4" />
                      Review
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              No Pending Requests
            </h3>
            <p className="text-slate-600">All subscription requests have been processed</p>
          </div>
        )}
      </div>

      {/* Review Modal */}
      {showModal && selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-900">Review Request</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <p className="text-sm text-slate-600">Business Name</p>
                <p className="text-lg font-bold text-slate-900">
                  {selectedRequest.subscription.tenant.businessName}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-600">Plan</p>
                  <p className="font-semibold text-slate-900">
                    {selectedRequest.subscription.plan.name}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Amount</p>
                  <p className="font-semibold text-slate-900">
                    Rs {selectedRequest.amount.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Payment Method</p>
                  <p className="font-semibold text-slate-900">
                    {selectedRequest.paymentMethod.replace("_", " ")}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Current Status</p>
                  <p className="font-semibold text-slate-900">
                    {selectedRequest.subscription.tenant.subscriptionStatus}
                  </p>
                </div>
              </div>

              {selectedRequest.transactionId && (
                <div>
                  <p className="text-sm text-slate-600">Transaction ID</p>
                  <p className="font-mono text-sm text-slate-900 bg-slate-50 p-2 rounded">
                    {selectedRequest.transactionId}
                  </p>
                </div>
              )}

              {selectedRequest.paymentProof && (
                <div>
                  <p className="text-sm text-slate-600 mb-2">Payment Proof</p>
                  <a
                    href={selectedRequest.paymentProof}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-600 hover:text-purple-700 underline"
                  >
                    View Payment Proof
                  </a>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Rejection Reason (if rejecting)
                </label>
                <textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Provide a reason for rejection..."
                  rows={3}
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => handleApprove(selectedRequest.id)}
                disabled={processing}
                className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-semibold transition-all disabled:opacity-50"
              >
                <CheckCircle className="w-5 h-5" />
                {processing ? "Processing..." : "Approve"}
              </button>
              <button
                onClick={() => handleReject(selectedRequest.id)}
                disabled={processing || !rejectionReason.trim()}
                className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 font-semibold transition-all disabled:opacity-50"
              >
                <XCircle className="w-5 h-5" />
                {processing ? "Processing..." : "Reject"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
