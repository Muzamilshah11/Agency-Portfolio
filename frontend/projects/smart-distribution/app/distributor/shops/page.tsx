'use client'

import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Store, MapPin, ChevronRight, X, Plus, Minus, Navigation, Lock, Loader2 } from 'lucide-react'
import { formatCurrency, formatDateTime } from '@/lib/utils'
import { useSettings } from '@/app/contexts/SettingsContext'

interface Shop {
  id: string
  name: string
  ownerName: string
  phone?: string
  address: string
  latitude?: number
  longitude?: number
  balance: number
  lastVisit: string | null
  assignedAt: string
  ledgerEntries: LedgerEntry[]
}

interface LedgerEntry {
  id: string
  amount: number
  type: 'CREDIT' | 'DEBIT'
  description?: string
  createdAt: string
}

export default function DistributorShopsPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [shops, setShops] = useState<Shop[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null)
  const [showAddShopModal, setShowAddShopModal] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    ownerName: '',
    phone: '',
    address: '',
    latitude: '',
    longitude: ''
  })
  const [autoCaptureLocation, setAutoCaptureLocation] = useState(false)
  const [isCapturing, setIsCapturing] = useState(false)
  const [locationError, setLocationError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const { settings, loading: settingsLoading } = useSettings()

  // Auto-capture location when modal is shown
  useEffect(() => {
    if (showAddShopModal && !autoCaptureLocation) {
      setAutoCaptureLocation(true);
      captureLocation();
    }
  }, [showAddShopModal]);

  const shopId = searchParams.get('id')

  useEffect(() => {
    fetch('/api/distributor/shops')
      .then(res => res.json())
      .then(data => {
        setShops(data)
        if (shopId) {
          const shop = data.find((s: Shop) => s.id === shopId)
          if (shop) setSelectedShop(shop)
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [shopId])

  const openGoogleMaps = (lat: number, lng: number) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    window.open(url, '_blank');
  }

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

  const handleAddShop = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)

    try {
      const response = await fetch('/api/distributor/shops', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          latitude: formData.latitude ? parseFloat(formData.latitude) : null,
          longitude: formData.longitude ? parseFloat(formData.longitude) : null
        })
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Failed to add shop')
      }

      setSuccess(true)
      setShowAddShopModal(false)
      setAutoCaptureLocation(false)
      // Reset form after success
      setFormData({
        name: '',
        ownerName: '',
        phone: '',
        address: '',
        latitude: '',
        longitude: ''
      })

      // Refresh shops list
      const shopsRes = await fetch('/api/distributor/shops')
      const updatedShops = await shopsRes.json()
      setShops(updatedShops)

      setTimeout(() => setSuccess(false), 2000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading || settingsLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-900">My Shops</h1>
        <button
          onClick={() => setShowAddShopModal(true)}
          className="py-2 px-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-medium rounded-xl flex items-center gap-2"
        >
          <Store className="w-5 h-5" />
          Add Shop
        </button>
      </div>

      {shops.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 text-center border border-slate-100">
          <Store className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500">No shops assigned yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {shops.map((shop) => (
            <button
              key={shop.id}
              onClick={() => setSelectedShop(shop)}
              className="w-full bg-white rounded-2xl p-4 shadow-sm border border-slate-100 text-left"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Store className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{shop.name}</h3>
                    <p className="text-sm text-slate-500">{shop.ownerName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${shop.balance >= 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                    {formatCurrency(shop.balance, settings?.currencyCode || 'PKR')}
                  </p>
                  <ChevronRight className="w-5 h-5 text-slate-400 ml-auto" />
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Shop Detail Modal */}
      {selectedShop && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white rounded-t-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-100 p-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">{selectedShop.name}</h2>
              <button onClick={() => setSelectedShop(null)} className="p-2 hover:bg-slate-100 rounded-xl">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-4">
              <div className="bg-slate-50 rounded-2xl p-4">
                <p className="text-sm text-slate-500">Owner</p>
                <p className="font-medium">{selectedShop.ownerName}</p>
                {selectedShop.phone && <p className="text-sm text-slate-500 mt-1">{selectedShop.phone}</p>}
                <p className="text-sm text-slate-500 mt-1">{selectedShop.address}</p>

                {selectedShop.latitude && selectedShop.longitude && (
                  <button
                    onClick={() => openGoogleMaps(selectedShop.latitude!, selectedShop.longitude!)}
                    className="mt-2 flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium"
                  >
                    <Navigation className="w-4 h-4" />
                    Navigate to Location
                  </button>
                )}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => router.push(`/distributor/visit?shopId=${selectedShop.id}`)}
                  className="flex-1 py-3 bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold rounded-xl flex items-center justify-center gap-2"
                >
                  <MapPin className="w-5 h-5" />
                  Log Visit
                </button>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Recent Transactions</h3>
                {selectedShop.ledgerEntries.length === 0 ? (
                  <p className="text-slate-500 text-sm">No transactions yet</p>
                ) : (
                  <div className="space-y-2">
                    {selectedShop.ledgerEntries.map((entry) => (
                      <div key={entry.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                        <div>
                          <p className={`font-medium ${entry.type === 'CREDIT' ? 'text-red-600' : 'text-emerald-600'}`}>
                            {entry.type === 'CREDIT' ? '+' : '-'}{formatCurrency(entry.amount, settings?.currencyCode || 'PKR')}
                          </p>
                          {entry.description && <p className="text-sm text-slate-500">{entry.description}</p>}
                        </div>
                        <p className="text-xs text-slate-400">{formatDateTime(entry.createdAt)}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Shop Modal */}
      {showAddShopModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="text-xl font-semibold">Add New Shop</h2>
              <button
                onClick={() => {
                  setShowAddShopModal(false);
                  setAutoCaptureLocation(false);
                }}
                className="p-2 hover:bg-slate-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddShop} className="p-6 space-y-4">
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                  {error}
                </div>
              )}
              {locationError && !error && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-amber-700 text-sm">
                  {locationError}
                </div>
              )}

              {success && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-600 text-sm">
                  Shop added successfully!
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Shop Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                    placeholder="Enter shop name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Owner Name</label>
                  <input
                    type="text"
                    value={formData.ownerName}
                    onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                    placeholder="Enter owner name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                    placeholder="Enter phone number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Address</label>
                  <textarea
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                    rows={3}
                    placeholder="Enter full address"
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
              </div>

              <button
                type="submit"
                disabled={submitting || !formData.name || !formData.ownerName || !formData.address || !formData.latitude || !formData.longitude}
                className="w-full py-3 px-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Adding Shop...
                  </>
                ) : (
                  <>
                    <Store className="w-5 h-5" />
                    Add Shop
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}