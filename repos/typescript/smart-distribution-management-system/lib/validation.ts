import { z } from 'zod';

// Shop validation schema
export const shopSchema = z.object({
  name: z.string().min(1, 'Shop name is required').max(255),
  ownerName: z.string().min(1, 'Owner name is required').max(255),
  phone: z.string().optional(),
  address: z.string().min(1, 'Address is required').max(500),
  latitude: z.number().min(-90).max(90).nullable().optional(),
  longitude: z.number().min(-180).max(180).nullable().optional(),
});

export type ShopInput = z.infer<typeof shopSchema>;

// Ledger entry validation schema
export const ledgerEntrySchema = z.object({
  shopId: z.string().min(1, 'Shop ID is required'),
  amount: z.number().min(0, 'Amount must be positive'),
  type: z.enum(['CREDIT', 'DEBIT']),
  description: z.string().optional(),
});

export type LedgerEntryInput = z.infer<typeof ledgerEntrySchema>;

// Distributor validation schema
export const distributorSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(1, 'Name is required').max(255),
  phone: z.string().optional(),
  visitThreshold: z.number().min(1).max(30).default(7),
});

export type DistributorInput = z.infer<typeof distributorSchema>;

// Visit validation schema
export const visitSchema = z.object({
  shopId: z.string().min(1, 'Shop ID is required'),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  notes: z.string().optional(),
});

export type VisitInput = z.infer<typeof visitSchema>;

// Settings validation schema
export const settingsSchema = z.object({
  businessName: z.string().min(1, 'Business name is required').max(255),
  logoUrl: z.string().url('Invalid URL format').optional().nullable(),
  currencyCode: z.string().length(3, 'Currency code must be 3 characters'),
  defaultThreshold: z.number().min(1).max(30).default(7),
});

export type SettingsInput = z.infer<typeof settingsSchema>;

// Create distributor validation schema
export const createDistributorSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(1, 'Name is required').max(255),
  phone: z.string().optional(),
  visitThreshold: z.number().min(1).max(30).default(7),
});

export type CreateDistributorInput = z.infer<typeof createDistributorSchema>;

// Shop update validation schema
export const updateShopSchema = z.object({
  name: z.string().min(1, 'Shop name is required').max(255).optional(),
  ownerName: z.string().min(1, 'Owner name is required').max(255).optional(),
  phone: z.string().optional(),
  address: z.string().min(1, 'Address is required').max(500).optional(),
  latitude: z.number().min(-90).max(90).nullable().optional(),
  longitude: z.number().min(-180).max(180).nullable().optional(),
});

export type UpdateShopInput = z.infer<typeof updateShopSchema>;

// Assign shop validation schema
export const assignShopSchema = z.object({
  distributorId: z.string().min(1, 'Distributor ID is required'),
});

export type AssignShopInput = z.infer<typeof assignShopSchema>;

// Update distributor validation schema
export const updateDistributorSchema = z.object({
  visitThreshold: z.number().min(1).max(30).optional(),
  isActive: z.boolean().optional(),
});

export type UpdateDistributorInput = z.infer<typeof updateDistributorSchema>;