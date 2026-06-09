'use client'

import { useState, useEffect } from 'react'
import { signIn, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Store, Eye, EyeOff, Loader2, Building, Truck, Package, MapPin, ShoppingBag } from 'lucide-react'
import { useSettings } from '@/app/contexts/SettingsContext'

export default function LoginPage() {
  const router = useRouter()
  const { data: session, status } = useSession()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { settings, loading: settingsLoading } = useSettings()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      let result = await signIn('credentials', {
        email,
        password,
        redirect: false
      })

      if (result?.error && result.error !== 'CredentialsSignin') {
        await new Promise(resolve => setTimeout(resolve, 1500))
        result = await signIn('credentials', {
          email,
          password,
          redirect: false
        })
      }

      if (result?.error) {
        if (result.error === 'CredentialsSignin') {
          setError('Invalid email or password')
        } else {
          setError('Server error. Please try again.')
        }
      } else {
        try {
          const sessionRes = await fetch('/api/auth/session', { cache: 'no-store' })
          if (!sessionRes.ok) {
            throw new Error('Failed to fetch session')
          }
          const contentType = sessionRes.headers.get('content-type')
          if (!contentType?.includes('application/json')) {
            throw new Error('Invalid response format')
          }
          const session = await sessionRes.json()
          if (session?.user?.role === 'SUPER_ADMIN') {
            router.push('/super-admin')
          } else if (session?.user?.role === 'ADMIN') {
            router.push('/admin/dashboard')
          } else if (session?.user?.role === 'DEVELOPER') {
            router.push('/developer')
          } else {
            router.push('/distributor/home')
          }
        } catch (sessionError) {
          console.error('Session fetch error:', sessionError)
          // Fallback to distributor home on session fetch error
          router.push('/distributor/home')
        }
      }
    } catch {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (settingsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-4 relative overflow-hidden">
      {/* Animated background elements - Distribution themed */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated gradient orbs with enhanced glow */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-amber-500/30 to-orange-500/20 rounded-full mix-blend-screen filter blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-orange-500/30 to-amber-500/20 rounded-full mix-blend-screen filter blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-radial from-amber-400/15 to-transparent rounded-full mix-blend-screen filter blur-3xl animate-pulse-slow"></div>

        {/* Additional glowing orbs */}
        <div className="absolute top-1/4 right-1/3 w-64 h-64 bg-amber-300/10 rounded-full mix-blend-screen filter blur-2xl animate-float"></div>
        <div className="absolute bottom-1/3 left-1/4 w-72 h-72 bg-orange-400/10 rounded-full mix-blend-screen filter blur-2xl animate-float-delayed"></div>

        {/* Animated delivery trucks with glow effect */}
        <div className="absolute top-20 left-0 animate-truck-move drop-shadow-[0_0_10px_rgba(251,191,36,0.4)]">
          <Truck className="w-10 h-10 text-amber-500/40" />
        </div>
        <div className="absolute top-40 left-0 animate-truck-move-delayed drop-shadow-[0_0_8px_rgba(249,115,22,0.3)]">
          <Truck className="w-7 h-7 text-orange-500/30" />
        </div>
        <div className="absolute bottom-20 left-0 animate-truck-move drop-shadow-[0_0_10px_rgba(251,191,36,0.4)]" style={{animationDelay: '10s'}}>
          <Truck className="w-9 h-9 text-amber-400/35" />
        </div>

        {/* Floating packages with enhanced animation */}
        <div className="absolute top-32 right-20 animate-float-package drop-shadow-[0_0_15px_rgba(251,191,36,0.5)]">
          <Package className="w-12 h-12 text-amber-400/35" />
        </div>
        <div className="absolute bottom-32 right-40 animate-float-package-delayed drop-shadow-[0_0_12px_rgba(249,115,22,0.4)]">
          <Package className="w-10 h-10 text-orange-400/30" />
        </div>
        <div className="absolute top-1/2 right-10 animate-float-package-slow drop-shadow-[0_0_10px_rgba(251,191,36,0.3)]">
          <Package className="w-8 h-8 text-amber-300/25" />
        </div>
        <div className="absolute top-2/3 left-1/3 animate-float-package drop-shadow-[0_0_12px_rgba(249,115,22,0.4)]" style={{animationDelay: '3s'}}>
          <Package className="w-9 h-9 text-orange-300/25" />
        </div>

        {/* Map pins for distribution points with pulse effect */}
        <div className="absolute top-1/4 left-1/4 animate-bounce-slow drop-shadow-[0_0_15px_rgba(251,191,36,0.6)]">
          <MapPin className="w-10 h-10 text-amber-500/40 fill-amber-500/20" />
        </div>
        <div className="absolute bottom-1/4 right-1/4 animate-bounce-slower drop-shadow-[0_0_12px_rgba(249,115,22,0.5)]">
          <MapPin className="w-8 h-8 text-orange-500/35 fill-orange-500/20" />
        </div>
        <div className="absolute top-1/2 left-1/6 animate-bounce-slow drop-shadow-[0_0_10px_rgba(251,191,36,0.4)]" style={{animationDelay: '1.5s'}}>
          <MapPin className="w-7 h-7 text-amber-400/30 fill-amber-400/15" />
        </div>

        {/* Shopping bags with swing animation */}
        <div className="absolute top-3/4 left-20 animate-swing drop-shadow-[0_0_10px_rgba(251,191,36,0.4)]">
          <ShoppingBag className="w-9 h-9 text-amber-400/30" />
        </div>
        <div className="absolute top-1/3 right-1/3 animate-swing-delayed drop-shadow-[0_0_8px_rgba(249,115,22,0.3)]">
          <ShoppingBag className="w-7 h-7 text-orange-400/25" />
        </div>
        <div className="absolute bottom-1/3 left-1/2 animate-swing drop-shadow-[0_0_10px_rgba(251,191,36,0.4)]" style={{animationDelay: '2s'}}>
          <ShoppingBag className="w-6 h-6 text-amber-300/20" />
        </div>

        {/* Building icons for warehouses */}
        <div className="absolute top-1/6 right-1/6 animate-float drop-shadow-[0_0_12px_rgba(251,191,36,0.5)]">
          <Building className="w-10 h-10 text-amber-500/30" />
        </div>
        <div className="absolute bottom-1/6 left-1/5 animate-float-delayed drop-shadow-[0_0_10px_rgba(249,115,22,0.4)]">
          <Building className="w-8 h-8 text-orange-500/25" />
        </div>

        {/* Enhanced dotted path lines */}
        <svg className="absolute inset-0 w-full h-full opacity-15">
          <defs>
            <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="currentColor" className="text-amber-500" />
            </pattern>
            <radialGradient id="dotGradient">
              <stop offset="0%" stopColor="rgba(251, 191, 36, 0.3)" />
              <stop offset="100%" stopColor="rgba(251, 191, 36, 0)" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>

        {/* Animated route lines with glow */}
        <svg className="absolute inset-0 w-full h-full">
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <path
            d="M 0,100 Q 200,150 400,100 T 800,100"
            stroke="rgba(251, 191, 36, 0.2)"
            strokeWidth="3"
            fill="none"
            strokeDasharray="10,5"
            className="animate-dash"
            filter="url(#glow)"
          />
          <path
            d="M 100,300 Q 300,250 500,300 T 900,300"
            stroke="rgba(249, 115, 22, 0.2)"
            strokeWidth="3"
            fill="none"
            strokeDasharray="10,5"
            className="animate-dash-delayed"
            filter="url(#glow)"
          />
          <path
            d="M 0,500 Q 250,450 500,500 T 1000,500"
            stroke="rgba(251, 191, 36, 0.15)"
            strokeWidth="2"
            fill="none"
            strokeDasharray="8,4"
            className="animate-dash"
            filter="url(#glow)"
          />
        </svg>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          {settings?.logoUrl ? (
            <div className="bg-white rounded-2xl p-2 shadow-lg inline-block transform hover:scale-110 transition-all duration-500 hover:shadow-amber-500/30 hover:shadow-2xl animate-float-logo">
              <img
                src={settings.logoUrl}
                alt={settings.businessName}
                className="w-16 h-16 rounded-xl mx-auto mb-4 object-contain"
              />
            </div>
          ) : (
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl mb-4 mx-auto shadow-lg transform hover:scale-110 transition-all duration-500 hover:shadow-amber-500/50 hover:shadow-2xl animate-float-logo hover:rotate-6">
              <Store className="w-8 h-8 text-white" />
            </div>
          )}
          <h1 className="text-3xl font-bold text-white drop-shadow-lg">
            {settings?.businessName || 'SDMS'}
          </h1>
          <p className="text-amber-400 mt-2 font-medium drop-shadow-md">Smart Distribution Management</p>
        </div>

        <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20 relative overflow-hidden group hover:shadow-amber-500/20 hover:shadow-3xl transition-all duration-500">
          {/* Animated border glow */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-amber-500/0 via-amber-500/20 to-amber-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>

          <div className="relative z-10">
            <h2 className="text-2xl font-semibold text-slate-900 mb-2 text-center bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">Welcome Back</h2>
            <p className="text-slate-600 mb-6 text-center">Sign in to your account</p>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm animate-shake">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all duration-300 bg-white hover:border-amber-300 focus:scale-[1.01]"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pr-12 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all duration-300 bg-white hover:border-amber-300 focus:scale-[1.01]"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-amber-600 transition-all duration-300 hover:scale-110"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl hover:shadow-amber-500/50 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg relative overflow-hidden group"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <span className="relative z-10 flex items-center gap-2">
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </span>
            </button>

            <div className="text-center mt-4">
              <p className="text-sm text-slate-500">
                Demo: admin@sdms.com / admin123
              </p>
            </div>
          </form>
          </div>
        </div>

        <div className="text-center mt-6">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} {settings?.businessName || 'SDMS'}. All rights reserved.
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-25px) translateX(15px);
          }
          50% {
            transform: translateY(-35px) translateX(0px);
          }
          75% {
            transform: translateY(-15px) translateX(-15px);
          }
        }

        @keyframes float-delayed {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(25px) translateX(-15px);
          }
          50% {
            transform: translateY(35px) translateX(0px);
          }
          75% {
            transform: translateY(15px) translateX(15px);
          }
        }

        @keyframes float-logo {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes shake {
          0%, 100% {
            transform: translateX(0);
          }
          10%, 30%, 50%, 70%, 90% {
            transform: translateX(-5px);
          }
          20%, 40%, 60%, 80% {
            transform: translateX(5px);
          }
        }

        @keyframes truck-move {
          0% {
            transform: translateX(-100px) scaleX(1);
            opacity: 0;
          }
          5% {
            opacity: 1;
          }
          10% {
            transform: translateX(0) scaleX(1);
          }
          50% {
            transform: translateX(calc(50vw - 50px)) scaleX(1);
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateX(calc(100vw + 100px)) scaleX(1);
            opacity: 0;
          }
        }

        @keyframes float-package {
          0%, 100% {
            transform: translateY(0) rotate(0deg) scale(1);
          }
          25% {
            transform: translateY(-35px) rotate(8deg) scale(1.05);
          }
          50% {
            transform: translateY(-45px) rotate(0deg) scale(1);
          }
          75% {
            transform: translateY(-25px) rotate(-8deg) scale(1.05);
          }
        }

        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-20px) scale(1.1);
          }
        }

        @keyframes swing {
          0%, 100% {
            transform: rotate(-8deg) translateX(0);
          }
          25% {
            transform: rotate(8deg) translateX(5px);
          }
          50% {
            transform: rotate(0deg) translateX(0);
          }
          75% {
            transform: rotate(-8deg) translateX(-5px);
          }
        }

        @keyframes dash {
          to {
            stroke-dashoffset: -100;
          }
        }

        @keyframes glow-pulse {
          0%, 100% {
            filter: drop-shadow(0 0 5px rgba(251, 191, 36, 0.3));
          }
          50% {
            filter: drop-shadow(0 0 20px rgba(251, 191, 36, 0.8));
          }
        }

        .animate-float-logo {
          animation: float-logo 3s ease-in-out infinite;
        }

        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }

        .animate-float {
          animation: float 12s cubic-bezier(0.4, 0.2, 0.2, 0.8) infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 14s cubic-bezier(0.4, 0.2, 0.2, 0.8) infinite;
        }

        .animate-pulse-slow {
          animation: glow-pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        .animate-truck-move {
          animation: truck-move 18s linear infinite;
        }

        .animate-truck-move-delayed {
          animation: truck-move 22s linear infinite 5s;
        }

        .animate-float-package {
          animation: float-package 7s cubic-bezier(0.34, 1.56, 0.64, 1) infinite;
        }

        .animate-float-package-delayed {
          animation: float-package 8s cubic-bezier(0.34, 1.56, 0.64, 1) infinite 2s;
        }

        .animate-float-package-slow {
          animation: float-package 9s cubic-bezier(0.34, 1.56, 0.64, 1) infinite 4s;
        }

        .animate-bounce-slow {
          animation: bounce-slow 3.5s cubic-bezier(0.34, 1.56, 0.64, 1) infinite;
        }

        .animate-bounce-slower {
          animation: bounce-slow 4.5s cubic-bezier(0.34, 1.56, 0.64, 1) infinite 1s;
        }

        .animate-swing {
          animation: swing 3.5s cubic-bezier(0.34, 1.56, 0.64, 1) infinite;
        }

        .animate-swing-delayed {
          animation: swing 4.5s cubic-bezier(0.34, 1.56, 0.64, 1) infinite 1.5s;
        }

        .animate-dash {
          animation: dash 20s linear infinite;
        }

        .animate-dash-delayed {
          animation: dash 25s linear infinite;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.1;
            transform: scale(1);
          }
          50% {
            opacity: 0.25;
            transform: scale(1.1);
          }
        }
      `}</style>
    </div>
  )
}