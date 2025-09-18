export type Role = 'Admin' | 'User';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
}

export interface AuthState {
  token: string | null;
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

export interface Customer {
  id: number;
  name: string;
  email: string;
  phone?: string;
  company?: string;
}

export type LeadStatus = 'New' | 'Contacted' | 'Converted' | 'Lost';

export interface Lead {
  id: number;
  customerId: number;
  title: string;
  description?: string;
  status: LeadStatus;
  value: number;
  createdAt: string;
}

