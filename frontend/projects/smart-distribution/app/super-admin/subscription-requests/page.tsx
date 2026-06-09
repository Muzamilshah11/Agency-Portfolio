'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { ArrowLeft, CheckCircle, XCircle, Clock, DollarSign, Building2, User, Calendar } from 'lucide-react'
import toast from 'react-hot-toast'

interface SubscriptionRequest {
  id: string
  tenantId: string
  tenantName: string
  tenantEmail: string
  planId: string
  planName: string
  amount: number
  currency: string
  status: string
  paymentMethod: string
  paymentProof: string | null
  transactionId: string | null
  requestedAt: string
  processedAt: string | null
  notes: string | null
}

export default function SubscriptionRequestsPage() {
  const { data: session } = useSession()
  const [requests, setRequests] = useState<SubscriptionRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending')
  const [processingId, setProcessingId] = useState<string | null>(null)

  useEffect(() => {
    fetchRequests()
  }, [])

  const fetchRequests = async () => {
    try {
      const res = await fetch('/api/super-admin/subscription-requests')
      if (!res.ok) throw new Error('Failed to fetch')
      const data = await res.json()
      setRequests(data.requests || [])
    } catch (error) {
      console.error('Failed to fetch requests:', error)
      toast.error('Failed to load subscription requests')
    } finally {
      setLoading(false)
    }
  }

  const handleApprove = async (requestId: string) => {
    if (!confirm('Are you sure you want to approve this subscription request?')) return

    setProcessingId(requestId)
    try {
      const res = await fetch(`/api/super-admin/subscription-requests/${requestId}/approve`, {
        method: 'POST'
      })

      if (res.ok) {
        toast.success('Subscription approved successfully!')
        fetchRequests()
      } else {
        const data = await res.json()
        toast.error(data.error || 'Failed to approve request')
      }
    } catch (error) {
      console.error('Approval error:', error)
      toast.error('Failed to approve request')
    } finally {
      setProcessingId(null)
    }
  }

  const handleReject = async (requestId: string) => {
    const reason = prompt('Enter rejection reason:')
    if (!reason) return

    setProcessingId(requestId)
    try {
      const res = await fetch(`/api/super-admin/subscription-requests/${requestId}/reject`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason })
      })

      if (res.ok) {
        toast.success('Subscription rejected')
        fetchRequests()
      } else {
        const data = await res.json()
        toast.error(data.error || 'Failed to reject request')
      }
    } catch (error) {
      console.error('Rejection error:', error)
      toast.error('Failed to reject request')
    } finally {
      setProcessingId(null)
    }
  }

  const filteredRequests = requests.filter(req => {
    if (filter === 'all') return true
    return req.status === filter
  })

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
            href="/super-admin"
            className="inline-flex items-center text-slate-600 hover:text-slate-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Subscription Requests</h1>
              <p className="text-slate-600 mt-1">Review and approve plan purchase requests from admins</p>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-xl shadow-sm mb-6">
          <div className="flex border-b border-slate-200">
            {[
              { key: 'pending', label: 'Pending', icon: Clock },
              { key: 'approved', label: 'Approved', icon: CheckCircle },
              { key: 'rejected', label: 'Rejected', icon: XCircle },
              { key: 'all', label: 'All', icon: null }
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setFilter(key as any)}
                className={`flex-1 py-4 px-6 font-medium transition-colors ${
                  filter === key
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  {Icon && <Icon className="w-4 h-4" />}
                  {label}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Requests List */}
        {filteredRequests.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <Clock className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">No {filter !== 'all' ? filter : ''} requests found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredRequests.map((request) => (
              <div
                key={request.id}
                className={`bg-white rounded-xl shadow-sm overflow-hidden border-2 ${
                  request.status === 'pending'
                    ? 'border-yellow-200'
                    : request.status === 'approved'
                    ? 'border-green-200'
                    : 'border-red-200'
                }`}
              >
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-slate-900">{request.tenantName}</h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            request.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800'
                              : request.status === 'approved'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {request.status.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 flex items-center gap-2">
                        <User className="w-4 h-4" />
                        {request.tenantEmail}
                      </p>
                    </div>
                    <div className="text-right text-sm text-slate-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(request.requestedAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>

                  {/* Plan Details */}
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-lg text-slate-900 mb-1">{request.planName}</h4>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Building2 className="w-4 h-4" />
                          <span>Payment Method: {request.paymentMethod}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-2xl font-bold text-slate-900">
                          <DollarSign className="w-6 h-6" />
                          {request.currency} {request.amount.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Payment Details */}
                  {(request.transactionId || request.paymentProof) && (
                    <div className="bg-slate-50 rounded-lg p-4 mb-4">
                      <h5 className="font-semibold text-sm text-slate-700 mb-2">Payment Details</h5>
                      {request.transactionId && (
                        <p className="text-sm text-slate-600 mb-1">
                          <span className="font-medium">Transaction ID:</span> {request.transactionId}
                        </p>
                      )}
                      {request.paymentProof && (
                        <p className="text-sm text-slate-600">
                          <span className="font-medium">Payment Proof:</span>{' '}
                          <a
                            href={request.paymentProof}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            View Document
                          </a>
                        </p>
                      )}
                    </div>
                  )}

                  {/* Notes */}
                  {request.notes && (
                    <div className="bg-slate-50 rounded-lg p-4 mb-4">
                      <h5 className="font-semibold text-sm text-slate-700 mb-1">Notes</h5>
                      <p className="text-sm text-slate-600">{request.notes}</p>
                    </div>
                  )}

                  {/* Actions */}
                  {request.status === 'pending' && (
                    <div className="flex gap-3 pt-4 border-t border-slate-200">
                      <button
                        onClick={() => handleApprove(request.id)}
                        disabled={processingId === request.id}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        <CheckCircle className="w-5 h-5" />
                        {processingId === request.id ? 'Processing...' : 'Approve'}
                      </button>
                      <button
                        onClick={() => handleReject(request.id)}
                        disabled={processingId === request.id}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        <XCircle className="w-5 h-5" />
                        Reject
                      </button>
                    </div>
                  )}

                  {/* Processed Info */}
                  {request.processedAt && (
                    <div className="pt-4 border-t border-slate-200 text-sm text-slate-500">
                      Processed on {new Date(request.processedAt).toLocaleString()}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
