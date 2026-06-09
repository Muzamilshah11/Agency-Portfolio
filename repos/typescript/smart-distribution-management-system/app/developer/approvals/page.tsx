'use client'

import { useState, useEffect } from 'react'

interface ApprovalRequest {
  id: string
  tenantId: string
  planId: string
  requestedBy: string
  status: string
  requestedAt: string
  respondedAt: string | null
  rejectionReason: string | null
  metadata: string | null
  plan: {
    name: string
    price: number
    billingCycle: string
    maxDistributors: number
    maxShops: number
  }
  tenant: {
    businessName: string
  }
  requestedByUser: {
    name: string
    email: string
  }
}

export default function DeveloperApprovalsPage() {
  const [approvals, setApprovals] = useState<ApprovalRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'PENDING' | 'APPROVED' | 'REJECTED'>('PENDING')
  const [processingId, setProcessingId] = useState<string | null>(null)

  useEffect(() => {
    fetchApprovals()
  }, [filter])

  const fetchApprovals = async () => {
    try {
      const res = await fetch(`/api/developer/approvals?status=${filter}`)
      const data = await res.json()
      setApprovals(data.approvalRequests || [])
    } catch (error) {
      console.error('Failed to fetch approvals:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleApprove = async (id: string) => {
    if (!confirm('Are you sure you want to approve this plan request?')) return

    setProcessingId(id)
    try {
      const res = await fetch(`/api/developer/approvals/${id}/approve`, {
        method: 'POST'
      })

      if (res.ok) {
        alert('Plan request approved successfully!')
        fetchApprovals()
      } else {
        const data = await res.json()
        alert(data.error || 'Failed to approve request')
      }
    } catch (error) {
      console.error('Approval error:', error)
      alert('Failed to approve request')
    } finally {
      setProcessingId(null)
    }
  }

  const handleReject = async (id: string) => {
    const reason = prompt('Enter rejection reason:')
    if (!reason) return

    setProcessingId(id)
    try {
      const res = await fetch(`/api/developer/approvals/${id}/reject`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason })
      })

      if (res.ok) {
        alert('Plan request rejected successfully!')
        fetchApprovals()
      } else {
        const data = await res.json()
        alert(data.error || 'Failed to reject request')
      }
    } catch (error) {
      console.error('Rejection error:', error)
      alert('Failed to reject request')
    } finally {
      setProcessingId(null)
    }
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-PK', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Plan Approval Requests</h1>

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="flex border-b">
            {(['PENDING', 'APPROVED', 'REJECTED'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`flex-1 py-3 px-4 font-semibold ${
                  filter === status
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Approvals List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="text-lg">Loading approvals...</div>
          </div>
        ) : approvals.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-600">No {filter.toLowerCase()} requests found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {approvals.map((approval) => (
              <div key={approval.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{approval.tenant.businessName}</h3>
                    <p className="text-gray-600">
                      Requested by: {approval.requestedByUser.name} ({approval.requestedByUser.email})
                    </p>
                  </div>
                  <span className="text-sm text-gray-500">
                    {formatDate(approval.requestedAt)}
                  </span>
                </div>

                {/* Tenant Metadata */}
                {approval.metadata && (() => {
                  try {
                    const metadata = JSON.parse(approval.metadata)
                    return (
                      <div className="bg-blue-50 rounded-lg p-4 mb-4">
                        <h4 className="font-semibold text-sm text-blue-900 mb-2">Business Information</h4>
                        <div className="grid md:grid-cols-3 gap-3 text-sm">
                          <div>
                            <span className="text-blue-700">Business Type:</span>
                            <span className="font-semibold ml-2">{metadata.businessType || 'N/A'}</span>
                          </div>
                          <div>
                            <span className="text-blue-700">Total Users:</span>
                            <span className="font-semibold ml-2">{metadata.totalUsers || 0}</span>
                          </div>
                          <div>
                            <span className="text-blue-700">Active Distributors:</span>
                            <span className="font-semibold ml-2">{metadata.activeDistributors || 0}</span>
                          </div>
                          <div>
                            <span className="text-blue-700">Total Shops:</span>
                            <span className="font-semibold ml-2">{metadata.totalShops || 0}</span>
                          </div>
                          <div>
                            <span className="text-blue-700">Current Plan:</span>
                            <span className="font-semibold ml-2">{metadata.currentPlan || 'None'}</span>
                          </div>
                        </div>
                      </div>
                    )
                  } catch {
                    return null
                  }
                })()}

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h4 className="font-bold text-lg mb-2">{approval.plan.name}</h4>
                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Price:</span>
                      <span className="font-semibold ml-2 text-green-600">
                        PKR {approval.plan.price.toLocaleString()}/{approval.plan.billingCycle}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">Max Distributors:</span>
                      <span className="font-semibold ml-2">{approval.plan.maxDistributors === -1 ? 'Unlimited' : approval.plan.maxDistributors}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Max Shops:</span>
                      <span className="font-semibold ml-2">{approval.plan.maxShops === -1 ? 'Unlimited' : approval.plan.maxShops}</span>
                    </div>
                  </div>
                </div>

                {approval.status === 'PENDING' && (
                  <div className="flex gap-4">
                    <button
                      onClick={() => handleApprove(approval.id)}
                      disabled={processingId === approval.id}
                      className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-400"
                    >
                      {processingId === approval.id ? 'Processing...' : 'Approve'}
                    </button>
                    <button
                      onClick={() => handleReject(approval.id)}
                      disabled={processingId === approval.id}
                      className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 disabled:bg-gray-400"
                    >
                      Reject
                    </button>
                  </div>
                )}

                {approval.status === 'REJECTED' && approval.rejectionReason && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <p className="text-sm text-red-800">
                      <span className="font-semibold">Rejection Reason:</span> {approval.rejectionReason}
                    </p>
                  </div>
                )}

                {approval.status === 'APPROVED' && approval.respondedAt && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="text-sm text-green-800">
                      Approved on {formatDate(approval.respondedAt)}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
