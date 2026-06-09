import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import prisma from './prisma'

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          console.warn('[Auth] Missing credentials', Object.keys(credentials || {}))
          return null
        }

        const email = credentials.email.toLowerCase().trim()
        const password = credentials.password.trim()
        console.log('[Auth] Attempting login for:', email)

        try {
          let user = null
          try {
            user = await prisma.user.findUnique({
              where: { email },
              select: {
                id: true,
                email: true,
                name: true,
                role: true,
                password: true,
                tenantId: true,
                profileImage: true
              }
            })
          } catch (dbError) {
            console.warn('[Auth] DB connection failed, retrying...', dbError)
            await new Promise(r => setTimeout(r, 2000))
            user = await prisma.user.findUnique({
              where: { email },
              select: {
                id: true,
                email: true,
                name: true,
                role: true,
                password: true,
                tenantId: true,
                profileImage: true
              }
            })
          }

          if (!user) {
            console.warn('[Auth] User not found:', email)
            return null
          }

          console.log('[Auth] Found user:', user.email, 'with role:', user.role)
          console.log('[Auth] Password length:', password.length)
          console.log('[Auth] Stored hash length:', user.password.length)

          const isPasswordValid = await bcrypt.compare(
            password,
            user.password
          )

          if (!isPasswordValid) {
            console.warn('[Auth] Invalid password for:', email)
            return null
          }

          console.log('[Auth] Login successful for:', user.email)
          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            profileImage: user.profileImage || undefined,
            tenantId: user.tenantId
          }
        } catch (error) {
          console.error('[Auth] Login error:', error)
          throw new Error('ServerError')
        }
      }
    })
  ],
  session: {
    strategy: 'jwt',
    maxAge: 24 * 60 * 60
  },
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id
        token.role = user.role || 'DISTRIBUTOR'
        token.name = user.name || ''
        token.profileImage = user.profileImage || null
        token.tenantId = user.tenantId || ''
      }

      // Handle session updates (when update() is called)
      if (trigger === 'update' && session?.user?.profileImage) {
        token.profileImage = session.user.profileImage
      }

      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.role = token.role as string
        session.user.name = token.name as string
        session.user.profileImage = token.profileImage as string | undefined
        session.user.tenantId = token.tenantId as string
      }
      return session
    }
  },
  pages: {
    signIn: '/login'
  }
}

export type Role = 'ADMIN' | 'DISTRIBUTOR' | 'DEVELOPER' | 'ADMIN_OWNER' | 'COMPANY'

declare module 'next-auth' {
  interface User {
    role?: string
    profileImage?: string
    tenantId?: string
  }
  interface Session {
    user: {
      id: string
      email: string
      name: string
      role: string
      profileImage?: string
      tenantId: string
    }
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string
    role: string
    name: string
    profileImage?: string | null
    tenantId: string
  }
}