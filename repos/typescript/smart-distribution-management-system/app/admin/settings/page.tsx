'use client'

import { useEffect, useState, useRef } from 'react'
import { Settings, Save, Image, Globe, Upload, Loader2, X, Shield, Eye, EyeOff, AlertTriangle, Database, Link, CheckCircle, Server, Sheet, Download, FileText, Calendar, Info, Linkedin, Code2 } from 'lucide-react'

type TabType = 'business' | 'security' | 'database' | 'backup' | 'about'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<TabType>('business')
  const [formData, setFormData] = useState({
    businessName: 'My Wholesale Business',
    logoUrl: '',
    currencyCode: 'PKR',
    defaultThreshold: 7
  })
  const [securityData, setSecurityData] = useState({
    defaultAdminEmail: 'admin@sdms.com',
    defaultAdminPassword: '',
    confirmPassword: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [savingSecurity, setSavingSecurity] = useState(false)
  const [success, setSuccess] = useState(false)
  const [securitySuccess, setSecuritySuccess] = useState(false)
  const [securityError, setSecurityError] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Database Connector States
  type ConnectionType = 'neon' | 'google-sheets' | null
  type ConnectionStatus = 'idle' | 'connecting' | 'success' | 'error'
  const [connectionType, setConnectionType] = useState<ConnectionType>(null)
  const [connectionString, setConnectionString] = useState('')
  const [googleSheetsUrl, setGoogleSheetsUrl] = useState('')
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('idle')
  const [connectionResult, setConnectionResult] = useState<any>(null)

  // Backup States
  type ExportFormat = 'pdf' | 'csv' | 'excel'
  type DataType = 'all' | 'distributors' | 'shops' | 'visits' | 'ledger'
  type DateRange = 'today' | 'week' | 'month' | 'custom'
  const [exportFormat, setExportFormat] = useState<ExportFormat>('excel')
  const [dataType, setDataType] = useState<DataType>('all')
  const [dateRange, setDateRange] = useState<DateRange>('month')
  const [customStartDate, setCustomStartDate] = useState('')
  const [customEndDate, setCustomEndDate] = useState('')
  const [isExporting, setIsExporting] = useState(false)
  const [isImporting, setIsImporting] = useState(false)
  const [exportSuccess, setExportSuccess] = useState(false)
  const [importSuccess, setImportSuccess] = useState(false)
  const [backupError, setBackupError] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch business settings
        const settingsRes = await fetch('/api/admin/settings')
        const settingsData = await settingsRes.json()
        if (settingsData) {
          setFormData({
            businessName: settingsData.businessName || 'My Wholesale Business',
            logoUrl: settingsData.logoUrl || '',
            currencyCode: settingsData.currencyCode || 'PKR',
            defaultThreshold: settingsData.defaultThreshold || 7
          })
        }

        // Fetch security settings
        const securityRes = await fetch('/api/admin/security-settings')
        if (securityRes.ok) {
          const securityData = await securityRes.json()
          setSecurityData(prev => ({
            ...prev,
            defaultAdminEmail: securityData.defaultAdminEmail
          }))
        }
      } catch (err) {
        console.error('Error fetching settings:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleSave = async () => {
    setSaving(true)
    setSuccess(false)

    await fetch('/api/admin/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })

    setSuccess(true)
    setSaving(false)
    setTimeout(() => setSuccess(false), 3000)
  }

  const handleSecuritySave = async () => {
    setSecurityError('')
    setSecuritySuccess(false)

    // Basic validation
    if (!securityData.defaultAdminEmail || !securityData.defaultAdminPassword) {
      setSecurityError('Email and password are required')
      return
    }

    if (securityData.defaultAdminPassword !== securityData.confirmPassword) {
      setSecurityError('Passwords do not match')
      return
    }

    setSavingSecurity(true)

    try {
      const response = await fetch('/api/admin/security-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          defaultAdminEmail: securityData.defaultAdminEmail,
          defaultAdminPassword: securityData.defaultAdminPassword
        })
      })

      if (response.ok) {
        setSecuritySuccess(true)
        setSecurityData(prev => ({ ...prev, defaultAdminPassword: '', confirmPassword: '' }))
        setTimeout(() => setSecuritySuccess(false), 5000)
      } else {
        const result = await response.json()
        setSecurityError(result.error || 'Failed to update security settings')
      }
    } catch (err) {
      setSecurityError('An error occurred while saving')
      console.error(err)
    } finally {
      setSavingSecurity(false)
    }
  }

  const handleLogoUpload = async (file: File) => {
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
      const formDataImage = new FormData()
      formDataImage.append('logo', file)

      // Upload image
      const response = await fetch('/api/admin/logo-upload', {
        method: 'POST',
        body: formDataImage,
      })

      if (response.ok) {
        const result = await response.json()
        setFormData({
          ...formData,
          logoUrl: result.logoUrl
        })
      } else {
        throw new Error('Upload failed')
      }
    } catch (error) {
      console.error('Error uploading logo:', error)
      alert('Failed to upload logo')
    } finally {
      setIsUploading(false)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleLogoUpload(file)
    }
  }

  const triggerFileSelect = () => {
    fileInputRef.current?.click()
  }

  const removeLogo = () => {
    setFormData({
      ...formData,
      logoUrl: ''
    })
  }

  // Database Connector Functions
  const handleDatabaseConnect = async () => {
    if (connectionType === 'neon' && !connectionString.trim()) {
      setConnectionResult({ success: false, message: 'Please enter a connection string' })
      return
    }

    if (connectionType === 'google-sheets' && !googleSheetsUrl.trim()) {
      setConnectionResult({ success: false, message: 'Please enter Google Sheets URL' })
      return
    }

    setConnectionStatus('connecting')
    setConnectionResult(null)

    try {
      const payload = {
        type: connectionType,
        connectionString: connectionType === 'google-sheets' ? googleSheetsUrl.trim() : connectionString.trim()
      }

      const response = await fetch('/api/admin/database-connector', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const data = await response.json()

      if (data.success) {
        setConnectionStatus('success')
        setConnectionResult(data)
      } else {
        setConnectionStatus('error')
        setConnectionResult(data)
      }
    } catch (error) {
      setConnectionStatus('error')
      setConnectionResult({
        success: false,
        message: 'Connection failed. Please check your input and try again.'
      })
    }
  }

  const handleDatabaseReset = () => {
    setConnectionType(null)
    setConnectionString('')
    setGoogleSheetsUrl('')
    setConnectionStatus('idle')
    setConnectionResult(null)
  }

  // Backup Functions
  const handleExport = async () => {
    setIsExporting(true)
    setBackupError('')
    setExportSuccess(false)

    try {
      const params = new URLSearchParams({
        format: exportFormat,
        type: dataType,
        range: dateRange,
        ...(dateRange === 'custom' && customStartDate && customEndDate && {
          startDate: customStartDate,
          endDate: customEndDate
        })
      })

      const response = await fetch(`/api/admin/backup/export?${params}`)

      if (!response.ok) {
        throw new Error('Export failed')
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url

      const extension = exportFormat === 'excel' ? 'xlsx' : exportFormat
      const timestamp = new Date().toISOString().split('T')[0]
      a.download = `backup-${dataType}-${timestamp}.${extension}`

      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      window.URL.revokeObjectURL(url)

      setExportSuccess(true)
      setTimeout(() => setExportSuccess(false), 5000)
    } catch (err) {
      setBackupError('Failed to export data. Please try again.')
      console.error(err)
    } finally {
      setIsExporting(false)
    }
  }

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsImporting(true)
    setBackupError('')
    setImportSuccess(false)

    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('type', dataType)

      const response = await fetch('/api/admin/backup/import', {
        method: 'POST',
        body: formData
      })

      if (!response.ok) {
        const result = await response.json()
        throw new Error(result.error || 'Import failed')
      }

      setImportSuccess(true)
      setTimeout(() => setImportSuccess(false), 5000)
    } catch (err: any) {
      setBackupError(err.message || 'Failed to import data. Please check the file format.')
      console.error(err)
    } finally {
      setIsImporting(false)
      e.target.value = ''
    }
  }

  const currencyOptions = [
    { code: 'PKR', name: 'Pakistani Rupee (Rs.)' },
    { code: 'USD', name: 'US Dollar ($)' },
    { code: 'EUR', name: 'Euro (€)' },
    { code: 'GBP', name: 'British Pound (£)' },
    { code: 'INR', name: 'Indian Rupee (₹)' },
  ]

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
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500">Configure your business branding and security preferences</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex items-center gap-2 bg-white rounded-2xl p-2 shadow-sm border border-slate-100 overflow-x-auto">
        <button
          onClick={() => setActiveTab('business')}
          className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all whitespace-nowrap ${
            activeTab === 'business'
              ? 'bg-amber-500 text-white shadow-md'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          Business
        </button>
        <button
          onClick={() => setActiveTab('security')}
          className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all whitespace-nowrap ${
            activeTab === 'security'
              ? 'bg-amber-500 text-white shadow-md'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          Security
        </button>
        <button
          onClick={() => setActiveTab('database')}
          className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all whitespace-nowrap ${
            activeTab === 'database'
              ? 'bg-amber-500 text-white shadow-md'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          Database
        </button>
        <button
          onClick={() => setActiveTab('backup')}
          className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all whitespace-nowrap ${
            activeTab === 'backup'
              ? 'bg-amber-500 text-white shadow-md'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          Backup
        </button>
        <button
          onClick={() => setActiveTab('about')}
          className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all whitespace-nowrap ${
            activeTab === 'about'
              ? 'bg-amber-500 text-white shadow-md'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          About
        </button>
      </div>

      {/* Business Settings */}
      {activeTab === 'business' && (
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 max-w-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
            <Settings className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <h2 className="font-semibold text-slate-900">Business Settings</h2>
            <p className="text-sm text-slate-500">Customize your business appearance</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Business Name</label>
              <input
                type="text"
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                placeholder="Enter business name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Logo</label>
              <div className="space-y-3">
                {/* Logo display area */}
                {formData.logoUrl && (
                  <div className="relative inline-block">
                    <img
                      src={formData.logoUrl}
                      alt="Current logo"
                      className="w-16 h-16 rounded-xl object-contain border border-slate-200 bg-white p-1"
                    />
                    <button
                      type="button"
                      onClick={removeLogo}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                      title="Remove logo"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}

                {/* Upload controls */}
                <div className="flex gap-2">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={triggerFileSelect}
                    disabled={isUploading}
                    className="flex-1 py-2 px-3 border border-slate-300 rounded-lg hover:bg-slate-50 flex items-center justify-center gap-2 text-sm disabled:opacity-50"
                  >
                    <Upload className="w-4 h-4" />
                    {isUploading ? 'Uploading...' : 'Upload Logo'}
                  </button>

                  <div className="flex-1">
                    <input
                      type="text"
                      value={formData.logoUrl}
                      onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none text-sm"
                      placeholder="Or enter URL"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Currency</label>
              <div className="relative">
                <select
                  value={formData.currencyCode}
                  onChange={(e) => setFormData({ ...formData, currencyCode: e.target.value })}
                  className="w-full px-4 py-3 pr-10 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none appearance-none bg-white"
                >
                  {currencyOptions.map((currency) => (
                    <option key={currency.code} value={currency.code}>
                      {currency.name} ({currency.code})
                    </option>
                  ))}
                </select>
                <Globe className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Default Visit Threshold (days)
              </label>
              <input
                type="number"
                min="1"
                max="30"
                value={formData.defaultThreshold}
                onChange={(e) => setFormData({ ...formData, defaultThreshold: parseInt(e.target.value) })}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
              />
              <p className="text-xs text-slate-500 mt-1">
                Shops will be marked inactive if not visited within this many days
              </p>
            </div>
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full py-3 px-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
            {saving ? 'Saving...' : 'Save Settings'}
          </button>

          {success && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-600 text-sm text-center">
              Settings saved successfully!
            </div>
          )}
        </div>
      </div>
      )}

      {/* Admin Security Settings */}
      {activeTab === 'security' && (
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 max-w-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
            <Shield className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <h2 className="font-semibold text-slate-900">Admin Login Security</h2>
            <p className="text-sm text-slate-500">Configure default login credentials for admin account</p>
          </div>
        </div>

        <div className="space-y-6">
          {securityError && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                {securityError}
              </div>
            </div>
          )}

          {securitySuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-600 text-sm">
              Default credentials updated successfully!
            </div>
          )}

          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Default Admin Email</label>
              <input
                type="email"
                value={securityData.defaultAdminEmail}
                onChange={(e) => setSecurityData({ ...securityData, defaultAdminEmail: e.target.value })}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                placeholder="admin@sdms.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">New Admin Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={securityData.defaultAdminPassword}
                  onChange={(e) => setSecurityData({ ...securityData, defaultAdminPassword: e.target.value })}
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
                  value={securityData.confirmPassword}
                  onChange={(e) => setSecurityData({ ...securityData, confirmPassword: e.target.value })}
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
            onClick={handleSecuritySave}
            disabled={savingSecurity}
            className="w-full py-3 px-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {savingSecurity ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
            {savingSecurity ? 'Saving...' : 'Update Admin Credentials'}
          </button>
        </div>
      </div>
      )}

      {/* Database Connector Tab */}
      {activeTab === 'database' && (
        <div className="space-y-6">
          {!connectionType && (
            <div className="grid md:grid-cols-2 gap-6">
              <button
                onClick={() => setConnectionType('neon')}
                className="p-8 bg-white rounded-2xl border-2 border-slate-200 hover:border-amber-500 hover:shadow-lg transition group"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-blue-500 transition">
                  <Server className="w-8 h-8 text-blue-600 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Neon Database</h3>
                <p className="text-slate-600 text-sm">Connect using PostgreSQL connection string</p>
              </button>

              <button
                onClick={() => setConnectionType('google-sheets')}
                className="p-8 bg-white rounded-2xl border-2 border-slate-200 hover:border-amber-500 hover:shadow-lg transition group"
              >
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-green-500 transition">
                  <Sheet className="w-8 h-8 text-green-600 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Google Sheets</h3>
                <p className="text-slate-600 text-sm">Paste public sheet URL only</p>
              </button>
            </div>
          )}

          {connectionType && connectionStatus !== 'success' && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
              <div className="flex items-center gap-3 mb-6">
                {connectionType === 'neon' ? (
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Server className="w-6 h-6 text-blue-600" />
                  </div>
                ) : (
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <Sheet className="w-6 h-6 text-green-600" />
                  </div>
                )}
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    {connectionType === 'neon' ? 'Neon Database' : 'Google Sheets'}
                  </h2>
                  <p className="text-slate-600 text-sm">
                    {connectionType === 'neon'
                      ? 'Paste your PostgreSQL connection string'
                      : 'Paste your public Google Sheets URL'}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {connectionType === 'neon' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Connection String
                      </label>
                      <input
                        type="text"
                        value={connectionString}
                        onChange={(e) => setConnectionString(e.target.value)}
                        placeholder="postgresql://user:password@host/database"
                        className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        disabled={connectionStatus === 'connecting'}
                      />
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                      <p className="text-sm text-blue-800 font-medium mb-2">How to get your connection string:</p>
                      <ol className="text-sm text-blue-700 space-y-1 list-decimal list-inside">
                        <li>Go to your Neon dashboard</li>
                        <li>Select your project</li>
                        <li>Copy the connection string from the dashboard</li>
                      </ol>
                    </div>
                  </>
                )}

                {connectionType === 'google-sheets' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Google Sheets URL
                      </label>
                      <input
                        type="text"
                        value={googleSheetsUrl}
                        onChange={(e) => setGoogleSheetsUrl(e.target.value)}
                        placeholder="https://docs.google.com/spreadsheets/d/..."
                        className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        disabled={connectionStatus === 'connecting'}
                      />
                    </div>

                    <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                      <p className="text-sm text-green-800 font-medium mb-2">How to use:</p>
                      <ol className="text-sm text-green-700 space-y-1 list-decimal list-inside">
                        <li>Open your Google Sheet</li>
                        <li>Click "Share" button (top right)</li>
                        <li>Set to "Anyone with the link can view"</li>
                        <li>Copy the URL from your browser and paste above</li>
                      </ol>
                      <p className="text-xs text-green-600 mt-2">✓ Quick & Easy - No API Key needed</p>
                    </div>
                  </>
                )}

                {connectionResult && !connectionResult.success && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-red-800">Connection Failed</p>
                      <p className="text-sm text-red-700 mt-1 whitespace-pre-line">{connectionResult.message}</p>
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={handleDatabaseConnect}
                    disabled={connectionStatus === 'connecting' || (connectionType === 'neon' ? !connectionString.trim() : !googleSheetsUrl.trim())}
                    className="flex-1 bg-amber-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-amber-600 disabled:bg-slate-300 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
                  >
                    {connectionStatus === 'connecting' ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Connecting...
                      </>
                    ) : (
                      <>
                        <Link className="w-5 h-5" />
                        Connect
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleDatabaseReset}
                    disabled={connectionStatus === 'connecting'}
                    className="px-6 py-3 border border-slate-300 text-slate-700 rounded-xl font-medium hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          {connectionStatus === 'success' && connectionResult && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Connected Successfully!</h2>
                  <p className="text-slate-600 text-sm">{connectionResult.message}</p>
                </div>
              </div>

              {connectionResult.tables && connectionResult.tables.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-slate-700 mb-3">Detected Tables:</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {connectionResult.tables.map((table: string) => (
                      <div key={table} className="px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800 font-medium">
                        {table}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {connectionResult.sheets && connectionResult.sheets.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-slate-700 mb-3">Detected Sheets:</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {connectionResult.sheets.map((sheet: string) => (
                      <div key={sheet} className="px-4 py-2 bg-green-50 border border-green-200 rounded-lg text-sm text-green-800 font-medium">
                        {sheet}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {connectionResult.columns && Object.keys(connectionResult.columns).length > 0 && (
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-slate-700 mb-3">Detected Columns:</h3>
                  <div className="space-y-3">
                    {Object.entries(connectionResult.columns).map(([tableName, cols]: [string, any]) => (
                      <div key={tableName} className="bg-slate-50 rounded-lg p-4">
                        <p className="text-sm font-medium text-slate-900 mb-2">{tableName}</p>
                        <div className="flex flex-wrap gap-2">
                          {cols.map((col: string) => (
                            <span key={col} className="px-3 py-1 bg-white border border-slate-200 rounded-md text-xs text-slate-700">
                              {col}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={handleDatabaseReset}
                className="w-full bg-slate-100 text-slate-700 px-6 py-3 rounded-xl font-medium hover:bg-slate-200 transition"
              >
                Connect Another Database
              </button>
            </div>
          )}
        </div>
      )}

      {/* Backup & Import Tab */}
      {activeTab === 'backup' && (
        <div className="space-y-6">
          {backupError && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-medium text-red-800">Error</h3>
                <p className="text-sm text-red-700">{backupError}</p>
              </div>
            </div>
          )}

          {exportSuccess && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-medium text-emerald-800">Export Successful</h3>
                <p className="text-sm text-emerald-700">Your data has been exported successfully.</p>
              </div>
            </div>
          )}

          {importSuccess && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-medium text-emerald-800">Import Successful</h3>
                <p className="text-sm text-emerald-700">Your data has been imported successfully.</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Export Section */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Download className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900">Export Data</h2>
                  <p className="text-sm text-slate-500">Download your business data</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Data Type</label>
                  <select
                    value={dataType}
                    onChange={(e) => setDataType(e.target.value as DataType)}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                  >
                    <option value="all">All Data</option>
                    <option value="distributors">Distributors</option>
                    <option value="shops">Shops</option>
                    <option value="visits">Visits</option>
                    <option value="ledger">Ledger/Transactions</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Date Range</label>
                  <select
                    value={dateRange}
                    onChange={(e) => setDateRange(e.target.value as DateRange)}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                  >
                    <option value="today">Today</option>
                    <option value="week">Last 7 Days</option>
                    <option value="month">Last 30 Days</option>
                    <option value="custom">Custom Range</option>
                  </select>
                </div>

                {dateRange === 'custom' && (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">Start Date</label>
                      <input
                        type="date"
                        value={customStartDate}
                        onChange={(e) => setCustomStartDate(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">End Date</label>
                      <input
                        type="date"
                        value={customEndDate}
                        onChange={(e) => setCustomEndDate(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none text-sm"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Export Format</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setExportFormat('excel')}
                      className={`py-3 px-4 rounded-xl border-2 transition-all ${
                        exportFormat === 'excel'
                          ? 'border-amber-500 bg-amber-50 text-amber-700'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <FileText className="w-5 h-5 mx-auto mb-1" />
                      <p className="text-xs font-medium">Excel</p>
                    </button>
                    <button
                      onClick={() => setExportFormat('csv')}
                      className={`py-3 px-4 rounded-xl border-2 transition-all ${
                        exportFormat === 'csv'
                          ? 'border-amber-500 bg-amber-50 text-amber-700'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <Database className="w-5 h-5 mx-auto mb-1" />
                      <p className="text-xs font-medium">CSV</p>
                    </button>
                    <button
                      onClick={() => setExportFormat('pdf')}
                      className={`py-3 px-4 rounded-xl border-2 transition-all ${
                        exportFormat === 'pdf'
                          ? 'border-amber-500 bg-amber-50 text-amber-700'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <FileText className="w-5 h-5 mx-auto mb-1" />
                      <p className="text-xs font-medium">PDF</p>
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleExport}
                  disabled={isExporting || (dateRange === 'custom' && (!customStartDate || !customEndDate))}
                  className="w-full py-3 px-4 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isExporting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Exporting...
                    </>
                  ) : (
                    <>
                      <Download className="w-5 h-5" />
                      Export Data
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Import Section */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                  <Upload className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900">Import Data</h2>
                  <p className="text-sm text-slate-500">Upload data from files</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Import Type</label>
                  <select
                    value={dataType}
                    onChange={(e) => setDataType(e.target.value as DataType)}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                  >
                    <option value="distributors">Distributors</option>
                    <option value="shops">Shops</option>
                    <option value="visits">Visits</option>
                    <option value="ledger">Ledger/Transactions</option>
                  </select>
                </div>

                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-amber-500 transition-colors">
                  <input
                    type="file"
                    id="import-file"
                    accept=".csv,.xlsx,.xls"
                    onChange={handleImport}
                    disabled={isImporting}
                    className="hidden"
                  />
                  <label
                    htmlFor="import-file"
                    className="cursor-pointer block"
                  >
                    <Upload className="w-12 h-12 mx-auto mb-3 text-slate-400" />
                    <p className="text-sm font-medium text-slate-700 mb-1">
                      {isImporting ? 'Importing...' : 'Click to upload or drag and drop'}
                    </p>
                    <p className="text-xs text-slate-500">CSV, Excel files supported</p>
                  </label>
                </div>

                <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-medium text-amber-800 mb-1">Import Guidelines</h3>
                      <ul className="text-sm text-amber-700 space-y-1">
                        <li>• Ensure file format matches the data type</li>
                        <li>• Duplicate entries will be skipped</li>
                        <li>• Invalid data will be reported</li>
                        <li>• Backup existing data before importing</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-6 border border-slate-200">
            <h3 className="font-semibold text-slate-900 mb-4">Quick Backup Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <button
                onClick={() => {
                  setDataType('all')
                  setDateRange('today')
                  setExportFormat('excel')
                  handleExport()
                }}
                className="py-3 px-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-left transition"
              >
                <Calendar className="w-5 h-5 text-blue-600 mb-2" />
                <p className="font-medium text-slate-900 text-sm">Today's Backup</p>
                <p className="text-xs text-slate-500">Export all today's data</p>
              </button>
              <button
                onClick={() => {
                  setDataType('all')
                  setDateRange('week')
                  setExportFormat('excel')
                  handleExport()
                }}
                className="py-3 px-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-left transition"
              >
                <Calendar className="w-5 h-5 text-emerald-600 mb-2" />
                <p className="font-medium text-slate-900 text-sm">Weekly Backup</p>
                <p className="text-xs text-slate-500">Export last 7 days</p>
              </button>
              <button
                onClick={() => {
                  setDataType('all')
                  setDateRange('month')
                  setExportFormat('excel')
                  handleExport()
                }}
                className="py-3 px-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-left transition"
              >
                <Calendar className="w-5 h-5 text-amber-600 mb-2" />
                <p className="font-medium text-slate-900 text-sm">Monthly Backup</p>
                <p className="text-xs text-slate-500">Export last 30 days</p>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* About Tab */}
      {activeTab === 'about' && (
        <div className="space-y-6">
          {/* Developer Info */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center">
                <Code2 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Smart Distribution Management System</h2>
                <p className="text-slate-600">v1.0 • 2026</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Developer Section */}
              <div className="border-t border-slate-200 pt-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-amber-600" />
                  Developed By
                </h3>
                <div className="bg-slate-50 rounded-xl p-6">
                  <p className="text-slate-900 font-medium mb-2">Muzammil Shah</p>
                  <p className="text-slate-600 text-sm mb-4">Full Stack Developer | Software Engineer</p>
                  <a
                    href="http://www.linkedin.com/in/muzammil-shah-0a535a2a0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition font-medium"
                  >
                    <Linkedin className="w-4 h-4" />
                    Connect on LinkedIn
                  </a>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="border-t border-slate-200 pt-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Tech Stack</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-sm font-medium text-slate-700 mb-2">Frontend</p>
                    <ul className="text-sm text-slate-600 space-y-1">
                      <li>• Next.js 15</li>
                      <li>• React 19</li>
                      <li>• Tailwind CSS</li>
                      <li>• TypeScript</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-sm font-medium text-slate-700 mb-2">Backend & Services</p>
                    <ul className="text-sm text-slate-600 space-y-1">
                      <li>• Next.js API Routes</li>
                      <li>• Prisma ORM</li>
                      <li>• PostgreSQL (Neon)</li>
                      <li>• NextAuth.js</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-sm font-medium text-slate-700 mb-2">AI & Integrations</p>
                    <ul className="text-sm text-slate-600 space-y-1">
                      <li>• Google Gemini API</li>
                      <li>• Google Sheets API</li>
                      <li>• Google Drive API</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-sm font-medium text-slate-700 mb-2">Tools & Libraries</p>
                    <ul className="text-sm text-slate-600 space-y-1">
                      <li>• Lucide Icons</li>
                      <li>• XLSX Parser</li>
                      <li>• PostgreSQL Client</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="border-t border-slate-200 pt-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Key Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">Multi-tenant Architecture</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">AI-Powered Business Assistant</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">Database Connector</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">Data Import/Export</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">Real-time Analytics</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">Secure Authentication</span>
                  </div>
                </div>
              </div>

              {/* Copyright */}
              <div className="border-t border-slate-200 pt-6 text-center">
                <p className="text-sm text-slate-600">
                  © 2026 Smart Distribution Management System. All rights reserved.
                </p>
                <p className="text-xs text-slate-500 mt-2">
                  Developed with ❤️ by{' '}
                  <a
                    href="http://www.linkedin.com/in/muzammil-shah-0a535a2a0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-600 hover:text-amber-700 font-medium"
                  >
                    Muzammil Shah
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}