'use client'

import { useSession, signOut } from 'next-auth/react'
import { User, LogOut, Camera, Upload } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

export default function DistributorProfilePage() {
  const { data: session, update } = useSession()
  const [profileImage, setProfileImage] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Initialize profile image from session
  useEffect(() => {
    if (session?.user) {
      setProfileImage(session.user.profileImage || null)
    }
  }, [session])

  const handleImageUpload = async (file: File) => {
    if (!file) return

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file')
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size should be less than 5MB')
      return
    }

    setIsUploading(true)

    try {
      // Create form data
      const formData = new FormData()
      formData.append('profileImage', file)

      // Upload image
      const response = await fetch('/api/distributor/profile-image', {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        const result = await response.json()
        setProfileImage(result.imageUrl)

        // Update session to reflect the new image
        if (session) {
          update({
            ...session,
            user: {
              ...session.user!,
              profileImage: result.imageUrl
            }
          })
        }
      } else {
        throw new Error('Upload failed')
      }
    } catch (error) {
      console.error('Error uploading image:', error)
      alert('Failed to upload image')
    } finally {
      setIsUploading(false)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleImageUpload(file)
    }
  }

  const triggerFileSelect = () => {
    fileInputRef.current?.click()
  }

  const captureFromCamera = async () => {
    try {
      // Check if we're in a secure context (HTTPS or localhost)
      if (!window.isSecureContext) {
        alert('Camera access is only available in secure contexts (HTTPS or localhost). Please use the upload option instead.');
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      const track = stream.getVideoTracks()[0]

      // Create video element to capture image
      const video = document.createElement('video')
      video.srcObject = stream
      await video.play()

      // Create canvas to capture image
      const canvas = document.createElement('canvas')
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      const ctx = canvas.getContext('2d')
      ctx?.drawImage(video, 0, 0, canvas.width, canvas.height)

      // Convert to blob
      canvas.toBlob((blob) => {
        if (blob) {
          const file = new File([blob], 'profile-image.jpg', { type: blob.type || 'image/jpeg' })
          handleImageUpload(file)
        }
        stream.getTracks().forEach(track => track.stop())
      }, 'image/jpeg')
    } catch (error: any) {
      console.error('Error accessing camera:', error)
      if (error.name === 'NotAllowedError') {
        alert('Camera access was denied. Please check your browser permissions and try again.');
      } else if (error.name === 'NotFoundError') {
        alert('No camera was found. Please make sure you have a camera connected.');
      } else {
        alert('Could not access camera: ' + error.message);
      }
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold text-slate-900">Profile</h1>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div className="flex flex-col items-center mb-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-amber-100 flex items-center justify-center overflow-hidden">
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-12 h-12 text-amber-600" />
              )}
            </div>
            <div className="absolute bottom-0 right-0 bg-white rounded-full p-1.5 shadow-md border border-slate-200">
              <div className="flex gap-1">
                <button
                  onClick={triggerFileSelect}
                  className="p-1.5 text-slate-600 hover:text-amber-600 hover:bg-amber-50 rounded-full transition-colors"
                  title="Upload from device"
                >
                  <Upload className="w-4 h-4" />
                </button>
                <button
                  onClick={captureFromCamera}
                  className="p-1.5 text-slate-600 hover:text-amber-600 hover:bg-amber-50 rounded-full transition-colors"
                  title="Capture from camera"
                >
                  <Camera className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />

          <div className="mt-4 text-center">
            <h2 className="text-lg font-semibold text-slate-900">{session?.user?.name}</h2>
            <p className="text-slate-500">{session?.user?.email}</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between py-3 border-b border-slate-100">
            <span className="text-slate-600">Role</span>
            <span className="font-medium text-slate-900">Distributor</span>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-slate-100">
            <span className="text-slate-600">Email</span>
            <span className="font-medium text-slate-900">{session?.user?.email}</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => signOut({ callbackUrl: '/login' })}
        className="w-full py-3 px-4 bg-red-50 hover:bg-red-100 text-red-600 font-medium rounded-xl flex items-center justify-center gap-2 transition"
      >
        <LogOut className="w-5 h-5" />
        Sign Out
      </button>
    </div>
  )
}