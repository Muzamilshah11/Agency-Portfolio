'use client'

import { useSession, signOut } from 'next-auth/react'
import { useRouter, usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import {
  LayoutDashboard, Users, Store, MapPin, AlertTriangle,
  Settings, Shield, LogOut, Menu, ChevronRight, Building, FileText, BarChart3, Database, Bot, HelpCircle, Package, DollarSign, BookOpen, CreditCard, Key, Activity
} from 'lucide-react'
import { useSettings } from '@/app/contexts/SettingsContext'
import FloatingChatbot from '@/components/admin/FloatingChatbot'
import HelpGuideModal from '@/components/admin/HelpGuideModal'
import DeveloperFooter from '@/components/admin/DeveloperFooter'
import ProductTour from '@/components/ProductTour'
import { resetTour } from '@/lib/tour-config'

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard, id: 'dashboard' },
  { href: '/admin/analytics', label: 'Analytics', icon: BarChart3, id: 'reports-menu' },
  { href: '/admin/ledger', label: 'Ledger', icon: FileText, id: 'ledger' },
  { href: '/admin/distributors', label: 'Distributors', icon: Users, id: 'distributors-menu' },
  { href: '/admin/shops', label: 'Shops', icon: Store, id: 'shops-menu' },
  { href: '/admin/collections', label: 'Collections', icon: DollarSign, id: 'collections-menu' },
  { href: '/admin/visits', label: 'Visit Logs', icon: MapPin, id: 'visits-menu' },
  { href: '/admin/inactive', label: 'Inactive Shops', icon: AlertTriangle, id: 'inactive' },
  { href: '/admin/billing', label: 'Billing', icon: CreditCard, id: 'billing' },
  { href: '/admin/license', label: 'License', icon: Key, id: 'license' },
  { href: '/admin/activity-logs', label: 'Activity Logs', icon: Activity, id: 'activity-logs' },
  { href: '/admin/settings', label: 'Settings', icon: Settings, id: 'settings' },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession()
  const router = useRouter()
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { settings, loading: settingsLoading } = useSettings()
  const [showTour, setShowTour] = useState(false)
  const [showHelpModal, setShowHelpModal] = useState(false)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    } else if (status === 'authenticated' && session?.user?.role !== 'ADMIN') {
      router.push('/distributor/home')
    }
  }, [status, session, router])

  // Auto-start tour for first-time users
  useEffect(() => {
    if (status === 'authenticated' && session?.user?.role === 'ADMIN') {
      const hasSeenTour = localStorage.getItem('tour_completed_admin')
      if (!hasSeenTour) {
        // Start interactive product tour after 1 second when dashboard loads
        setTimeout(() => {
          setShowTour(true)
        }, 1000)
      }
    }
  }, [status, session])

  const handleStartTour = () => {
    resetTour('admin')
    setShowTour(true)
    setShowHelpModal(false)
  }

  if (status === 'loading' || settingsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    )
  }

  if (status !== 'authenticated' || session?.user?.role !== 'ADMIN') {
    return null
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-slate-900 transform transition-transform duration-200
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo - Now visible */}
          <div className="p-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              {settings?.logoUrl ? (
                <div className="bg-white p-1 rounded-xl">
                  <img
                    src={settings.logoUrl}
                    alt={settings.businessName || 'Business Logo'}
                    className="w-10 h-10 rounded-lg object-contain"
                  />
                </div>
              ) : (
                <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
                  <Building className="w-5 h-5 text-slate-900" />
                </div>
              )}
              <div>
                <h1 className="text-white font-bold text-lg">
                  {settings?.businessName || 'SDMS'}
                </h1>
                <p className="text-slate-400 text-xs">Admin Panel</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <a
                  key={item.href}
                  href={item.href}
                  id={item.id}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-xl transition
                    ${isActive
                      ? 'bg-amber-500 text-slate-900 font-medium'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                    }
                  `}
                  onClick={() => setSidebarOpen(false)}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                  {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
                </a>
              )
            })}
          </nav>

          {/* User section */}
          <div className="p-4 border-t border-slate-800">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center text-white font-medium">
                {session?.user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium truncate">{session?.user?.name || 'User'}</p>
                <p className="text-slate-400 text-sm truncate">{session?.user?.email || 'email@example.com'}</p>
              </div>
            </div>
            <button
              onClick={() => signOut({ callbackUrl: '/login' })}
              className="w-full flex items-center gap-3 px-4 py-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition"
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Mobile header */}
        <header className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 hover:bg-slate-100 rounded-lg"
            >
              <Menu className="w-6 h-6" />
            </button>
            <span className="ml-3 font-semibold">{settings?.businessName || 'SDMS Admin'}</span>
          </div>

          {/* Help Button - Mobile */}
          <button
            onClick={() => setShowHelpModal(true)}
            className="p-2 hover:bg-blue-50 rounded-lg text-blue-600 transition"
            title="Help & Guide"
          >
            <HelpCircle className="w-6 h-6" />
          </button>
        </header>

        {/* Desktop Help Button - Right Center */}
        <div className="hidden lg:block fixed top-1/2 right-6 -translate-y-1/2 z-40">
          <button
            onClick={() => setShowHelpModal(true)}
            className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group hover:scale-110"
            title="Help & Guide"
            id="help-button"
          >
            <BookOpen className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>
        </div>

        <main className="flex-1 p-4 lg:p-8">
          {children}
        </main>

        {/* Developer Footer */}
        <DeveloperFooter />

        {/* Help Guide Modal */}
        <HelpGuideModal
          isOpen={showHelpModal}
          onClose={() => setShowHelpModal(false)}
          onStartTour={handleStartTour}
        />

        {/* Floating Chatbot (AI Assistant) */}
        <FloatingChatbot />

        {/* Product Tour */}
        {showTour && (
          <ProductTour
            tourType="admin"
            autoStart={true}
            onComplete={() => setShowTour(false)}
          />
        )}
      </div>
    </div>
  )
}