'use client'

import { useState, useEffect } from 'react'
import { Settings, Save, Eye, EyeOff, Loader2, AlertTriangle } from 'lucide-react'

export default function SecuritySettings() {
  const [formData, setFormData] = useState({
    defaultAdminEmail: 'admin@sdms.com',
    defaultAdminPassword: '',
    confirmPassword: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    // Fetch current admin settings
    const fetchSettings = async () => {
      try {
        const response = await fetch('/api/admin/security-settings')
        if (response.ok) {
          const data = await response.json()
          setFormData(prev => ({
            ...prev,
            defaultAdminEmail: data.defaultAdminEmail
          }))
        }
      } catch (err) {
        console.error('Error fetching security settings:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchSettings()
  }, [])

  const handleSave = async () => {
    setError('')
    setSuccess(false)

    // Basic validation
    if (!formData.defaultAdminEmail || !formData.defaultAdminPassword) {
      setError('Email and password are required')
      return
    }

    if (formData.defaultAdminPassword !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setSaving(true)

    try {
      const response = await fetch('/api/admin/security-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          defaultAdminEmail: formData.defaultAdminEmail,
          defaultAdminPassword: formData.defaultAdminPassword
        })
      })

      if (response.ok) {
        setSuccess(true)
        setTimeout(() => setSuccess(false), 5000)
      } else {
        const result = await response.json()
        setError(result.error || 'Failed to update security settings')
      }
    } catch (err) {
      setError('An error occurred while saving')
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Security Settings</h1>
        <p className="text-slate-500">Manage default admin credentials and security preferences</p>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 max-w-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
            <Settings className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <h2 className="font-semibold text-slate-900">Default Admin Credentials</h2>
            <p className="text-sm text-slate-500">Configure default login credentials for admin account</p>
          </div>
        </div>

        <div className="space-y-6">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                {error}
              </div>
            </div>
          )}

          {success && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-600 text-sm">
              Default credentials updated successfully!
            </div>
          )}

          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Default Admin Email</label>
              <input
                type="email"
                value={formData.defaultAdminEmail}
                onChange={(e) => setFormData({ ...formData, defaultAdminEmail: e.target.value })}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                placeholder="admin@sdms.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">New Admin Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.defaultAdminPassword}
                  onChange={(e) => setFormData({ ...formData, defaultAdminPassword: e.target.value })}
                  className="w-full px-4 py-3 pr-12 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                  placeholder="Enter new password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Confirm New Password</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full px-4 py-3 pr-12 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                  placeholder="Confirm new password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-100 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-medium text-amber-800 mb-1">Important Security Notice</h3>
                <p className="text-sm text-amber-700">
                  Changing default credentials enhances security. After saving, you'll need to use the new credentials for login.
                  Make sure to store them securely.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full py-3 px-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
            {saving ? 'Saving...' : 'Update Default Credentials'}
          </button>
        </div>
      </div>
    </div>
  )
}