'use client'

import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { MapPin, Navigation, Loader2, CheckCircle } from 'lucide-react'

interface Shop {
  id: string
  name: string
  ownerName: string
  address: string
}

export default function DistributorVisitPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [shops, setShops] = useState<Shop[]>([])
  const [selectedShopId, setSelectedShopId] = useState(searchParams.get('shopId') || '')
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [locationError, setLocationError] = useState('')
  const [loadingLocation, setLoadingLocation] = useState(false)
  const [notes, setNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    fetch('/api/distributor/shops')
      .then(res => res.json())
      .then(data => {
        setShops(data)
        if (data.length > 0 && !selectedShopId) {
          setSelectedShopId(data[0].id)
        }
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const getLocation = () => {
    setLoadingLocation(true)
    setLocationError('')

    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported')
      setLoadingLocation(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        })
        setLoadingLocation(false)
      },
      (error) => {
        setLocationError(error.message)
        setLoadingLocation(false)
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedShopId || !location) return

    setSubmitting(true)

    await fetch('/api/distributor/visits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        shopId: selectedShopId,
        latitude: location.lat,
        longitude: location.lng,
        notes: notes || undefined
      })
    })

    setSuccess(true)
    setSubmitting(false)
    
    setTimeout(() => {
      router.push('/distributor/home')
    }, 2000)
  }

  const selectedShop = shops.find(s => s.id === selectedShopId)

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold text-slate-900">Log Visit</h1>

      {success ? (
        <div className="bg-white rounded-2xl p-8 text-center border border-slate-100">
          <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-slate-900 mb-2">Visit Logged!</h2>
          <p className="text-slate-500">Redirecting to home...</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Select Shop</label>
            <select
              value={selectedShopId}
              onChange={(e) => setSelectedShopId(e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none bg-white"
            >
              {shops.map((shop) => (
                <option key={shop.id} value={shop.id}>
                  {shop.name} - {shop.ownerName}
                </option>
              ))}
            </select>
          </div>

          {selectedShop && (
            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-sm text-slate-500">Address</p>
              <p className="font-medium">{selectedShop.address}</p>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">GPS Location</label>
            <button
              type="button"
              onClick={getLocation}
              disabled={loadingLocation}
              className="w-full py-4 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center gap-2 hover:border-amber-500 hover:bg-amber-50 transition disabled:opacity-50"
            >
              {loadingLocation ? (
                <Loader2 className="w-6 h-6 animate-spin text-amber-600" />
              ) : location ? (
                <>
                  <CheckCircle className="w-6 h-6 text-emerald-600" />
                  <span className="text-emerald-600 font-medium">Location captured!</span>
                </>
              ) : (
                <>
                  <Navigation className="w-6 h-6 text-slate-400" />
                  <span className="text-slate-600">Tap to get current location</span>
                </>
              )}
            </button>
            {locationError && (
              <p className="text-red-500 text-sm mt-2">{locationError}</p>
            )}
            {location && (
              <p className="text-xs text-slate-500 mt-2">
                {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Notes (optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
              rows={3}
              placeholder="Any observations or comments..."
            />
          </div>

          <button
            type="submit"
            disabled={!selectedShopId || !location || submitting}
            className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <MapPin className="w-5 h-5" />
                Log Visit
              </>
            )}
          </button>
        </form>
      )}
    </div>
  )
}