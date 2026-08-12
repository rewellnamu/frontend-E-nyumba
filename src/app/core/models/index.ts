export type Role = 'ADMIN' | 'LANDLORD' | 'TENANT';
export type UnitStatus = 'VACANT' | 'OCCUPIED' | 'MAINTENANCE';
export type LeaseStatus = 'PENDING' | 'ACTIVE' | 'ENDED' | 'TERMINATED';
export type PaymentStatus = 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';
export type PaymentMethod = 'MPESA' | 'CARD' | 'CASH';

export interface User {
  id: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  role: Role;
  avatarUrl?: string | null;
  isVerified: boolean;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
}

export interface Unit {
  id: string;
  propertyId: string;
  unitNumber: string;
  bedrooms: number;
  bathrooms: number;
  sizeSqft?: number | null;
  rentAmount: string | number;
  depositAmount: string | number;
  description?: string | null;
  images: string[];
  status: UnitStatus;
}

export interface Property {
  id: string;
  landlordId: string;
  title: string;
  description: string;
  propertyType: string;
  address: string;
  town: string;
  county: string;
  amenities: string[];
  images: string[];
  isPublished: boolean;
  createdAt: string;
  units: Unit[];
  landlord?: { firstName: string; lastName: string; phone: string };
  _count?: { units: number };
}

export interface PaginatedProperties {
  items: Property[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface Lease {
  id: string;
  unitId: string;
  tenantId: string;
  startDate: string;
  endDate?: string | null;
  rentAmount: string | number;
  depositPaid: boolean;
  dueDayOfMonth: number;
  status: LeaseStatus;
  unit?: Unit & { property: Property };
  tenant?: { id: string; firstName: string; lastName: string; email: string; phone: string };
  payments?: Payment[];
}

export interface Payment {
  id: string;
  leaseId?: string | null;
  tenantId: string;
  amount: string | number;
  type: 'RENT' | 'DEPOSIT' | 'SUBSCRIPTION';
  method: PaymentMethod;
  status: PaymentStatus;
  phoneNumber?: string | null;
  mpesaReceiptNumber?: string | null;
  paidAt?: string | null;
  createdAt: string;
  lease?: Lease;
  tenant?: { firstName: string; lastName: string; email: string; phone: string };
}
