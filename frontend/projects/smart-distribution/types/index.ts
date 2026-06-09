export type Role = 'ADMIN' | 'DISTRIBUTOR' | 'DEVELOPER' | 'ADMIN_OWNER' | 'COMPANY'
export type EntryType = 'CREDIT' | 'DEBIT'

export interface User {
  id: string
  email: string
  name: string
  role: Role
  phone?: string
  createdAt: Date
  updatedAt: Date
}

export interface Distributor {
  id: string
  userId: string
  user: User
  visitThreshold: number
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Shop {
  id: string
  name: string
  ownerName: string
  phone?: string
  address: string
  latitude?: number
  longitude?: number
  currentBalance: number
  createdAt: Date
  updatedAt: Date
}

export interface ShopAssignment {
  id: string
  distributorId: string
  distributor: Distributor
  shopId: string
  shop: Shop
  assignedAt: Date
}

export interface Visit {
  id: string
  distributorId: string
  distributor: Distributor
  shopId: string
  shop: Shop
  latitude: number
  longitude: number
  notes?: string
  visitedAt: Date
}

export interface LedgerEntry {
  id: string
  shopId: string
  shop: Shop
  distributorId: string
  distributor: Distributor
  amountDue: number
  cashReceived: number
  balance: number
  description?: string
  createdAt: Date
}

export interface Settings {
  id: string
  defaultThreshold: number
  companyName: string
  createdAt: Date
  updatedAt: Date
}

export interface DashboardStats {
  totalOutstanding: number
  activeDistributors: number
  totalShops: number
  inactiveShops: number
  todayVisits: number
  weekVisits: number
  monthVisits: number
}

export interface InactiveShop {
  shop: Shop
  lastVisit: Date
  daysOverdue: number
  distributor: Distributor
  distributorName: string
}