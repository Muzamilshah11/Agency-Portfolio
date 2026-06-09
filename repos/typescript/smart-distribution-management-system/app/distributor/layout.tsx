'use client'

import { useSession } from 'next-auth/react'
import { useRouter, usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { Home, Store, MapPin, FileText, User } from 'lucide-react'
import { useSettings } from '@/app/contexts/SettingsContext'

const navItems = [
  { href: '/distributor/home', label: 'Home', icon: Home },
  { href: '/distributor/shops', label: 'Shops', icon: Store },
  { href: '/distributor/visit', label: 'Visit', icon: MapPin },
  { href: '/distributor/ledger', label: 'Ledger', icon: FileText },
  { href: '/distributor/profile', label: 'Profile', icon: User },
]

export default function DistributorLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession()
  const router = useRouter()
  const pathname = usePathname()
  const { settings, loading: settingsLoading } = useSettings()

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    } else if (status === 'authenticated' && session?.user?.role !== 'DISTRIBUTOR') {
      router.push('/admin/dashboard')
    }
  }, [status, session, router])

  if (status === 'loading' || settingsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    )
  }

  if (status !== 'authenticated' || session?.user?.role !== 'DISTRIBUTOR') {
    return null
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <main className="p-4">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-2 py-2 safe-area-bottom">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <a
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition min-w-[60px] ${
                  isActive
                    ? 'text-amber-600 bg-amber-50'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <item.icon className="w-6 h-6" />
                <span className="text-xs font-medium">{item.label}</span>
              </a>
            )
          })}
        </div>
      </nav>
    </div>
  )
}