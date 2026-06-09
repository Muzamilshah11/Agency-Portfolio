'use client'

import { useState } from 'react'
import { Download, Upload, Database, FileText, Calendar, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react'

type ExportFormat = 'pdf' | 'csv' | 'excel'
type DataType = 'all' | 'distributors' | 'shops' | 'visits' | 'ledger'
type DateRange = 'today' | 'week' | 'month' | 'custom'

export default function BackupPage() {
  const [exportFormat, setExportFormat] = useState<ExportFormat>('excel')
  const [dataType, setDataType] = useState<DataType>('all')
  const [dateRange, setDateRange] = useState<DateRange>('month')
  const [customStartDate, setCustomStartDate] = useState('')
  const [customEndDate, setCustomEndDate] = useState('')
  const [isExporting, setIsExporting] = useState(false)
  const [isImporting, setIsImporting] = useState(false)
  const [exportSuccess, setExportSuccess] = useState(false)
  const [importSuccess, setImportSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleExport = async () => {
    setIsExporting(true)
    setError('')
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
      setError('Failed to export data. Please try again.')
      console.error(err)
    } finally {
      setIsExporting(false)
    }
  }

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsImporting(true)
    setError('')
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
      setError(err.message || 'Failed to import data. Please check the file format.')
      console.error(err)
    } finally {
      setIsImporting(false)
      e.target.value = ''
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Data Backup & Import</h1>
        <p className="text-slate-500">Export and import your business data securely</p>
      </div>

      {/* Status Messages */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-medium text-red-800">Error</h3>
            <p className="text-sm text-red-700">{error}</p>
          </div>
        </div>
      )}

      {exportSuccess && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-medium text-emerald-800">Export Successful</h3>
            <p className="text-sm text-emerald-700">Your data has been exported successfully.</p>
          </div>
        </div>
      )}

      {importSuccess && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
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
            {/* Data Type Selection */}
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

            {/* Date Range Selection */}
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

            {/* Custom Date Range */}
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

            {/* Format Selection */}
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
            {/* Data Type Selection */}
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

            {/* File Upload */}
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

            {/* Import Instructions */}
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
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
  )
}
