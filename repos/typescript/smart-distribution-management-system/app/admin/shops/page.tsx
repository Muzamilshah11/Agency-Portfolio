'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { Search, X, Loader2, Store, MapPin, Lock } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

interface Distributor {
  id: string
  user: { name: string }
  isActive?: boolean
}

interface Shop {
  id: string
  name: string
  ownerName: string
  phone?: string
  address: string
  latitude?: number
  longitude?: number
  currentBalance: number
  visits: { visitedAt: string }[]
  assignments: { distributorId: string; distributor: Distributor }[]
}

export default function ShopsPage() {
  const { data: session } = useSession()
  const [shops, setShops] = useState<Shop[]>([])
  const [distributors, setDistributors] = useState<Distributor[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [showAssignModal, setShowAssignModal] = useState(false)
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    ownerName: '',
    phone: '',
    address: '',
    latitude: '',
    longitude: ''
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [autoCaptureLocation, setAutoCaptureLocation] = useState(false)

  // Auto-capture location when modal is shown
  useEffect(() => {
    if (showModal && !autoCaptureLocation) {
      setAutoCaptureLocation(true);
      captureLocation();
    }
  }, [showModal]);

  useEffect(() => {
    Promise.all([
      fetch('/api/admin/shops').then(res => res.json()),
      fetch('/api/admin/distributors').then(res => res.json())
    ]).then(([shopsData, distributorsData]) => {
      setShops(shopsData)
      setDistributors(distributorsData)
      setLoading(false)
    })
  }, [])

  const [isCapturing, setIsCapturing] = useState(false)
  const [locationError, setLocationError] = useState<string | null>(null)

  // Update latitude/longitude fields when location changes
  const captureLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser')
      return
    }

    setIsCapturing(true)
    setLocationError(null)

    const options = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFormData({
          ...formData,
          latitude: position.coords.latitude.toString(),
          longitude: position.coords.longitude.toString()
        })
        setIsCapturing(false)
      },
      (error) => {
        setIsCapturing(false)
        let errorMessage = 'Unable to retrieve your location'

        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied. Please enable location permissions. Location is required for accurate records.'
            break
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information is unavailable. Please try again or check your connection.'
            break
          case error.TIMEOUT:
            errorMessage = 'The request to get location timed out. Please try again.'
            break
          default:
            errorMessage = 'An unknown error occurred while capturing location.'
            break
        }

        setLocationError(errorMessage)
      },
      options
    )
  }

  const fetchShops = async () => {
    const res = await fetch('/api/admin/shops')
    const data = await res.json()
    setShops(data)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      const res = await fetch('/api/admin/shops', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          latitude: formData.latitude ? parseFloat(formData.latitude) : undefined,
          longitude: formData.longitude ? parseFloat(formData.longitude) : undefined
        })
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Failed to create shop')
      }

      setShowModal(false)
      setAutoCaptureLocation(false)
      setFormData({ name: '', ownerName: '', phone: '', address: '', latitude: '', longitude: '' })
      fetchShops()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setSubmitting(false)
    }
  }

  const handleAssign = async (distributorId: string) => {
    if (!selectedShop) return
    
    await fetch(`/api/admin/shops/${selectedShop.id}/assign`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ distributorId })
    })
    
    setShowAssignModal(false)
    fetchShops()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this shop?')) return
    await fetch(`/api/admin/shops/${id}`, { method: 'DELETE' })
    fetchShops()
  }

  const filteredShops = shops.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.ownerName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Shops</h1>
          <p className="text-slate-500">Manage your retail partners</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-900 font-medium rounded-xl transition"
        >
          <Store className="w-5 h-5" />
          Add Shop
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          placeholder="Search shops..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
        />
      </div>

      {/* Shops Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredShops.map((shop) => {
          const balance = shop.currentBalance
          return (
            <div key={shop.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Store className="w-6 h-6 text-blue-600" />
                </div>
                {session?.user?.role === 'ADMIN' && (
                  <button
                    onClick={() => handleDelete(shop.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              
              <h3 className="font-semibold text-slate-900 mb-1">{shop.name}</h3>
              <p className="text-sm text-slate-500 mb-3">{shop.ownerName}</p>
              
              <div className="space-y-2 text-sm">
                <p className="text-slate-600">{shop.address}</p>
                {shop.phone && <p className="text-slate-500">📞 {shop.phone}</p>}
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-slate-500">Balance</span>
                  <span className={`font-semibold ${shop.currentBalance >= 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                    {formatCurrency(shop.currentBalance)}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">
                    {shop.assignments.length > 0 
                      ? shop.assignments.map(a => a.distributor.user.name).join(', ')
                      : 'Not assigned'}
                  </span>
                  <button
                    onClick={() => {
                      setSelectedShop(shop)
                      setShowAssignModal(true)
                    }}
                    className="text-sm text-amber-600 hover:underline"
                  >
                    {shop.assignments.length > 0 ? 'Reassign' : 'Assign'}
                  </button>
                </div>
                {shop.visits[0] && (
                  <p className="text-xs text-slate-400 mt-2">
                    Last visit: {new Date(shop.visits[0].visitedAt).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {filteredShops.length === 0 && (
        <div className="text-center py-12 text-slate-500">
          No shops found
        </div>
      )}

      {/* Add Shop Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="text-xl font-semibold">Add Shop</h2>
              <button
                onClick={() => {
                  setShowModal(false);
                  setAutoCaptureLocation(false);
                }}
                className="p-2 hover:bg-slate-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                  {error}
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Shop Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Owner Name</label>
                <input
                  type="text"
                  value={formData.ownerName}
                  onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Address</label>
                <textarea
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
                  rows={2}
                  required
                />
              </div>
              {/* Location Section */}
              <div className="border-t border-slate-100 pt-4">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-4 h-4 text-slate-500" />
                  <label className="text-sm font-medium text-slate-700">Location</label>
                  <button
                    type="button"
                    onClick={captureLocation}
                    disabled={isCapturing}
                    className="ml-auto text-xs bg-amber-500 hover:bg-amber-600 text-white px-3 py-1 rounded-lg transition disabled:opacity-50 flex items-center gap-1"
                  >
                    {isCapturing ? (
                      <>
                        <Loader2 className="w-3 h-3 animate-spin" />
                        Capturing...
                      </>
                    ) : (
                      <>
                        <Lock className="w-3 h-3" />
                        Refresh
                      </>
                    )}
                  </button>
                </div>

                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-blue-700 text-sm mb-3">
                  <strong>⚠️ Important:</strong> You must be physically present at the shop location to capture accurate GPS coordinates. Do not add shops from your office or home.
                </div>

                {locationError && (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-amber-700 text-sm mb-3">
                    {locationError}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Latitude</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={formData.latitude}
                        onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none bg-slate-50"
                        placeholder="24.7136"
                        readOnly
                      />
                      <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Longitude</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={formData.longitude}
                        onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none bg-slate-50"
                        placeholder="46.6753"
                        readOnly
                      />
                      <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    </div>
                  </div>
                </div>
              </div>
              <button
                type="submit"
                disabled={submitting || !formData.name || !formData.ownerName || !formData.address || !formData.latitude || !formData.longitude}
                className="w-full py-3 px-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Store className="w-5 h-5" />
                    Create Shop
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Assign Modal */}
      {showAssignModal && selectedShop && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="text-xl font-semibold">Assign Distributor</h2>
              <button
                onClick={() => {
                  setShowAssignModal(false);
                }}
                className="p-2 hover:bg-slate-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              {distributors.filter(d => d.isActive !== false).map((distributor) => (
                <button
                  key={distributor.id}
                  onClick={() => handleAssign(distributor.id)}
                  className="w-full p-4 text-left bg-slate-50 hover:bg-slate-100 rounded-xl transition"
                >
                  <p className="font-medium text-slate-900">{distributor.user.name}</p>
                </button>
              ))}
              {distributors.filter(d => d.isActive !== false).length === 0 && (
                <p className="text-center text-slate-500 py-4">No active distributors available</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}