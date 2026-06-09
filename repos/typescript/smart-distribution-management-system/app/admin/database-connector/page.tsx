'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { Database, Link, CheckCircle, AlertCircle, Loader2, Sheet, Server, Trash2 } from 'lucide-react'

type ConnectionType = 'neon' | 'google-sheets' | null
type ConnectionStatus = 'idle' | 'connecting' | 'success' | 'error'

interface ConnectionResult {
  success: boolean
  message: string
  tables?: string[]
  sheets?: string[]
  columns?: Record<string, string[]>
}

interface ExistingConnection {
  id: string
  connectionType: string
  metadata: string
  createdAt: string
  updatedAt: string
}

export default function DatabaseConnectorPage() {
  const { data: session, status: sessionStatus } = useSession()
  const [connectionType, setConnectionType] = useState<ConnectionType>(null)
  const [connectionString, setConnectionString] = useState('')
  const [googleSheetsUrl, setGoogleSheetsUrl] = useState('')
  const [status, setStatus] = useState<ConnectionStatus>('idle')
  const [result, setResult] = useState<ConnectionResult | null>(null)
  const [existingConnections, setExistingConnections] = useState<ExistingConnection[]>([])
  const [loadingConnections, setLoadingConnections] = useState(true)

  useEffect(() => {
    if (sessionStatus === 'authenticated') {
      fetchExistingConnections()
    } else if (sessionStatus === 'unauthenticated') {
      setLoadingConnections(false)
    }
  }, [sessionStatus])

  const fetchExistingConnections = async () => {
    try {
      const response = await fetch('/api/admin/database-connector')
      if (!response.ok) {
        console.error('Failed to fetch connections:', response.status)
        setExistingConnections([])
        return
      }
      const data = await response.json()
      setExistingConnections(data.connections || [])
    } catch (error) {
      console.error('Error fetching connections:', error)
      setExistingConnections([])
    } finally {
      setLoadingConnections(false)
    }
  }

  const handleConnect = async () => {
    if (connectionType === 'neon' && !connectionString.trim()) {
      setResult({ success: false, message: 'Please enter a connection string' })
      return
    }

    if (connectionType === 'google-sheets' && !googleSheetsUrl.trim()) {
      setResult({ success: false, message: 'Please enter Google Sheets URL' })
      return
    }

    setStatus('connecting')
    setResult(null)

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
        setStatus('success')
        setResult(data)
        fetchExistingConnections()
      } else {
        setStatus('error')
        setResult(data)
      }
    } catch (error) {
      setStatus('error')
      setResult({
        success: false,
        message: 'Connection failed. Please check your input and try again.'
      })
    }
  }

  const handleReset = () => {
    setConnectionType(null)
    setConnectionString('')
    setGoogleSheetsUrl('')
    setStatus('idle')
    setResult(null)
  }

  if (sessionStatus === 'loading') {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Database Connector</h1>
          <p className="text-slate-600">Connect your external database or Google Sheets without any coding</p>
        </div>
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
        </div>
      </div>
    )
  }

  if (sessionStatus === 'unauthenticated') {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Database Connector</h1>
          <p className="text-slate-600">Connect your external database or Google Sheets without any coding</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
          <p className="text-red-800">You must be logged in to access this page.</p>
        </div>
      </div>
    )
  }

  if (session?.user?.role !== 'ADMIN') {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Database Connector</h1>
          <p className="text-slate-600">Connect your external database or Google Sheets without any coding</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
          <p className="text-red-800">You must be an admin to access this feature.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Database Connector</h1>
        <p className="text-slate-600">Connect your external database or Google Sheets without any coding</p>
      </div>

      {/* Existing Connections */}
      {!loadingConnections && existingConnections.length > 0 && !connectionType && (
        <div className="mb-8 bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Active Connections</h2>
          <div className="space-y-3">
            {existingConnections.map((conn) => {
              const metadata = JSON.parse(conn.metadata || '{}')
              return (
                <div key={conn.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="flex items-center gap-3">
                    {conn.connectionType === 'neon' ? (
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Server className="w-5 h-5 text-blue-600" />
                      </div>
                    ) : (
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Sheet className="w-5 h-5 text-green-600" />
                      </div>
                    )}
                    <div>
                      <p className="font-medium text-slate-900">
                        {conn.connectionType === 'neon' ? 'Neon Database' : 'Google Sheets'}
                      </p>
                      <p className="text-sm text-slate-600">
                        Connected {new Date(conn.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                      Active
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Connection Type Selection */}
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

      {/* Connection Form */}
      {connectionType && status !== 'success' && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <div className="flex items-center gap-3 mb-6">
            {connectionType === 'neon' ? (
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Server className="w-6 h-6 text-blue-600" />
              </div>
            ) : connectionType === 'google-sheets' ? (
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Sheet className="w-6 h-6 text-green-600" />
              </div>
            ) : (
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Sheet className="w-6 h-6 text-purple-600" />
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
                    disabled={status === 'connecting'}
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
                    disabled={status === 'connecting'}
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

            {result && !result.success && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-red-800">Connection Failed</p>
                  <p className="text-sm text-red-700 mt-1 whitespace-pre-line">{result.message}</p>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={handleConnect}
                disabled={status === 'connecting' || (connectionType === 'neon' ? !connectionString.trim() : !googleSheetsUrl.trim())}
                className="flex-1 bg-amber-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-amber-600 disabled:bg-slate-300 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
              >
                {status === 'connecting' ? (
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
                onClick={handleReset}
                disabled={status === 'connecting'}
                className="px-6 py-3 border border-slate-300 text-slate-700 rounded-xl font-medium hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Result */}
      {status === 'success' && result && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Connected Successfully!</h2>
              <p className="text-slate-600 text-sm">{result.message}</p>
            </div>
          </div>

          {/* Show detected tables/sheets */}
          {result.tables && result.tables.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-slate-700 mb-3">Detected Tables:</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {result.tables.map((table) => (
                  <div key={table} className="px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800 font-medium">
                    {table}
                  </div>
                ))}
              </div>
            </div>
          )}

          {result.sheets && result.sheets.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-slate-700 mb-3">Detected Sheets:</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {result.sheets.map((sheet) => (
                  <div key={sheet} className="px-4 py-2 bg-green-50 border border-green-200 rounded-lg text-sm text-green-800 font-medium">
                    {sheet}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Show columns if available */}
          {result.columns && Object.keys(result.columns).length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-slate-700 mb-3">Detected Columns:</h3>
              <div className="space-y-3">
                {Object.entries(result.columns).map(([tableName, cols]) => (
                  <div key={tableName} className="bg-slate-50 rounded-lg p-4">
                    <p className="text-sm font-medium text-slate-900 mb-2">{tableName}</p>
                    <div className="flex flex-wrap gap-2">
                      {cols.map((col) => (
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
            onClick={handleReset}
            className="w-full bg-slate-100 text-slate-700 px-6 py-3 rounded-xl font-medium hover:bg-slate-200 transition"
          >
            Connect Another Database
          </button>
        </div>
      )}
    </div>
  )
}
